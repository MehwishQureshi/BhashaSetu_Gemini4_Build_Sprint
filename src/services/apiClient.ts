/**
 * File: src/services/apiClient.ts
 * Responsibility: Centralized frontend HTTP client communicating with BhashaSetu's
 * /api/v1 backend routes, automatically attaching verified Firebase Bearer tokens
 * and returning predictable typed responses.
 * Feature: Frontend API Communication.
 * Dependencies: src/config/appConfig.ts, src/firebase/firebaseClient.ts, src/types/index.ts.
 * Security: Never accesses or transmits Gemini API keys. Passes Firebase ID tokens via Authorization header.
 */

import { APP_CONFIG } from '../config/appConfig.ts';
import { auth } from '../firebase/firebaseClient.ts';
import type {
  ApiEnvelope,
  ChatRequestPayload,
  ChatResponsePayload,
  DocumentAnalysisResult,
  EligibilityEvaluationResponse,
  EligibilityInput,
  GovernmentScheme,
  Language,
} from '../types/index.ts';

export class ApiClientError extends Error {
  public readonly code: string;
  public readonly statusCode: number;

  constructor(code: string, message: string, statusCode: number) {
    super(message);
    this.name = 'ApiClientError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {};
  const user = auth.currentUser;
  if (user) {
    try {
      const token = await user.getIdToken();
      headers.Authorization = `Bearer ${token}`;
    } catch {
      // Continue without token if refresh fails transiently
    }
  }
  return headers;
}

async function parseApiResponse<T>(response: Response): Promise<T> {
  const rawText = await response.text();
  let envelope: ApiEnvelope<T>;
  try {
    envelope = JSON.parse(rawText) as ApiEnvelope<T>;
  } catch {
    const contentType = response.headers.get('content-type') || '';
    const isHtml = contentType.includes('text/html') || rawText.trimStart().startsWith('<');
    throw new ApiClientError(
      'INVALID_JSON',
      isHtml
        ? 'The server is temporarily busy or restarting. Please wait a moment and try again.'
        : `Unexpected server response (HTTP ${response.status}).`,
      response.status
    );
  }

  if (!response.ok || !envelope.ok || !envelope.data) {
    throw new ApiClientError(
      envelope.error?.code || 'API_ERROR',
      envelope.error?.message || `Request failed with status ${response.status}.`,
      response.status
    );
  }

  return envelope.data;
}

export const apiClient = {
  async fetchSchemes(params?: {
    q?: string;
    category?: string;
    state?: string;
    level?: string;
    beneficiary?: string;
    popular?: boolean;
  }): Promise<{ total: number; schemes: GovernmentScheme[] }> {
    const qs = new URLSearchParams();
    if (params?.q) qs.set('q', params.q);
    if (params?.category && params.category !== 'ALL') qs.set('category', params.category);
    if (params?.state && params.state !== 'ALL') qs.set('state', params.state);
    if (params?.level && params.level !== 'all') qs.set('level', params.level);
    if (params?.beneficiary && params.beneficiary !== 'all') qs.set('beneficiary', params.beneficiary);
    if (params?.popular) qs.set('popular', 'true');

    const url = qs.toString()
      ? `${APP_CONFIG.apiRoutes.schemes}?${qs.toString()}`
      : APP_CONFIG.apiRoutes.schemes;

    const headers = await getAuthHeaders();
    const res = await fetch(url, { headers });
    return parseApiResponse<{ total: number; schemes: GovernmentScheme[] }>(res);
  },

  async fetchSchemeById(id: string): Promise<{ scheme: GovernmentScheme }> {
    const headers = await getAuthHeaders();
    const res = await fetch(APP_CONFIG.apiRoutes.schemeById(id), { headers });
    return parseApiResponse<{ scheme: GovernmentScheme }>(res);
  },

  async sendChat(payload: ChatRequestPayload): Promise<ChatResponsePayload> {
    const headers = {
      'Content-Type': 'application/json',
      ...(await getAuthHeaders()),
    };
    const res = await fetch(APP_CONFIG.apiRoutes.chat, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    return parseApiResponse<ChatResponsePayload>(res);
  },

  async evaluateEligibility(
    input: EligibilityInput,
    includeAiExplanation = true
  ): Promise<EligibilityEvaluationResponse> {
    const headers = {
      'Content-Type': 'application/json',
      ...(await getAuthHeaders()),
    };
    const res = await fetch(APP_CONFIG.apiRoutes.eligibilityEvaluate, {
      method: 'POST',
      headers,
      body: JSON.stringify({ ...input, includeAiExplanation }),
    });
    return parseApiResponse<EligibilityEvaluationResponse>(res);
  },

  async analyzeDocument(file: File, language: Language): Promise<{ analysis: DocumentAnalysisResult }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('language', language);

    const headers = await getAuthHeaders();
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 60_000);

    try {
      const res = await fetch(APP_CONFIG.apiRoutes.documentAnalyze, {
        method: 'POST',
        headers,
        body: formData,
        signal: controller.signal,
      });
      return await parseApiResponse<{ analysis: DocumentAnalysisResult }>(res);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new ApiClientError(
          'REQUEST_TIMEOUT',
          'Document analysis took too long to respond. Please try a smaller or clearer PDF/image file.',
          408
        );
      }
      throw err;
    } finally {
      window.clearTimeout(timeoutId);
    }
  },

  async askDocumentFollowUp(params: {
    question: string;
    language: Language;
    documentContext: {
      fileName: string;
      documentType: string;
      summary: string;
      importantInformation: string[];
      datesAndDeadlines: string[];
      eligibilityRequirements: string[];
      requiredDocuments: string[];
      instructions: string[];
      notFoundInDocument: string[];
    };
  }): Promise<{ answer: string }> {
    const headers = {
      'Content-Type': 'application/json',
      ...(await getAuthHeaders()),
    };
    const res = await fetch(APP_CONFIG.apiRoutes.documentFollowUp, {
      method: 'POST',
      headers,
      body: JSON.stringify(params),
    });
    return parseApiResponse<{ answer: string }>(res);
  },

  async verifyServerAuth(): Promise<{ verified: boolean }> {
    const headers = await getAuthHeaders();
    const res = await fetch(APP_CONFIG.apiRoutes.authVerify, { headers });
    return parseApiResponse<{ verified: boolean }>(res);
  },
};
