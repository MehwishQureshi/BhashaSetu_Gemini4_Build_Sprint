/**
 * File: src/screens/ExploreSchemesScreen.tsx
 * Responsibility: Searchable and filterable verified government schemes catalog
 * (category, state, central/state/joint level, beneficiary) plus full Scheme Detail view
 * with verified benefits, eligibility, required documents, application steps, and official links.
 * Feature: Government Scheme Discovery & Details.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/services/apiClient.ts, src/data/verifiedSchemes.ts.
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  Filter,
  MessageSquareText,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SchemeCard } from '../components/SchemeCard.tsx';
import { SchemeChecklistModal } from '../components/SchemeChecklistModal.tsx';
import { SchemeComparisonModal } from '../components/SchemeComparisonModal.tsx';
import { APP_CONFIG } from '../config/appConfig.ts';
import { useApp } from '../context/AppContext.tsx';
import { SCHEME_CATEGORIES, VERIFIED_SCHEMES } from '../data/verifiedSchemes.ts';
import { pickLocalized } from '../i18n/localize.ts';
import { apiClient } from '../services/apiClient.ts';
import type { GovernmentScheme, Language } from '../types/index.ts';

function buildAskSchemePrompt(scheme: GovernmentScheme, lang: Language): string {
  const title = pickLocalized(scheme.name, lang);
  switch (lang) {
    case 'hi':
      return `${title} योजना के लिए पात्रता, दस्तावेज़ और आवेदन प्रक्रिया सरल भाषा में समझाएं।`;
    case 'kn':
      return `${title} ಯೋಜನೆಯ ಅರ್ಹತೆ, ದಾಖಲೆಗಳು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನವನ್ನು ಸರಳವಾಗಿ ವಿವರಿಸಿ.`;
    case 'ta':
      return `${title} திட்டத்திற்கான தகுதி, தேவையான ஆவணங்கள் மற்றும் விண்ணப்பிக்கும் முறையை எளிமையாக விளக்கவும்.`;
    case 'te':
      return `${title} పథకానికి అర్హత, అవసరమైన పత్రాలు మరియు దరఖాస్తు విధానాన్ని సులభంగా వివరించండి.`;
    case 'mr':
      return `${title} योजनेची पात्रता, आवश्यक कागदपत्रे आणि अर्ज प्रक्रिया सोप्या भाषेत समजावून सांगा.`;
    case 'bn':
      return `${title} প্রকল্পের যোগ্যতা, প্রয়োজনীয় নথি এবং আবেদন প্রক্রিয়া সহজ ভাষায় বুঝিয়ে বলুন।`;
    default:
      return `Explain eligibility, required documents, and step-by-step application process for ${title}.`;
  }
}

const BENEFICIARY_OPTIONS = [
  { value: 'all', label: 'All Beneficiaries' },
  { value: 'farmer', label: 'Farmers & Cultivators' },
  { value: 'student', label: 'Students & Scholars' },
  { value: 'women', label: 'Women & Girl Child' },
  { value: 'vendor', label: 'Street Vendors / Artisans / Micro-Business' },
  { value: 'senior', label: 'Senior Citizens' },
  { value: 'unemployed', label: 'Unemployed Youth / Graduates' },
  { value: 'salaried', label: 'Salaried Employees' },
];

export const ExploreSchemesScreen: React.FC = () => {
  const {
    language,
    t,
    selectedSchemeId,
    setSelectedSchemeId,
    globalSearchQuery,
    setGlobalSearchQuery,
    isSchemeBookmarked,
    toggleBookmark,
    navigateTo,
  } = useApp();

  const [queryText, setQueryText] = useState(globalSearchQuery);
  const [category, setCategory] = useState('ALL');
  const [stateFilter, setStateFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState('all');
  const [beneficiaryFilter, setBeneficiaryFilter] = useState('all');

  const [schemes, setSchemes] = useState<GovernmentScheme[]>(VERIFIED_SCHEMES);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showChecklistModal, setShowChecklistModal] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  useEffect(() => {
    if (globalSearchQuery !== queryText) {
      setQueryText(globalSearchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [globalSearchQuery]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg(null);

    const timer = window.setTimeout(() => {
      apiClient
        .fetchSchemes({
          q: queryText.trim() || undefined,
          category,
          state: stateFilter,
          level: levelFilter,
          beneficiary: beneficiaryFilter,
        })
        .then((res) => {
          if (active) setSchemes(res.schemes);
        })
        .catch((err) => {
          if (!active) return;
          setErrorMsg(err instanceof Error ? err.message : 'Unable to load schemes.');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [queryText, category, stateFilter, levelFilter, beneficiaryFilter]);

  const selectedScheme = useMemo(
    () =>
      selectedSchemeId
        ? VERIFIED_SCHEMES.find((s) => s.id === selectedSchemeId) ||
          schemes.find((s) => s.id === selectedSchemeId) ||
          null
        : null,
    [selectedSchemeId, schemes]
  );

  const comparedSchemes = useMemo(
    () =>
      compareIds
        .map((id) => VERIFIED_SCHEMES.find((s) => s.id === id) || schemes.find((s) => s.id === id))
        .filter((s): s is GovernmentScheme => Boolean(s)),
    [compareIds, schemes]
  );

  const handleToggleCompare = (schemeId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(schemeId)) {
        return prev.filter((id) => id !== schemeId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), schemeId];
      }
      return [...prev, schemeId];
    });
  };

  const handleResetFilters = () => {
    setQueryText('');
    setGlobalSearchQuery('');
    setCategory('ALL');
    setStateFilter('ALL');
    setLevelFilter('all');
    setBeneficiaryFilter('all');
  };

  // Detail View
  if (selectedScheme) {
    const bookmarked = isSchemeBookmarked(selectedScheme.id);
    const levelLabel =
      selectedScheme.level === 'central'
        ? t.schemes.central
        : selectedScheme.level === 'state'
          ? t.schemes.state
          : t.schemes.joint;

    return (
      <div className="flex flex-col gap-6 pb-8">
        <button
          type="button"
          onClick={() => setSelectedSchemeId(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline self-start cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.schemes.backToSchemes}</span>
        </button>

        {/* Scheme Hero Summary Card */}
        <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/30 flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface-variant">
                <span className="text-primary">{levelLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedScheme.state}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedScheme.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedScheme.gazetteOrPortalRef}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
                {pickLocalized(selectedScheme.name, language)}
              </h1>
              <p className="text-sm font-medium text-on-surface-variant">
                {selectedScheme.ministryOrDepartment}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => void toggleBookmark(selectedScheme)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  bookmarked
                    ? 'bg-primary-fixed text-on-primary-fixed'
                    : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
                }`}
              >
                {bookmarked ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
                <span>{bookmarked ? t.schemes.bookmarked : t.schemes.bookmark}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowChecklistModal(true)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ClipboardList className="w-4 h-4 text-primary" />
                <span>{t.enhancements.checklistBtn}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  navigateTo('ask-bhashasetu', {
                    chatPrompt: buildAskSchemePrompt(selectedScheme, language),
                  })
                }
                className="px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquareText className="w-4 h-4" />
                <span>{t.schemes.askAboutScheme}</span>
              </button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container-low text-sm sm:text-base text-on-surface font-medium">
            {pickLocalized(selectedScheme.shortBenefit, language)}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/25 text-xs text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span className="tabular-nums">
                {t.schemes.lastVerified}: <strong>{selectedScheme.lastVerifiedDate}</strong>
              </span>
            </span>
            <button
              type="button"
              onClick={() => navigateTo('eligibility-checker')}
              className="text-primary font-semibold hover:underline cursor-pointer"
            >
              {t.schemes.checkEligibilityNow} →
            </button>
          </div>
        </section>

        {/* Detailed Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
              <h2 className="font-display text-lg font-semibold text-on-surface">
                {t.schemes.description}
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {pickLocalized(selectedScheme.description, language)}
              </p>
            </section>

            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
              <h2 className="font-display text-lg font-semibold text-on-surface">
                {t.schemes.benefits}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {selectedScheme.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-on-surface">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                    <span>{pickLocalized(b, language)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
              <h2 className="font-display text-lg font-semibold text-on-surface">
                {t.schemes.eligibility}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {selectedScheme.eligibilityCriteria.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-on-surface-variant">
                    <span className="w-5 h-5 rounded-full bg-surface-container text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <span>{pickLocalized(item, language)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
              <h2 className="font-display text-lg font-semibold text-on-surface">
                {t.schemes.applicationSteps}
              </h2>
              <ol className="flex flex-col gap-3">
                {selectedScheme.applicationSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-on-surface-variant">
                    <span className="w-6 h-6 rounded-xl bg-primary text-on-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <span>{pickLocalized(step, language)}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right Sidebar: Documents & Official Links */}
          <aside className="lg:col-span-4 flex flex-col gap-5">
            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
              <h2 className="font-display text-base font-semibold text-on-surface flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                <span>{t.schemes.requiredDocuments}</span>
              </h2>
              <ul className="flex flex-col gap-2">
                {selectedScheme.requiredDocuments.map((docItem, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-xl bg-surface-container-low text-sm text-on-surface"
                  >
                    {pickLocalized(docItem, language)}
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
              <h2 className="font-display text-base font-semibold text-on-surface">
                {t.schemes.officialLinks}
              </h2>
              <a
                href={selectedScheme.officialApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-tertiary text-on-tertiary hover:bg-tertiary-container text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t.schemes.applyOfficial}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={selectedScheme.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t.schemes.viewSource}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-xs text-on-surface-variant pt-1 leading-relaxed">
                {t.schemes.disclaimer}
              </p>
            </section>
          </aside>
        </div>

        {showChecklistModal && (
          <SchemeChecklistModal
            scheme={selectedScheme}
            onClose={() => setShowChecklistModal(false)}
          />
        )}
      </div>
    );
  }

  // Catalog Listing View
  return (
    <div className="flex flex-col gap-6 pb-8">
      <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/25 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
            {t.schemes.pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant">{t.schemes.pageSubtitle}</p>
        </div>

        {/* Search + Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-3.5 pointer-events-none" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => {
                setQueryText(e.target.value);
                setGlobalSearchQuery(e.target.value);
              }}
              placeholder={t.schemes.searchPlaceholder}
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by state"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="ALL">{t.schemes.allStates}</option>
              {APP_CONFIG.indianStates.map((st) => (
                <option key={st.code} value={st.code}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by government level"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="all">{t.schemes.allLevels}</option>
              <option value="central">{t.schemes.central}</option>
              <option value="state">{t.schemes.state}</option>
              <option value="joint">{t.schemes.joint}</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by beneficiary"
              value={beneficiaryFilter}
              onChange={(e) => setBeneficiaryFilter(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              {BENEFICIARY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.value === 'all' ? t.schemes.allBeneficiaries : opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Filter className="w-4 h-4 text-on-surface-variant mr-1" />
          <button
            type="button"
            onClick={() => setCategory('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              category === 'ALL'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            {t.schemes.allCategories}
          </button>
          {SCHEME_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="text-sm font-medium text-on-surface-variant tabular-nums">
          <strong>{schemes.length}</strong> {t.schemes.showingCount}
        </span>
        {(queryText || category !== 'ALL' || stateFilter !== 'ALL' || levelFilter !== 'all' || beneficiaryFilter !== 'all') && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.schemes.clearFilters}</span>
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-error-container/60 text-on-error-container text-sm">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="h-52 rounded-2xl bg-surface-container-low animate-pulse" />
          ))}
        </div>
      ) : schemes.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-3xl p-10 text-center border border-outline-variant/25 flex flex-col items-center gap-4">
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md">{t.schemes.noResults}</p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
          >
            {t.schemes.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {schemes.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              onSelect={(schemeId) => setSelectedSchemeId(schemeId)}
              isCompared={compareIds.includes(scheme.id)}
              onToggleCompare={handleToggleCompare}
            />
          ))}
        </div>
      )}

      {/* Floating Side-by-Side Comparison Tray */}
      {comparedSchemes.length > 0 && (
        <div className="fixed bottom-16 md:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-3xl bg-surface-container-lowest/95 backdrop-blur-lg border border-primary/40 shadow-2xl rounded-2xl p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
              <Scale className="w-4 h-4" />
              <span className="tabular-nums">
                {comparedSchemes.length}/3
              </span>
            </span>
            {comparedSchemes.map((s) => (
              <span
                key={s.id}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-container-low text-xs font-medium text-on-surface max-w-[175px]"
              >
                <span className="truncate">{pickLocalized(s.name, language)}</span>
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => handleToggleCompare(s.id)}
                  className="text-on-surface-variant hover:text-error cursor-pointer shrink-0"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0 justify-end">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="px-3 py-1.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface-variant cursor-pointer"
            >
              {t.enhancements.clearSelection}
            </button>
            <button
              type="button"
              disabled={comparedSchemes.length < 2}
              onClick={() => setShowCompareModal(true)}
              className="px-4 py-1.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container disabled:opacity-50 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>
                {t.enhancements.compareNow} ({comparedSchemes.length})
              </span>
            </button>
          </div>
        </div>
      )}

      {showCompareModal && (
        <SchemeComparisonModal
          schemes={comparedSchemes}
          onRemoveScheme={(id) => {
            const next = compareIds.filter((x) => x !== id);
            setCompareIds(next);
            if (next.length === 0) setShowCompareModal(false);
          }}
          onOpenScheme={(id) => setSelectedSchemeId(id)}
          onClose={() => setShowCompareModal(false)}
        />
      )}
    </div>
  );
};
