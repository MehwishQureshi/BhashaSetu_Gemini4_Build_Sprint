/**
 * File: src/server/utils/logger.ts
 * Responsibility: Structured JSON logger designed for Google Cloud Logging with automatic
 * redaction of sensitive credentials, tokens, Aadhaar numbers, and raw document payloads.
 * Feature: Logging and Observability.
 * Dependencies: src/server/config/serverConfig.ts.
 * Security: Strictly forbids logging raw auth tokens, API keys, PII, or document contents.
 */

import { SERVER_CONFIG } from '../config/serverConfig.ts';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const REDACTED_KEYS = new Set([
  'authorization',
  'token',
  'idtoken',
  'password',
  'apikey',
  'gemini_api_key',
  'secret',
  'aadhaar',
  'otp',
  'base64',
  'rawdocument',
  'filebuffer',
]);

function sanitizeMeta(meta?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (!meta) return undefined;
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(meta)) {
    if (REDACTED_KEYS.has(key.toLowerCase())) {
      cleaned[key] = '[REDACTED]';
      continue;
    }
    if (typeof value === 'string' && value.length > 300) {
      cleaned[key] = `${value.slice(0, 300)}...[truncated]`;
      continue;
    }
    cleaned[key] = value;
  }
  return cleaned;
}

function emit(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
  if (LEVEL_PRIORITY[level] < LEVEL_PRIORITY[SERVER_CONFIG.logLevel]) {
    return;
  }

  const entry = {
    severity: level.toUpperCase(),
    timestamp: new Date().toISOString(),
    service: 'bhashasetu-api',
    message,
    ...sanitizeMeta(meta),
  };

  const line = JSON.stringify(entry);
  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = {
  debug: (message: string, meta?: Record<string, unknown>) => emit('debug', message, meta),
  info: (message: string, meta?: Record<string, unknown>) => emit('info', message, meta),
  warn: (message: string, meta?: Record<string, unknown>) => emit('warn', message, meta),
  error: (message: string, meta?: Record<string, unknown>) => emit('error', message, meta),
};
