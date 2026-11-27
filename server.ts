/**
 * File: server.ts
 * Responsibility: Native Node.js + Express full-stack server entry point for BhashaSetu.
 * Mounts /api/v1 routes, serves Vite middleware in development, and serves the compiled
 * dist/ SPA bundle in production (Google Cloud Run compatible on process.env.PORT).
 * Feature: Full-Stack Runtime Entry Point.
 * Dependencies: express, vite (dev), src/server/routes/apiRouter.ts, src/server/config/serverConfig.ts.
 * Security: Applies security headers, restricts cross-origin requests to same-origin/configured APP_URL,
 * and keeps all Gemini API calls strictly server-side.
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import { SERVER_CONFIG } from './src/server/config/serverConfig.ts';
import { requestContextMiddleware } from './src/server/middleware/authMiddleware.ts';
import apiRouter from './src/server/routes/apiRouter.ts';
import { logger } from './src/server/utils/logger.ts';

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);

  // Basic security headers (compatible with AI Studio iframe embedding)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

    const origin = req.headers.origin;
    if (origin) {
      const allowedOrigins = new Set<string>();
      if (SERVER_CONFIG.appUrl) {
        allowedOrigins.add(SERVER_CONFIG.appUrl.replace(/\/$/, ''));
      }
      const host = req.headers['x-forwarded-host'] || req.headers.host;
      if (typeof host === 'string') {
        allowedOrigins.add(`https://${host}`);
        allowedOrigins.add(`http://${host}`);
      }
      if (allowedOrigins.has(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      }
    }

    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use(express.json({ limit: '1mb' }));
  app.use(requestContextMiddleware);

  // Mount versioned backend API routes
  app.use('/api/v1', apiRouter);

  // Explicit 404 JSON handler for unknown /api/* paths
  app.use('/api', (req, res) => {
    res.status(404).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: 'NOT_FOUND',
        message: `API endpoint ${req.method} ${req.originalUrl} does not exist.`,
      },
    });
  });

  // Explicit JSON error handler for any uncaught /api/* middleware or body-parser errors
  app.use('/api', (err: unknown, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    const statusCandidate =
      typeof err === 'object' && err !== null && 'status' in err
        ? Number((err as { status?: unknown }).status)
        : 500;
    const safeStatus =
      Number.isInteger(statusCandidate) && statusCandidate >= 400 && statusCandidate < 500 && statusCandidate !== 403
        ? statusCandidate
        : 500;

    logger.error('api_unhandled_error', {
      requestId: req.requestId,
      route: `${req.method} ${req.originalUrl}`,
      statusCode: safeStatus,
      errorCategory: 'UNHANDLED_API_ERROR',
    });

    res.status(safeStatus).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: safeStatus === 400 ? 'BAD_REQUEST' : 'INTERNAL_ERROR',
        message:
          safeStatus === 400
            ? 'Malformed request payload. Please check your input and try again.'
            : 'The server encountered an unexpected error while processing your request. Please try again.',
      },
    });
  });

  const httpServer = http.createServer(app);
  const distDir = path.resolve(process.cwd(), 'dist');
  const isProd = SERVER_CONFIG.isProduction && fs.existsSync(path.join(distDir, 'index.html'));

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(SERVER_CONFIG.port, '0.0.0.0', () => {
    logger.info('bhashasetu_server_started', {
      port: SERVER_CONFIG.port,
      mode: isProd ? 'production' : 'development',
      geminiModel: SERVER_CONFIG.gemini.modelName,
    });
  });
}

startServer().catch((error) => {
  logger.error('bhashasetu_server_fatal', {
    errorCategory: 'STARTUP_FAILURE',
    reason: error instanceof Error ? error.message : String(error),
  });
  process.exit(1);
});
