/**
 * File: src/server/routes/apiRouter.ts
 * Responsibility: Thin Express API router under /api/v1 covering health checks,
 * Firebase token verification, verified scheme search & details, grounded Gemini chat,
 * document upload/analysis/follow-up, and deterministic eligibility evaluation.
 * Feature: Backend REST API (/api/v1).
 * Dependencies: express, multer, zod, server services & middleware.
 * Security: Strict Zod input validation, file MIME + magic-byte validation, rate limits,
 * and server-side Firebase ID token verification.
 */

import express from 'express';
import multer from 'multer';
import { z } from 'zod';
import { SERVER_CONFIG, getGeminiApiKey } from '../config/serverConfig.ts';
import {
  createRateLimiter,
  optionalAuthMiddleware,
  requireAuthMiddleware,
} from '../middleware/authMiddleware.ts';
import {
  getVerifiedSchemeById,
  retrieveRelevantSchemesForQuery,
  searchVerifiedSchemes,
} from '../services/schemeService.ts';
import { evaluateDeterministicEligibility } from '../services/eligibilityEngine.ts';
import {
  GeminiServiceError,
  analyzeUploadedDocument,
  answerDocumentFollowUp,
  explainEligibilityResults,
  generateGroundedChatResponse,
  validateFileMagicBytes,
} from '../services/geminiService.ts';
import { logger } from '../utils/logger.ts';
import type { EligibilityEvaluationResponse, Language } from '../../types/index.ts';

const router = express.Router();

const generalLimiter = createRateLimiter(
  SERVER_CONFIG.rateLimit.maxRequestsPerMinute,
  SERVER_CONFIG.rateLimit.windowMs
);
const aiLimiter = createRateLimiter(
  SERVER_CONFIG.rateLimit.maxAiRequestsPerMinute,
  SERVER_CONFIG.rateLimit.windowMs
);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: SERVER_CONFIG.upload.maxFileSizeBytes,
    files: 1,
  },
});

const LanguageSchema = z.enum(['en', 'hi', 'kn', 'ta', 'te', 'mr', 'bn']).default('en');

const CHAT_DISCLAIMERS: Record<Language, string> = {
  en: 'This guidance is grounded in verified government portal records. Always verify current norms on the official government website before applying.',
  hi: 'यह मार्गदर्शन सत्यापित सरकारी पोर्टल डेटा पर आधारित है। आवेदन से पहले आधिकारिक वेबसाइट पर अंतिम शर्तें जांचें।',
  kn: 'ಈ ಮಾರ್ಗದರ್ಶನವು ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಮಾಹಿತಿಯನ್ನು ಆಧರಿಸಿದೆ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲಿಸಿ.',
  ta: 'இந்த வழிகாட்டுதல் சரிபார்க்கப்பட்ட அரசு இணையதள பதிவுகளை அடிப்படையாகக் கொண்டது. விண்ணப்பிப்பதற்கு முன் அதிகாரப்பூர்வ இணையதளத்தில் தற்போதைய விதிமுறைகளைச் சரிபார்க்கவும்.',
  te: 'ఈ మార్గదర్శకత్వం ధృవీకరించబడిన ప్రభుత్వ పోర్టల్ రికార్డులపై ఆధారపడి ఉంటుంది. దరఖాస్తు చేసే ముందు అధికారిక ప్రభుత్వ వెబ్‌సైట్‌లో ప్రస్తుత నిబంధనలను తప్పనిసరిగా పరిశీలించండి.',
  mr: 'हे मार्गदर्शन सत्यापित सरकारी पोर्टल नोंदींवर आधारित आहे. अर्ज करण्यापूर्वी अधिकृत सरकारी वेबसाइटवर अद्ययावत नियम नक्की तपासा.',
  bn: 'এই নির্দেশিকা যাচাইকৃত সরকারি পোর্টালের তথ্যের উপর ভিত্তি করে তৈরি। আবেদনের আগে সর্বদা সরকারি ওয়েবসাইটে বর্তমান নিয়মাবলি যাচাই করুন।',
};

const ELIGIBILITY_DISCLAIMERS: Record<Language, string> = {
  en: 'This evaluation is deterministic and based on your self-declared profile. Final approval and verification rest solely with the respective government department.',
  hi: 'यह परिणाम स्व-घोषित विवरण और सत्यापित योजना मानदंडों पर आधारित है। अंतिम स्वीकृति संबंधित सरकारी विभाग द्वारा ही की जाएगी।',
  kn: 'ಈ ಫಲಿತಾಂಶವು ಸ್ವಯಂ-ಘೋಷಿತ ವಿವರಗಳು ಮತ್ತು ಪರಿಶೀಲಿಸಿದ ನಿಯಮಗಳನ್ನು ಆಧರಿಸಿದೆ. ಅಂತಿಮ ಅನುಮೋದನೆ ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಇಲಾಖೆಗೆ ಸೇರಿದೆ.',
  ta: 'இந்த மதிப்பீடு உங்கள் சுய-அறிவிப்பு விவரங்கள் மற்றும் சரிபார்க்கப்பட்ட திட்ட விதிகளின் அடிப்படையில் கணிக்கப்பட்டது. இறுதி ஒப்புதல் சம்பந்தப்பட்ட அரசுத் துறைக்கே உரியது.',
  te: 'ఈ మూల్యాంకనం మీరు అందించిన వివరాల ఆధారంగా నియమబద్ధంగా రూపొందించబడింది. తుది ఆమోదం మరియు ధృవీకరణ పూర్తిగా సంబంధిత ప్రభుత్వ శాఖకు చెందుతుంది.',
  mr: 'हे मूल्यांकन आपल्या स्व-घोषित माहितीवर आणि सत्यापित निकषांवर आधारित आहे. अंतिम मंजुरी व पडताळणी संबंधित सरकारी विभागाकडेच असते.',
  bn: 'এই মূল্যায়ন আপনার স্ব-ঘোষিত প্রোফাইল এবং যাচাইকৃত শর্তের উপর ভিত্তি করে তৈরি। চূড়ান্ত অনুমোদন ও যাচাইকরণ সম্পূর্ণভাবে সংশ্লিষ্ট সরকারি দপ্তরের এখতিয়ারভুক্ত।',
};

const ChatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Message cannot be empty').max(2000),
  language: LanguageSchema,
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(4000),
      })
    )
    .max(12)
    .default([]),
  userContext: z
    .object({
      state: z.string().max(64).optional(),
      occupation: z.string().max(64).optional(),
    })
    .optional(),
});

const EligibilityRequestSchema = z.object({
  state: z.string().trim().min(2).max(64),
  district: z.string().trim().max(80).optional(),
  ageBracket: z.enum(['18-25', '26-35', '36-55', '56+']),
  occupation: z.enum([
    'farmer',
    'salaried',
    'vendor_self_employed',
    'unemployed_graduate',
    'student',
    'homemaker',
  ]),
  incomeBracket: z.enum(['under_1_5L', '1_5L_to_3L', '3L_to_6L', 'above_6L']),
  socialCategories: z
    .array(z.enum(['OBC', 'SC_ST', 'Minority', 'PWD', 'FemaleHeaded', 'None']))
    .max(10)
    .default([]),
  language: LanguageSchema,
  includeAiExplanation: z.boolean().default(true),
});

const DocumentFollowUpSchema = z.object({
  question: z.string().trim().min(1).max(1500),
  language: LanguageSchema,
  documentContext: z.object({
    fileName: z.string().max(200),
    documentType: z.string().max(120),
    summary: z.string().max(4000),
    importantInformation: z.array(z.string().max(500)).max(25).default([]),
    datesAndDeadlines: z.array(z.string().max(400)).max(20).default([]),
    eligibilityRequirements: z.array(z.string().max(500)).max(20).default([]),
    requiredDocuments: z.array(z.string().max(400)).max(20).default([]),
    instructions: z.array(z.string().max(500)).max(20).default([]),
    notFoundInDocument: z.array(z.string().max(400)).max(20).default([]),
  }),
});

router.use(generalLimiter);

// 1. Health endpoint
router.get('/health', (req, res) => {
  res.json({
    ok: true,
    requestId: req.requestId,
    data: {
      status: 'healthy',
      service: 'bhashasetu-api',
      geminiConfigured: Boolean(getGeminiApiKey()),
      geminiModel: SERVER_CONFIG.gemini.modelName,
      firebaseProjectConfigured: Boolean(SERVER_CONFIG.firebaseProjectId),
      maxUploadMb: SERVER_CONFIG.upload.maxFileSizeMb,
      timestamp: new Date().toISOString(),
    },
  });
});

// 2. Protected Firebase Auth identity verification endpoint
router.get('/auth/verify', requireAuthMiddleware, (req, res) => {
  res.json({
    ok: true,
    requestId: req.requestId,
    data: {
      verified: true,
      user: req.authUser,
    },
  });
});

// 3. Verified Government Schemes discovery endpoints
router.get('/schemes', optionalAuthMiddleware, (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : undefined;
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  const state = typeof req.query.state === 'string' ? req.query.state : undefined;
  const level = typeof req.query.level === 'string' ? req.query.level : undefined;
  const beneficiary = typeof req.query.beneficiary === 'string' ? req.query.beneficiary : undefined;
  const popularOnly = req.query.popular === 'true';

  const items = searchVerifiedSchemes({
    q,
    category,
    state,
    level,
    beneficiary,
    popularOnly,
  });

  res.json({
    ok: true,
    requestId: req.requestId,
    data: {
      total: items.length,
      schemes: items,
    },
  });
});

router.get('/schemes/:id', optionalAuthMiddleware, (req, res) => {
  const rawId = typeof req.params.id === 'string' ? req.params.id.trim() : '';
  if (!rawId || rawId.length > 128 || !/^[a-zA-Z0-9_-]+$/.test(rawId)) {
    res.status(400).json({
      ok: false,
      requestId: req.requestId,
      error: { code: 'INVALID_SCHEME_ID', message: 'Invalid scheme identifier.' },
    });
    return;
  }

  const scheme = getVerifiedSchemeById(rawId);
  if (!scheme) {
    res.status(404).json({
      ok: false,
      requestId: req.requestId,
      error: { code: 'SCHEME_NOT_FOUND', message: 'Verified scheme not found.' },
    });
    return;
  }

  res.json({
    ok: true,
    requestId: req.requestId,
    data: { scheme },
  });
});

// 4. Ask BhashaSetu — Grounded Multilingual Gemini Assistant
router.post('/chat', optionalAuthMiddleware, aiLimiter, async (req, res) => {
  const parsed = ChatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: 'VALIDATION_ERROR',
        message: parsed.error.issues[0]?.message || 'Invalid chat request payload.',
      },
    });
    return;
  }

  const { message, language, history, userContext } = parsed.data;
  const groundedSchemes = retrieveRelevantSchemesForQuery(message, userContext?.state, 6);

  try {
    const aiResult = await generateGroundedChatResponse({
      message,
      language,
      history,
      groundedSchemes,
      userContext,
      requestId: req.requestId,
    });

    const matchedSchemes = groundedSchemes.filter((s) =>
      aiResult.matchedSchemeIds.includes(s.id)
    );

    const disclaimer = CHAT_DISCLAIMERS[language] || CHAT_DISCLAIMERS.en;

    res.json({
      ok: true,
      requestId: req.requestId,
      data: {
        answer: aiResult.answer,
        matchedSchemeIds: aiResult.matchedSchemeIds,
        matchedSchemes,
        followUpQuestions: aiResult.followUpQuestions,
        languageDetected: aiResult.languageDetected,
        disclaimer,
      },
    });
  } catch (error) {
    const gemErr =
      error instanceof GeminiServiceError
        ? error
        : new GeminiServiceError('GEMINI_UNAVAILABLE', 'Unable to process chat request.', 500);

    res.status(gemErr.statusCode).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: gemErr.code,
        message: gemErr.message,
      },
    });
  }
});

// 5. Document Analyser — Upload & Multimodal Gemini Analysis
router.post(
  '/documents/analyze',
  optionalAuthMiddleware,
  aiLimiter,
  (req, res, next) => {
    upload.single('file')(req, res, (err: unknown) => {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          res.status(413).json({
            ok: false,
            requestId: req.requestId,
            error: {
              code: 'FILE_TOO_LARGE',
              message: `File exceeds the ${SERVER_CONFIG.upload.maxFileSizeMb} MB upload limit.`,
            },
          });
          return;
        }
        res.status(400).json({
          ok: false,
          requestId: req.requestId,
          error: { code: 'UPLOAD_ERROR', message: err.message },
        });
        return;
      }
      if (err) {
        res.status(400).json({
          ok: false,
          requestId: req.requestId,
          error: { code: 'UPLOAD_ERROR', message: 'Failed to process file upload.' },
        });
        return;
      }
      next();
    });
  },
  async (req, res) => {
    const file = req.file;
    if (!file) {
      res.status(400).json({
        ok: false,
        requestId: req.requestId,
        error: { code: 'FILE_REQUIRED', message: 'Please select a PDF, JPG, or PNG file to analyse.' },
      });
      return;
    }

    const rawMime = (file.mimetype || '').toLowerCase().trim();
    const lowerName = (file.originalname || '').toLowerCase();
    let mimeType = rawMime;
    if (rawMime === 'image/jpg' || rawMime === 'image/pjpeg') {
      mimeType = 'image/jpeg';
    } else if (rawMime === 'application/x-pdf') {
      mimeType = 'application/pdf';
    } else if (!rawMime || rawMime === 'application/octet-stream') {
      if (lowerName.endsWith('.pdf')) mimeType = 'application/pdf';
      else if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) mimeType = 'image/jpeg';
      else if (lowerName.endsWith('.png')) mimeType = 'image/png';
    }

    if (!SERVER_CONFIG.upload.allowedMimeTypes.has(mimeType)) {
      res.status(400).json({
        ok: false,
        requestId: req.requestId,
        error: {
          code: 'UNSUPPORTED_FILE_TYPE',
          message: 'Unsupported file format. Only PDF, JPG, JPEG, and PNG files are allowed.',
        },
      });
      return;
    }

    if (!validateFileMagicBytes(file.buffer, mimeType)) {
      res.status(400).json({
        ok: false,
        requestId: req.requestId,
        error: {
          code: 'INVALID_FILE_SIGNATURE',
          message: 'The uploaded file content does not match its declared PDF/JPEG/PNG format.',
        },
      });
      return;
    }

    const langParse = LanguageSchema.safeParse(req.body?.language);
    const language: Language = langParse.success ? langParse.data : 'en';
    const cleanedName = (file.originalname || 'document').replace(/[^\w.\- ]+/g, '_').trim().slice(0, 180);
    const safeFileName = cleanedName || 'document';

    try {
      const analysis = await analyzeUploadedDocument({
        buffer: file.buffer,
        fileName: safeFileName,
        mimeType: mimeType as 'application/pdf' | 'image/jpeg' | 'image/png',
        language,
        requestId: req.requestId,
      });

      res.json({
        ok: true,
        requestId: req.requestId,
        data: { analysis },
      });
    } catch (error) {
      const gemErr =
        error instanceof GeminiServiceError
          ? error
          : new GeminiServiceError('GEMINI_UNAVAILABLE', 'Document analysis failed. Please try again.', 500);

      res.status(gemErr.statusCode).json({
        ok: false,
        requestId: req.requestId,
        error: {
          code: gemErr.code,
          message: gemErr.message,
        },
      });
    }
  }
);

// 6. Document Follow-up Q&A
router.post('/documents/followup', optionalAuthMiddleware, aiLimiter, async (req, res) => {
  const parsed = DocumentFollowUpSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: 'VALIDATION_ERROR',
        message: parsed.error.issues[0]?.message || 'Invalid follow-up question payload.',
      },
    });
    return;
  }

  try {
    const answer = await answerDocumentFollowUp({
      question: parsed.data.question,
      language: parsed.data.language,
      documentContext: parsed.data.documentContext,
      requestId: req.requestId,
    });

    res.json({
      ok: true,
      requestId: req.requestId,
      data: { answer },
    });
  } catch (error) {
    const gemErr =
      error instanceof GeminiServiceError
        ? error
        : new GeminiServiceError('GEMINI_UNAVAILABLE', 'Follow-up question failed.', 500);

    res.status(gemErr.statusCode).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: gemErr.code,
        message: gemErr.message,
      },
    });
  }
});

// 7. Deterministic Eligibility Evaluation + Optional Gemini Plain-Language Explanation
router.post('/eligibility/evaluate', optionalAuthMiddleware, async (req, res) => {
  const parsed = EligibilityRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      requestId: req.requestId,
      error: {
        code: 'VALIDATION_ERROR',
        message: parsed.error.issues[0]?.message || 'Invalid eligibility evaluation input.',
      },
    });
    return;
  }

  const { includeAiExplanation, ...input } = parsed.data;
  const deterministic = evaluateDeterministicEligibility(input);

  let aiExplanation: string | null = null;
  let aiExplanationStatus: 'generated' | 'unavailable' = 'unavailable';
  let aiExplanationError: string | undefined;

  if (includeAiExplanation) {
    try {
      aiExplanation = await explainEligibilityResults({
        input,
        potentiallyEligible: deterministic.potentiallyEligible,
        moreInfoRequired: deterministic.moreInfoRequired,
        likelyNotEligible: deterministic.likelyNotEligible,
        requestId: req.requestId,
      });
      aiExplanationStatus = 'generated';
    } catch (error) {
      const gemErr =
        error instanceof GeminiServiceError
          ? error
          : new GeminiServiceError('GEMINI_UNAVAILABLE', 'AI explanation temporarily unavailable.', 500);
      aiExplanationError = gemErr.message;
      logger.warn('eligibility_ai_explanation_unavailable', {
        requestId: req.requestId,
        errorCategory: gemErr.code,
      });
    }
  }

  const disclaimer = ELIGIBILITY_DISCLAIMERS[input.language] || ELIGIBILITY_DISCLAIMERS.en;

  const payload: EligibilityEvaluationResponse = {
    evaluatedAt: new Date().toISOString(),
    input,
    potentiallyEligible: deterministic.potentiallyEligible,
    moreInfoRequired: deterministic.moreInfoRequired,
    likelyNotEligible: deterministic.likelyNotEligible,
    aiExplanation,
    aiExplanationStatus,
    aiExplanationError,
    disclaimer,
  };

  res.json({
    ok: true,
    requestId: req.requestId,
    data: payload,
  });
});

export default router;
