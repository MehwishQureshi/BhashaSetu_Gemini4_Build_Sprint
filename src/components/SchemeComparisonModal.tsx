/**
 * File: src/components/SchemeComparisonModal.tsx
 * Responsibility: Side-by-side comparison modal allowing citizens to inspect up to 3 verified
 * Indian government schemes across benefits, eligibility criteria, required documents, and portals.
 * Feature: Scheme Comparison View.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/types/index.ts.
 */

import React from 'react';
import { CheckCircle2, ExternalLink, Scale, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { pickLocalized } from '../i18n/localize.ts';
import type { GovernmentScheme } from '../types/index.ts';

interface SchemeComparisonModalProps {
  schemes: GovernmentScheme[];
  onRemoveScheme: (schemeId: string) => void;
  onOpenScheme: (schemeId: string) => void;
  onClose: () => void;
}

export const SchemeComparisonModal: React.FC<SchemeComparisonModalProps> = ({
  schemes,
  onRemoveScheme,
  onOpenScheme,
  onClose,
}) => {
  const { language, t } = useApp();

  if (schemes.length === 0) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      className="fixed inset-0 z-50 bg-on-surface/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="bg-surface-container-lowest rounded-3xl max-w-6xl w-full p-5 sm:p-7 shadow-2xl border border-outline-variant/30 my-auto flex flex-col gap-5 max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-outline-variant/25 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed/60 text-on-primary-fixed flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 id="compare-modal-title" className="font-display text-lg sm:text-xl font-bold text-on-surface">
                {t.enhancements.compareTitle} ({schemes.length})
              </h2>
              <p className="text-xs text-on-surface-variant">{t.enhancements.compareSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            aria-label={t.enhancements.close}
            onClick={onClose}
            className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-auto flex-1">
          <div
            className="grid gap-4 min-w-[640px]"
            style={{ gridTemplateColumns: `repeat(${schemes.length}, minmax(0, 1fr))` }}
          >
            {schemes.map((scheme) => (
              <article
                key={scheme.id}
                className="rounded-2xl bg-surface-container-low/70 border border-outline-variant/30 p-4 flex flex-col gap-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-outline-variant/25">
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-semibold text-primary uppercase">
                      {scheme.level === 'central'
                        ? t.schemes.central
                        : scheme.level === 'state'
                          ? t.schemes.state
                          : t.schemes.joint}{' '}
                      · {scheme.state}
                    </span>
                    <h3 className="font-display text-base font-bold text-on-surface leading-snug">
                      {pickLocalized(scheme.name, language)}
                    </h3>
                    <span className="text-[11px] text-on-surface-variant">
                      {scheme.ministryOrDepartment}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove from comparison"
                    onClick={() => onRemoveScheme(scheme.id)}
                    className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Benefit */}
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {t.schemes.benefits}
                  </span>
                  <p className="text-xs sm:text-sm text-on-surface font-medium leading-relaxed">
                    {pickLocalized(scheme.shortBenefit, language)}
                  </p>
                </div>

                {/* Eligibility */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                    {t.schemes.eligibility}
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {scheme.eligibilityCriteria.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-xs text-on-surface-variant">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{pickLocalized(item, language)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Required Documents */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                    {t.schemes.requiredDocuments}
                  </span>
                  <ul className="list-disc pl-4 text-xs text-on-surface space-y-1">
                    {scheme.requiredDocuments.map((docItem, idx) => (
                      <li key={idx}>{pickLocalized(docItem, language)}</li>
                    ))}
                  </ul>
                </div>

                {/* Footer Actions */}
                <div className="mt-auto pt-3 border-t border-outline-variant/25 flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] text-on-surface-variant tabular-nums">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>
                      {t.schemes.lastVerified}: {scheme.lastVerifiedDate}
                    </span>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenScheme(scheme.id);
                        onClose();
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold text-center transition-colors cursor-pointer"
                    >
                      {t.schemes.viewDetails}
                    </button>
                    <a
                      href={scheme.officialApplicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-primary hover:bg-surface-container transition-colors"
                      title={t.schemes.applyOfficial}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
