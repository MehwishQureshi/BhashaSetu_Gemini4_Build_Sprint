/**
 * File: src/screens/EligibilityCheckerScreen.tsx
 * Responsibility: Faithful Civic Ivory implementation of the Stitch Eligibility Checker
 * (code_ffbf6a56.html / screen_e711b287.png) wired to BhashaSetu's deterministic backend
 * rule engine (/api/v1/eligibility/evaluate), optional Gemini multilingual explanation,
 * Firestore assessment persistence, and Print/PDF summary export.
 * Feature: Interactive Deterministic Eligibility Checker.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/services/apiClient.ts, src/config/appConfig.ts.
 */

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  Info,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig.ts';
import { useApp } from '../context/AppContext.tsx';
import { useSpeechTools } from '../hooks/useSpeechTools.ts';
import { pickLocalized } from '../i18n/localize.ts';
import { apiClient } from '../services/apiClient.ts';
import type {
  AgeBracket,
  EligibilityEvaluationResponse,
  IncomeBracket,
  Language,
  OccupationType,
  SchemeEligibilityResult,
  SocialCategoryTag,
} from '../types/index.ts';

const AGE_OPTIONS: { value: AgeBracket; label: string }[] = [
  { value: '18-25', label: '18 - 25 yrs' },
  { value: '26-35', label: '26 - 35 yrs' },
  { value: '36-55', label: '36 - 55 yrs' },
  { value: '56+', label: '56+ Senior' },
];

const OCCUPATION_OPTIONS: {
  value: OccupationType;
  title: string;
  desc: string;
  vernacular: string;
}[] = [
  {
    value: 'farmer',
    title: 'Small Farmer / Agri Cultivator',
    desc: 'Holds operational agricultural land or cultivates notified crops',
    vernacular: 'ಕೃಷಿಕ / ಸಣ್ಣ ರೈತರು • किसान',
  },
  {
    value: 'salaried',
    title: 'Salaried / Private Employee',
    desc: 'Formal payroll, EPF/ESIC registered employment',
    vernacular: 'वेतनभोगी कर्मचारी • ವೇತನದಾರರು',
  },
  {
    value: 'vendor_self_employed',
    title: 'Street Vendor / Self-Employed',
    desc: 'Micro-enterprise, street vending, or traditional artisanal trade',
    vernacular: 'ಸ್ವಯಂ ಉದ್ಯೋಗಿ / ವ್ಯಾಪಾರಿ',
  },
  {
    value: 'unemployed_graduate',
    title: 'Unemployed / Job Seeker',
    desc: 'Graduated / diploma holder seeking employment',
    vernacular: 'ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿ / बेरोजगार',
  },
  {
    value: 'student',
    title: 'Student / Enrolled Scholar',
    desc: 'Pursuing higher secondary, diploma, or college degree',
    vernacular: 'ವಿದ್ಯಾರ್ಥಿ / छात्र',
  },
  {
    value: 'homemaker',
    title: 'Homemaker / Caregiver',
    desc: 'Eligible for family welfare & maternal assistance schemes',
    vernacular: 'ಗೃಹಣಿ / गृहणी',
  },
];

const INCOME_OPTIONS: { value: IncomeBracket; label: string; sub: string }[] = [
  { value: 'under_1_5L', label: 'Under ₹1.5 Lakh', sub: 'BPL / Priority Ration' },
  { value: '1_5L_to_3L', label: '₹1.5L – ₹3.0 Lakh', sub: 'EWS Threshold' },
  { value: '3L_to_6L', label: '₹3.0L – ₹6.0 Lakh', sub: 'MIG-I Bracket' },
  { value: 'above_6L', label: 'Above ₹6.0 Lakh', sub: 'Standard Taxpayer' },
];

const SOCIAL_OPTIONS: { value: SocialCategoryTag; label: string }[] = [
  { value: 'OBC', label: 'OBC (Other Backward)' },
  { value: 'SC_ST', label: 'SC / ST Categories' },
  { value: 'Minority', label: 'Minority Community' },
  { value: 'PWD', label: 'Divyangjan (PWD)' },
  { value: 'FemaleHeaded', label: 'Female Headed Family' },
  { value: 'None', label: 'None of these' },
];

export const EligibilityCheckerScreen: React.FC = () => {
  const { language, t, userProfile, navigateTo, saveAssessment } = useApp();

  const [stateCode, setStateCode] = useState(userProfile?.state || 'KA');
  const [district, setDistrict] = useState(userProfile?.district || '');
  const [ageBracket, setAgeBracket] = useState<AgeBracket>('26-35');
  const [occupation, setOccupation] = useState<OccupationType>('farmer');
  const [incomeBracket, setIncomeBracket] = useState<IncomeBracket>('under_1_5L');
  const [socialCategories, setSocialCategories] = useState<SocialCategoryTag[]>(['OBC']);

  const [explanationLang, setExplanationLang] = useState<Language>(language);
  const [evaluation, setEvaluation] = useState<EligibilityEvaluationResponse | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);
  const [saving, setSaving] = useState(false);

  const { canSpeak, speakingId, toggleSpeak, stopSpeaking } = useSpeechTools(explanationLang);

  useEffect(() => {
    setExplanationLang(language);
  }, [language]);

  // Run fast deterministic preview on initial mount and whenever form inputs change (without AI latency on every click)
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      apiClient
        .evaluateEligibility(
          {
            state: stateCode,
            district: district.trim() || undefined,
            ageBracket,
            occupation,
            incomeBracket,
            socialCategories,
            language: explanationLang,
          },
          false
        )
        .then((res) => {
          if (active) {
            setEvaluation((prev) => ({
              ...res,
              aiExplanation: prev?.aiExplanation ?? null,
              aiExplanationStatus: prev?.aiExplanationStatus ?? 'unavailable',
            }));
          }
        })
        .catch(() => {
          // Keep UI smooth during live typing
        });
    }, 180);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [stateCode, district, ageBracket, occupation, incomeBracket, socialCategories, explanationLang]);

  const handleToggleSocial = (tag: SocialCategoryTag) => {
    setSavedFlag(false);
    setSocialCategories((prev) => {
      if (tag === 'None') return ['None'];
      const withoutNone = prev.filter((item) => item !== 'None');
      if (withoutNone.includes(tag)) {
        const next = withoutNone.filter((item) => item !== tag);
        return next.length > 0 ? next : ['None'];
      }
      return [...withoutNone, tag];
    });
  };

  const runFullEvaluationWithAi = async (targetLang: Language = explanationLang) => {
    setEvaluating(true);
    setErrorMsg(null);
    setSavedFlag(false);
    try {
      const res = await apiClient.evaluateEligibility(
        {
          state: stateCode,
          district: district.trim() || undefined,
          ageBracket,
          occupation,
          incomeBracket,
          socialCategories,
          language: targetLang,
        },
        true
      );
      setEvaluation(res);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to evaluate eligibility right now.');
    } finally {
      setEvaluating(false);
    }
  };

  const handleSaveAssessment = async () => {
    if (!evaluation) return;
    setSaving(true);
    try {
      await saveAssessment(evaluation);
      setSavedFlag(true);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setStateCode('KA');
    setDistrict('');
    setAgeBracket('26-35');
    setOccupation('farmer');
    setIncomeBracket('under_1_5L');
    setSocialCategories(['OBC']);
    setSavedFlag(false);
    setEvaluation((prev) => (prev ? { ...prev, aiExplanation: null, aiExplanationStatus: 'unavailable' } : null));
  };

  const selectedStateObj = APP_CONFIG.indianStates.find((s) => s.code === stateCode);
  const totalMatchedCount =
    (evaluation?.potentiallyEligible.length || 0) + (evaluation?.moreInfoRequired.length || 0);

  const renderResultCard = (item: SchemeEligibilityResult, variant: 'eligible' | 'more' | 'ineligible') => {
    const scheme = item.scheme;
    const isEligible = variant === 'eligible';
    const isMore = variant === 'more';

    return (
      <div
        key={scheme.id}
        className={`p-4 rounded-2xl flex flex-col gap-3 border transition-colors ${
          variant === 'ineligible'
            ? 'bg-surface-container-low/90 border-outline-variant/25'
            : 'bg-surface-container-lowest border-outline-variant/30 shadow-xs'
        }`}
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-on-surface-variant">
              <span className="font-semibold text-primary">{scheme.state}</span>
              <span aria-hidden="true">·</span>
              <span>{scheme.category}</span>
            </div>
            <h3 className="font-display text-base font-semibold text-on-surface leading-snug">
              {pickLocalized(scheme.name, explanationLang)}
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {pickLocalized(scheme.shortBenefit, explanationLang)}
            </p>
          </div>

          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              isEligible
                ? 'bg-primary text-on-primary'
                : isMore
                  ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                  : 'bg-error-container text-on-error-container'
            }`}
          >
            {isEligible ? (
              <Check className="w-4 h-4" />
            ) : isMore ? (
              <Clock className="w-4 h-4" />
            ) : (
              <XCircle className="w-4 h-4" />
            )}
          </span>
        </div>

        {/* Criteria breakdown */}
        {isEligible && item.satisfiedCriteria.length > 0 && (
          <div className="p-2.5 rounded-xl bg-surface-container-low text-xs text-on-surface-variant flex flex-col gap-1">
            <span className="font-semibold text-primary">{t.eligibility.satisfiedCriteria}:</span>
            <ul className="list-disc pl-4 space-y-0.5">
              {item.satisfiedCriteria.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        {isMore && item.missingInformation.length > 0 && (
          <div className="p-2.5 rounded-xl bg-tertiary-fixed/35 text-xs text-on-tertiary-fixed-variant flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              {item.missingInformation.map((m, idx) => (
                <span key={idx}>{m}</span>
              ))}
            </div>
          </div>
        )}

        {variant === 'ineligible' && item.unmetCriteria.length > 0 && (
          <div className="p-2.5 rounded-xl bg-error-container/50 text-xs text-on-error-container flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              {item.unmetCriteria.map((u, idx) => (
                <span key={idx}>{u}</span>
              ))}
            </div>
          </div>
        )}

        {/* Card Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <a
            href={scheme.officialApplicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-on-surface-variant hover:text-primary inline-flex items-center gap-1"
          >
            <span>{scheme.gazetteOrPortalRef.split('•')[0].trim()}</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={() => navigateTo('explore-schemes', { schemeId: scheme.id })}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              isEligible
                ? 'bg-primary text-on-primary hover:bg-primary-container'
                : isMore
                  ? 'bg-tertiary text-on-tertiary hover:bg-tertiary-container'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
            }`}
          >
            {t.eligibility.viewGuidelines}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col w-full gap-6 pb-8">
      {/* Stitch Ambient Hero & 4-Step Stepper Card */}
      <section className="relative w-full overflow-hidden rounded-3xl bg-surface-container-lowest p-5 sm:p-8 shadow-sm border border-outline-variant/25">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-fixed/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-tertiary-fixed/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="text-primary uppercase tracking-wider">
                {t.eligibility.badgeRuleEngine}
              </span>
              <span aria-hidden="true" className="text-outline-variant">·</span>
              <span className="text-on-surface-variant">{t.eligibility.liveStatutoryDb}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
              {t.eligibility.pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant">
              {t.eligibility.pageSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low self-start md:self-auto">
            <div className="w-11 h-11 rounded-xl bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex flex-col pr-1">
              <span className="text-xs font-semibold text-on-surface">{t.eligibility.trustTitle}</span>
              <span className="text-[11px] text-on-surface-variant">{t.eligibility.trustSubtitle}</span>
            </div>
          </div>
        </div>

        {/* 4-Step Visual Stepper */}
        <div className="relative z-10 pt-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            <div className="flex flex-col gap-1 p-3 rounded-xl bg-surface-container-low">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-primary">{t.eligibility.step1Label}</span>
                <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-on-primary">
                  <Check className="w-3 h-3" />
                </span>
              </div>
              <span className="text-sm font-semibold text-on-surface">{t.eligibility.step1Title}</span>
              <span className="text-[11px] text-primary">{ageBracket}</span>
            </div>

            <div className="flex flex-col gap-1 p-3 rounded-xl bg-surface-container-low">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-primary">{t.eligibility.step2Label}</span>
                <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-on-primary">
                  <Check className="w-3 h-3" />
                </span>
              </div>
              <span className="text-sm font-semibold text-on-surface">{t.eligibility.step2Title}</span>
              <span className="text-[11px] text-primary">{selectedStateObj?.name || stateCode}</span>
            </div>

            <div className="flex flex-col gap-1 p-3 rounded-xl bg-primary text-on-primary shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-on-primary/90 uppercase tracking-wider">
                  {t.eligibility.step3Label}
                </span>
                <ClipboardCheck className="w-4 h-4 text-on-primary/90" />
              </div>
              <span className="text-sm font-bold text-on-primary">{t.eligibility.step3Title}</span>
              <span className="text-[11px] text-on-primary/80">{t.eligibility.step3Status}</span>
            </div>

            <div className="flex flex-col gap-1 p-3 rounded-xl bg-surface-container-low">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-on-surface-variant">{t.eligibility.step4Label}</span>
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-semibold text-on-surface">{t.eligibility.step4Title}</span>
              <span className="text-[11px] text-on-surface-variant tabular-nums">
                {totalMatchedCount} {t.eligibility.schemesDetected.toLowerCase()}
              </span>
            </div>
          </div>

          <div className="w-full bg-surface-container-high h-1.5 rounded-full mt-4 overflow-hidden">
            <div
              className="bg-primary h-full rounded-full transition-all duration-300"
              style={{ width: evaluation?.aiExplanation ? '100%' : '75%' }}
            />
          </div>
        </div>
      </section>

      {/* Main 12-Col Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (7 Cols): Socio-Economic Evaluation Form */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="bg-surface-container-lowest rounded-3xl p-5 sm:p-8 shadow-sm border border-outline-variant/25">
            <div className="flex items-center justify-between pb-5 border-b border-outline-variant/20">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-primary-fixed text-on-primary-fixed">
                  <ClipboardCheck className="w-5 h-5" />
                </span>
                <h2 className="font-display text-lg font-semibold text-on-surface">
                  {t.eligibility.formTitle}
                </h2>
              </div>
              <span className="text-xs font-medium text-on-surface-variant">
                {t.eligibility.autoSaving}
              </span>
            </div>

            <form
              className="flex flex-col gap-6 pt-5"
              onSubmit={(e) => {
                e.preventDefault();
                void runFullEvaluationWithAi(explanationLang);
              }}
            >
              {/* Q1: State & District */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline gap-2">
                  <label className="text-base font-semibold text-on-surface flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <span>{t.eligibility.q1Label}</span>
                  </label>
                  <span className="text-xs text-on-surface-variant shrink-0">राज्य / ರಾಜ್ಯ</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    value={stateCode}
                    onChange={(e) => {
                      setStateCode(e.target.value);
                      setSavedFlag(false);
                    }}
                    className="w-full h-12 bg-surface-container-low rounded-xl px-3.5 text-sm sm:text-base text-on-surface border border-outline-variant/40 focus:outline-none focus:bg-surface-container-lowest focus:border-primary cursor-pointer"
                  >
                    {APP_CONFIG.indianStates.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.native})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    maxLength={80}
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder={t.eligibility.q1DistrictPlaceholder}
                    className="w-full h-12 bg-surface-container-low rounded-xl px-3.5 text-sm text-on-surface border border-outline-variant/40 focus:outline-none focus:bg-surface-container-lowest focus:border-primary"
                  />
                </div>
              </div>

              {/* Q2: Age Bracket */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="text-base font-semibold text-on-surface flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <span>{t.eligibility.q2Label}</span>
                  </span>
                  <span className="text-xs text-on-surface-variant shrink-0">आयु सीमा / ವಯಸ್ಸು</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {AGE_OPTIONS.map((opt) => {
                    const active = ageBracket === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setAgeBracket(opt.value);
                          setSavedFlag(false);
                        }}
                        className={`py-2.5 px-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                        }`}
                      >
                        {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        <span className="whitespace-nowrap">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Q3: Primary Occupation */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="text-base font-semibold text-on-surface flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <span>{t.eligibility.q3Label}</span>
                  </span>
                  <span className="text-xs text-on-surface-variant shrink-0">व्यवसाय / ಉದ್ಯೋಗ</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {OCCUPATION_OPTIONS.map((opt) => {
                    const checked = occupation === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`relative flex items-start gap-3 p-4 rounded-2xl cursor-pointer transition-all ${
                          checked
                            ? 'bg-surface-container-low ring-2 ring-primary shadow-xs'
                            : 'bg-surface-container-low hover:bg-surface-container'
                        }`}
                      >
                        <input
                          type="radio"
                          name="occupation"
                          checked={checked}
                          onChange={() => {
                            setOccupation(opt.value);
                            setSavedFlag(false);
                          }}
                          className="mt-1 accent-primary w-4 h-4 cursor-pointer shrink-0"
                        />
                        <div className="flex flex-col gap-0.5">
                          <span
                            className={`text-sm font-semibold ${
                              checked ? 'text-primary' : 'text-on-surface'
                            }`}
                          >
                            {opt.title}
                          </span>
                          <span className="text-xs text-on-surface-variant">{opt.desc}</span>
                          <span className="text-[11px] font-medium text-primary/90 mt-0.5">
                            {opt.vernacular}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Q4: Total Family Annual Income */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="text-base font-semibold text-on-surface flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold flex items-center justify-center shrink-0">
                      4
                    </span>
                    <span>{t.eligibility.q4Label}</span>
                  </span>
                  <span className="text-xs text-on-surface-variant shrink-0">वार्षिक आय / ವಾರ್ಷಿಕ ಆದಾಯ</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-surface-container-low rounded-2xl">
                  {INCOME_OPTIONS.map((opt) => {
                    const active = incomeBracket === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setIncomeBracket(opt.value);
                          setSavedFlag(false);
                        }}
                        className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex flex-col items-center text-center cursor-pointer ${
                          active
                            ? 'bg-primary-container text-on-primary-container shadow-sm'
                            : 'text-on-surface-variant hover:bg-surface-container-high'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[11px] font-normal opacity-80">{opt.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Q5: Social Category & Affirmative Criteria */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="text-base font-semibold text-on-surface flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold flex items-center justify-center shrink-0">
                      5
                    </span>
                    <span>{t.eligibility.q5Label}</span>
                  </span>
                  <span className="text-xs text-on-surface-variant shrink-0">{t.eligibility.q5Hint}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SOCIAL_OPTIONS.map((opt) => {
                    const checked = socialCategories.includes(opt.value);
                    return (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-2.5 p-3 rounded-xl cursor-pointer transition-colors ${
                          checked
                            ? 'bg-primary-fixed/30 ring-1 ring-primary'
                            : 'bg-surface-container-low hover:bg-surface-container'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleSocial(opt.value)}
                          className="w-4 h-4 accent-primary rounded cursor-pointer shrink-0"
                        />
                        <span className="text-xs sm:text-sm font-medium text-on-surface">{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-outline-variant/20 no-print">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.eligibility.previousStep}</span>
                </button>

                <button
                  type="submit"
                  disabled={evaluating}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold shadow-sm inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {evaluating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t.eligibility.evaluatingBtn}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.eligibility.checkEligibilityBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Statutory Privacy Assurance Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low flex items-start gap-3.5 border border-outline-variant/25">
            <div className="w-10 h-10 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-xs shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-on-surface">
                {t.eligibility.privacyTitle}
              </span>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {t.eligibility.privacyBody}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (5 Cols): Live Deterministic Results + Gemini Vernacular Explanation */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Summary Banner */}
          <div className="rounded-3xl bg-surface-container-lowest p-5 sm:p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                {t.eligibility.resultsSyncBadge}
              </span>
              <button
                type="button"
                disabled={!evaluation || saving || savedFlag}
                onClick={() => void handleSaveAssessment()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-primary disabled:opacity-60 transition-colors cursor-pointer no-print"
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>{savedFlag ? t.eligibility.savedAssessment : t.eligibility.saveAssessmentBtn}</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-13 h-13 rounded-2xl bg-tertiary text-on-tertiary flex items-center justify-center font-display text-xl font-bold shadow-sm shrink-0 tabular-nums">
                {evaluation?.potentiallyEligible.length ?? 0}
              </div>
              <div className="flex flex-col">
                <h2 className="font-display text-lg font-bold text-on-surface">
                  {totalMatchedCount} {t.eligibility.schemesDetected}
                </h2>
                <span className="text-xs sm:text-sm text-on-surface-variant">
                  {t.eligibility.matchedSummaryPrefix} {selectedStateObj?.name || stateCode}
                </span>
              </div>
            </div>

            {/* Vernacular AI Explanation Switcher (All 7 Languages) */}
            <div className="flex flex-col gap-2 bg-surface-container-low p-2.5 rounded-xl no-print">
              <span className="text-xs font-medium text-on-surface-variant px-1">
                {t.eligibility.aiSummaryLabel}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {APP_CONFIG.supportedLanguages.map((langOpt) => (
                  <button
                    key={langOpt.code}
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setExplanationLang(langOpt.code);
                      void runFullEvaluationWithAi(langOpt.code);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      explanationLang === langOpt.code
                        ? 'bg-primary text-on-primary shadow-xs'
                        : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                    }`}
                  >
                    {langOpt.nativeLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Gemini Plain-Language Explanation Output */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-error-container/60 text-on-error-container text-xs">
                {errorMsg}
              </div>
            )}

            {evaluation?.aiExplanation && (
              <div className="p-4 rounded-2xl bhashasetu-ai-surface text-sm flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.eligibility.aiSummaryLabel}</span>
                  </div>
                  {canSpeak && (
                    <button
                      type="button"
                      onClick={() =>
                        toggleSpeak('eligibility_ai_summary', evaluation.aiExplanation || '', explanationLang)
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-lowest/85 hover:bg-surface-container-lowest text-xs font-semibold text-primary transition-colors cursor-pointer no-print"
                    >
                      {speakingId === 'eligibility_ai_summary' ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>{t.enhancements.stopListening}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{t.enhancements.listen}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                <p className="leading-relaxed">{evaluation.aiExplanation}</p>
              </div>
            )}

            {evaluation?.aiExplanationError && !evaluation.aiExplanation && (
              <div className="p-3 rounded-xl bg-tertiary-fixed/35 text-on-tertiary-fixed-variant text-xs">
                {evaluation.aiExplanationError} Deterministic results below remain fully active.
              </div>
            )}
          </div>

          {/* Bucket 1: Potentially Eligible */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {t.eligibility.highLikelihood} ({evaluation?.potentiallyEligible.length ?? 0})
                </span>
              </span>
            </div>
            {evaluation && evaluation.potentiallyEligible.length > 0 ? (
              evaluation.potentiallyEligible.map((item) => renderResultCard(item, 'eligible'))
            ) : (
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 text-xs text-on-surface-variant">
                No direct 100% matches yet for the current combination. Check "More Information Required" below or adjust your profile inputs.
              </div>
            )}
          </div>

          {/* Bucket 2: More Information Required */}
          {evaluation && evaluation.moreInfoRequired.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-tertiary uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-4 h-4" />
                  <span>
                    {t.eligibility.actionRequired} ({evaluation.moreInfoRequired.length})
                  </span>
                </span>
              </div>
              {evaluation.moreInfoRequired.map((item) => renderResultCard(item, 'more'))}
            </div>
          )}

          {/* Bucket 3: Likely Not Eligible (show top 3 transparent disqualifications) */}
          {evaluation && evaluation.likelyNotEligible.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-error" />
                  <span>
                    {t.eligibility.likelyIneligible} ({evaluation.likelyNotEligible.length})
                  </span>
                </span>
              </div>
              {evaluation.likelyNotEligible.slice(0, 3).map((item) => renderResultCard(item, 'ineligible'))}
            </div>
          )}

          {/* Export & Disclaimer Footer */}
          <div className="p-4 rounded-2xl bg-surface-container-lowest shadow-xs border border-outline-variant/25 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 no-print">
              <div className="flex items-center gap-2 text-xs font-semibold text-on-surface">
                <Download className="w-4 h-4 text-primary" />
                <span>{t.eligibility.downloadPdfTitle}</span>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3.5 py-1.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface transition-colors cursor-pointer"
              >
                {t.eligibility.printPdfBtn}
              </button>
            </div>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              {evaluation?.disclaimer || t.eligibility.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
