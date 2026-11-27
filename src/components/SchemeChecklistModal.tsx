/**
 * File: src/components/SchemeChecklistModal.tsx
 * Responsibility: Interactive printable and shareable localized application checklist modal
 * for any verified government scheme, allowing citizens to tick off required documents,
 * copy/share the checklist, or print/save as PDF.
 * Feature: Printable & Shareable Application Checklist.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/types/index.ts.
 */

import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckSquare,
  Copy,
  ExternalLink,
  Printer,
  Share2,
  ShieldCheck,
  Square,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { pickLocalized } from '../i18n/localize.ts';
import type { GovernmentScheme } from '../types/index.ts';

interface SchemeChecklistModalProps {
  scheme: GovernmentScheme;
  onClose: () => void;
}

export const SchemeChecklistModal: React.FC<SchemeChecklistModalProps> = ({ scheme, onClose }) => {
  const { language, t } = useApp();
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  const totalDocs = scheme.requiredDocuments.length;
  const completedCount = useMemo(
    () => Object.values(checkedDocs).filter(Boolean).length,
    [checkedDocs]
  );

  const toggleDoc = (index: number) => {
    setCheckedDocs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const buildShareText = (): string => {
    const docLines = scheme.requiredDocuments
      .map((d, idx) => `${checkedDocs[idx] ? '[x]' : '[ ]'} ${pickLocalized(d, language)}`)
      .join('\n');
    const stepLines = scheme.applicationSteps
      .map((s, idx) => `${idx + 1}. ${pickLocalized(s, language)}`)
      .join('\n');

    return [
      `${pickLocalized(scheme.name, language)} — ${t.enhancements.checklistTitle}`,
      `${scheme.ministryOrDepartment}`,
      '',
      `${t.schemes.benefits}: ${pickLocalized(scheme.shortBenefit, language)}`,
      '',
      `${t.schemes.requiredDocuments}:`,
      docLines,
      '',
      `${t.schemes.applicationSteps}:`,
      stepLines,
      '',
      `${t.schemes.applyOfficial}: ${scheme.officialApplicationUrl}`,
      `${t.schemes.lastVerified}: ${scheme.lastVerifiedDate}`,
    ].join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildShareText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handleShare = async () => {
    const text = buildShareText();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: pickLocalized(scheme.name, language),
          text,
          url: scheme.officialApplicationUrl,
        });
        return;
      } catch {
        // Fallback to copy if share is dismissed or unavailable
      }
    }
    await handleCopy();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-surface-container-lowest rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-outline-variant/30 my-auto flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-outline-variant/25">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {t.enhancements.checklistTitle}
            </span>
            <h2
              id="checklist-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-on-surface"
            >
              {pickLocalized(scheme.name, language)}
            </h2>
            <span className="text-xs text-on-surface-variant">{scheme.ministryOrDepartment}</span>
          </div>
          <button
            type="button"
            aria-label={t.enhancements.close}
            onClick={onClose}
            className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low cursor-pointer no-print"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Document Readiness Progress */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-on-surface">{t.schemes.requiredDocuments}</span>
            <span className="text-primary tabular-nums">
              {completedCount}/{totalDocs} {t.enhancements.docsReady}
            </span>
          </div>
          <div className="h-2 rounded-full bg-surface-container-low overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: totalDocs > 0 ? `${(completedCount / totalDocs) * 100}%` : '0%' }}
            />
          </div>
          <div className="flex flex-col gap-2 mt-1">
            {scheme.requiredDocuments.map((docItem, idx) => {
              const checked = Boolean(checkedDocs[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleDoc(idx)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors flex items-start gap-2.5 text-sm cursor-pointer ${
                    checked
                      ? 'bg-primary-fixed/30 border-primary/50 text-on-surface line-through opacity-80'
                      : 'bg-surface-container-low border-outline-variant/30 text-on-surface hover:border-primary/40'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-on-surface-variant shrink-0 mt-0.5" />
                  )}
                  <span>{pickLocalized(docItem, language)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Application Steps */}
        <div className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold text-on-surface uppercase tracking-wider">
            {t.schemes.applicationSteps}
          </h3>
          <ol className="list-decimal pl-5 text-sm text-on-surface-variant space-y-1.5">
            {scheme.applicationSteps.map((step, idx) => (
              <li key={idx}>{pickLocalized(step, language)}</li>
            ))}
          </ol>
        </div>

        {/* Official Portal + Verification */}
        <div className="p-3.5 rounded-2xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-on-surface-variant">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
            <span className="tabular-nums">
              {t.schemes.lastVerified}: <strong className="text-on-surface">{scheme.lastVerifiedDate}</strong>
            </span>
          </span>
          <a
            href={scheme.officialApplicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline break-all"
          >
            <span>{scheme.officialApplicationUrl}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-outline-variant/25 no-print">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? t.enhancements.copied : t.enhancements.copyChecklist}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleShare()}
            className="px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-primary" />
            <span>{t.enhancements.shareChecklist}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t.eligibility.printPdfBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
