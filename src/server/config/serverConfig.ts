/**
 * File: src/server/config/serverConfig.ts
 * Responsibility: Server-only central runtime configuration for BhashaSetu Express backend,
 * Gemini model settings, upload limits, rate limits, and Firebase project metadata.
 * Feature: Server Configuration.
 * Dependencies: Node fs/path, dotenv, firebase-applet-config.json.
 * Security: Never import this file into frontend/browser components. Secrets come strictly from process.env.
 */

import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
}

function loadFirebaseProjectId(): string {
  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as FirebaseAppletConfig;
      if (parsed.projectId) {
        return parsed.projectId;
      }
    }
  } catch {
    // Fall back to env variable if file cannot be read
  }
  return process.env.FIREBASE_PROJECT_ID || '';
}

const parsedMaxUploadMb = Number(process.env.MAX_UPLOAD_MB || '10');
const safeMaxUploadMb = Number.isFinite(parsedMaxUploadMb) && parsedMaxUploadMb > 0 && parsedMaxUploadMb <= 25
  ? parsedMaxUploadMb
  : 10;

export const SERVER_CONFIG = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT || '3000'),
  logLevel: (process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug')) as
    | 'debug'
    | 'info'
    | 'warn'
    | 'error',
  appUrl: process.env.APP_URL || '',
  firebaseProjectId: loadFirebaseProjectId(),
  gemini: {
    modelName: 'gemini-4-hydrogen' as const,
    timeoutMs: 45_000,
    maxRetries: 2,
    userAgent: 'aistudio-build',
  },
  upload: {
    maxFileSizeMb: safeMaxUploadMb,
    maxFileSizeBytes: safeMaxUploadMb * 1024 * 1024,
    allowedMimeTypes: new Set(['application/pdf', 'image/jpeg', 'image/png']),
  },
  rateLimit: {
    windowMs: 60_000,
    maxRequestsPerMinute: 60,
    maxAiRequestsPerMinute: 20,
  },
} as const;

export function getGeminiApiKey(): string | undefined {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return undefined;
  }
  return key;
}
