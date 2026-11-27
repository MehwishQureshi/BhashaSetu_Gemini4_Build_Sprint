/**
 * File: src/components/SchemeCard.tsx
 * Responsibility: Reusable Civic Ivory scheme card displaying localized title, ministry,
 * verified benefit, source verification date, bookmark toggle, and details action.
 * Feature: Scheme Discovery UI.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/types/index.ts.
 */

import React from 'react';
import { ArrowRight, Bookmark, BookmarkCheck, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import type { GovernmentScheme } from '../types/index.ts';

interface SchemeCardProps {
  scheme: GovernmentScheme;
  onSelect: (schemeId: string) => void;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({ scheme, onSelect }) => {
  const { language, t, isSchemeBookmarked, toggleBookmark } = useApp();
  const bookmarked = isSchemeBookmarked(scheme.id);

  const levelLabel =
    scheme.level === 'central'
      ? t.schemes.central
      : scheme.level === 'state'
        ? t.schemes.state
        : t.schemes.joint;

  return (
    <article className="bg-surface-container-lowest rounded-2xl p-5 shadow-[0_1px_4px_rgba(15,23,42,0.05)] border border-outline-variant/30 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="text-xs font-medium text-on-surface-variant flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-primary">{levelLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{scheme.state}</span>
            <span aria-hidden="true">·</span>
            <span>{scheme.category}</span>
          </div>
          <button
            type="button"
            aria-label={bookmarked ? t.schemes.bookmarked : t.schemes.bookmark}
            onClick={(e) => {
              e.stopPropagation();
              void toggleBookmark(scheme);
            }}
            className={`p-1.5 rounded-lg transition-colors shrink-0 cursor-pointer ${
              bookmarked
                ? 'bg-primary-fixed/70 text-on-primary-fixed'
                : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
            }`}
          >
            {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        <h3 className="font-display text-lg font-semibold text-on-surface leading-snug">
          {scheme.name[language]}
        </h3>

        <p className="text-sm text-on-surface-variant leading-relaxed">
          {scheme.shortBenefit[language]}
        </p>

        <p className="text-xs text-on-surface-variant/85">{scheme.ministryOrDepartment}</p>
      </div>

      <div className="pt-3 border-t border-outline-variant/25 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-xs text-on-surface-variant">
          <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="tabular-nums">{t.schemes.lastVerified}: {scheme.lastVerifiedDate}</span>
        </span>
        <button
          type="button"
          onClick={() => onSelect(scheme.id)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary text-xs font-semibold transition-colors shrink-0 cursor-pointer"
        >
          <span>{t.schemes.viewDetails}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
};
