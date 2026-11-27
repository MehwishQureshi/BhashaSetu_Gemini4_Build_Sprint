/**
 * File: src/server/middleware/authMiddleware.ts
 * Responsibility: Server-side Firebase ID Token cryptographic verification (RS256 against
 * Google's public securetoken X.509 certificates), request ID correlation, and sliding-window
 * rate limiting for Express API routes.
 * Feature: Authentication & API Security Middleware.
 * Dependencies: Node crypto, express, src/server/config/serverConfig.ts, src/server/utils/logger.ts.
 * Security: Never trusts client-supplied UIDs. Verifies token signature, audience, issuer, and expiry.
 */

import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { SERVER_CONFIG } from '../config/serverConfig.ts';
import { logger } from '../utils/logger.ts';

export interface VerifiedAuthUser {
  uid: string;
  email?: string;
  emailVerified: boolean;
  isAnonymous: boolean;
  signInProvider?: string;
}

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
      authUser?: VerifiedAuthUser | null;
    }
  }
}

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts: Record<string, string> = {};
let certsExpiresAt = 0;

async function getFirebasePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (Object.keys(cachedCerts).length > 0 && now < certsExpiresAt) {
    return cachedCerts;
  }

  const response = await fetch(GOOGLE_CERTS_URL, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch Firebase public certificates: HTTP ${response.status}`);
  }

  const cacheControl = response.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const ttlMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;

  cachedCerts = (await response.json()) as Record<string, string>;
  certsExpiresAt = now + Math.max(60_000, ttlMs - 30_000);
  return cachedCerts;
}

function decodeBase64UrlJson<T>(segment: string): T {
  const padded = segment.replace(/-/g, '+').replace(/_/g, '/');
  const raw = Buffer.from(padded, 'base64').toString('utf-8');
  return JSON.parse(raw) as T;
}

/**
 * Cryptographically verifies a Firebase Auth ID token using Google's public X.509 certificates.
 * Validates RS256 signature, issuer, audience (projectId), subject, and expiration.
 */
export async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedAuthUser> {
  const parts = idToken.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed Firebase ID token');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeBase64UrlJson<{ alg?: string; kid?: string }>(headerB64);
  const payload = decodeBase64UrlJson<{
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
    firebase?: { sign_in_provider?: string };
  }>(payloadB64);

  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Unsupported token algorithm or missing key ID');
  }

  const projectId = SERVER_CONFIG.firebaseProjectId;
  if (!projectId) {
    throw new Error('Firebase project ID is not configured on the server');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (!payload.exp || payload.exp <= nowSec) {
    throw new Error('Firebase ID token has expired');
  }
  if (!payload.iat || payload.iat > nowSec + 300) {
    throw new Error('Firebase ID token issued-at time is invalid');
  }
  if (payload.aud !== projectId) {
    throw new Error('Firebase ID token audience mismatch');
  }
  if (payload.iss !== `https://securetoken.google.com/${projectId}`) {
    throw new Error('Firebase ID token issuer mismatch');
  }
  if (!payload.sub || typeof payload.sub !== 'string' || payload.sub.length > 128) {
    throw new Error('Firebase ID token subject is invalid');
  }

  const certs = await getFirebasePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) {
    throw new Error('Signing certificate not found for token kid');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  const signatureBuffer = Buffer.from(signatureB64.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  const isValidSignature = verifier.verify(certPem, signatureBuffer);
  if (!isValidSignature) {
    throw new Error('Invalid Firebase ID token signature');
  }

  const provider = payload.firebase?.sign_in_provider;
  return {
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email : undefined,
    emailVerified: Boolean(payload.email_verified),
    isAnonymous: provider === 'anonymous',
    signInProvider: provider,
  };
}

/**
 * Attaches a unique correlation requestId and logs request completion latency safely.
 */
export function requestContextMiddleware(req: Request, res: Response, next: NextFunction): void {
  const requestId = crypto.randomUUID();
  const startedAt = Date.now();
  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  res.on('finish', () => {
    if (req.path.startsWith('/api/')) {
      logger.info('api_request_completed', {
        requestId,
        route: `${req.method} ${req.path}`,
        statusCode: res.statusCode,
        durationMs: Date.now() - startedAt,
        authenticated: Boolean(req.authUser),
      });
    }
  });

  next();
}

/**
 * Verifies Authorization Bearer Firebase token if provided; attaches req.authUser or null.
 * Rejects tampered/invalid Bearer tokens with 401.
 */
export async function optionalAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.authUser = null;
    next();
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    req.authUser = null;
    next();
    return;
  }

  try {
    req.authUser = await verifyFirebaseIdToken(token);
    next();
  } catch (error) {
    logger.warn('firebase_token_verification_failed', {
      requestId: req.requestId,
      route: req.path,
      errorCategory: 'AUTH_INVALID_TOKEN',
      reason: error instanceof Error ? error.message : 'Unknown verification error',
    });
    res.status(401).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: 'AUTH_INVALID_TOKEN',
        message: 'Your session token could not be verified. Please sign in again.',
      },
    });
  }
}

/**
 * Strictly requires a verified Firebase ID token on protected endpoints.
 */
export async function requireAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: 'AUTH_REQUIRED',
        message: 'Authentication is required for this endpoint.',
      },
    });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  try {
    req.authUser = await verifyFirebaseIdToken(token);
    next();
  } catch (error) {
    logger.warn('firebase_token_required_failed', {
      requestId: req.requestId,
      route: req.path,
      errorCategory: 'AUTH_INVALID_TOKEN',
      reason: error instanceof Error ? error.message : 'Unknown verification error',
    });
    res.status(401).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: 'AUTH_INVALID_TOKEN',
        message: 'Invalid or expired authentication token. Please sign in again.',
      },
    });
  }
}

interface RateBucket {
  count: number;
  resetAt: number;
}

/**
 * Creates a lightweight sliding-window rate limiter keyed by verified UID or IP address.
 */
export function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, RateBucket>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    const key = req.authUser?.uid || req.ip || 'anonymous';
    const existing = buckets.get(key);

    if (!existing || now > existing.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      const retryAfterSec = Math.ceil((existing.resetAt - now) / 1000);
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        ok: false,
        requestId: req.requestId,
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: `Too many requests. Please try again in ${retryAfterSec} seconds.`,
        },
      });
      return;
    }

    existing.count += 1;
    next();
  };
}
