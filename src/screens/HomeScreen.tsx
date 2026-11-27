/**
 * File: src/screens/HomeScreen.tsx
 * Responsibility: BhashaSetu Home dashboard featuring multilingual search, civic welcome hero,
 * 4 quick-action service tiles, popular verified schemes, and state-tailored recommendations.
 * Feature: Home Screen.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/services/apiClient.ts, src/components/SchemeCard.tsx.
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Landmark,
  MessageSquareText,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { SchemeCard } from '../components/SchemeCard.tsx';
import { useApp } from '../context/AppContext.tsx';
import { VERIFIED_SCHEMES } from '../data/verifiedSchemes.ts';
import { apiClient } from '../services/apiClient.ts';
import type { GovernmentScheme, Language } from '../types/index.ts';

const CTA_BANNER_COPY: Record<Language, { title: string; subtitle: string }> = {
  en: {
    title: 'Not sure which government scheme fits your family?',
    subtitle:
      'Ask BhashaSetu naturally in 7 major Indian languages (including Hinglish/regional mix), or run our 5-question deterministic check.',
  },
  hi: {
    title: 'क्या आपको समझ नहीं आ रहा कि कौन सी योजना आपके लिए सही है?',
    subtitle:
      'भाषासेतु से 7 प्रमुख भारतीय भाषाओं में पूछें, या हमारी 5-प्रश्न पात्रता जांच चलाएं।',
  },
  kn: {
    title: 'ನಿಮಗೆ ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆ ಸೂಕ್ತ ಎಂದು ತಿಳಿಯಬೇಕೇ?',
    subtitle:
      '7 ಪ್ರಮುಖ ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಭಾಷಾಸೇತುವನ್ನು ಕೇಳಿ, ಅಥವಾ 5 ಪ್ರಶ್ನೆಗಳ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ.',
  },
  ta: {
    title: 'உங்கள் குடும்பத்திற்கு எந்த அரசுத் திட்டம் பொருந்தும் எனத் தெரியவில்லையா?',
    subtitle:
      '7 முக்கிய இந்திய மொழிகளில் BhashaSetu-விடம் இயல்பாகக் கேளுங்கள் அல்லது 5 கேள்விகள் கொண்ட தகுதிச் சோதனையை இயக்குங்கள்.',
  },
  te: {
    title: 'మీ కుటుంబానికి ఏ ప్రభుత్వ పథకం సరిపోతుందో తెలియదా?',
    subtitle:
      '7 ప్రధాన భారతీయ భాషలలో BhashaSetu ను సహజంగా అడగండి లేదా 5 ప్రశ్నల అర్హత పరీక్షను నిర్వహించండి.',
  },
  mr: {
    title: 'तुमच्या कुटुंबासाठी कोणती सरकारी योजना योग्य आहे हे समजत नाही का?',
    subtitle:
      '7 प्रमुख भारतीय भाषांमध्ये BhashaSetu ला विचारा किंवा आमची 5-प्रश्नांची पात्रता तपासणी करा.',
  },
  bn: {
    title: 'আপনার পরিবারের জন্য কোন সরকারি প্রকল্পটি উপযুক্ত বুঝতে পারছেন না?',
    subtitle:
      '৭টি প্রধান ভারতীয় ভাষায় BhashaSetu-কে জিজ্ঞাসা করুন, অথবা আমাদের ৫টি প্রশ্নের যোগ্যতা যাচাই চালান।',
  },
};

export const HomeScreen: React.FC = () => {
  const { language, t, navigateTo, userProfile } = useApp();
  const [searchInput, setSearchInput] = useState('');
  const [popularSchemes, setPopularSchemes] = useState<GovernmentScheme[]>(
    VERIFIED_SCHEMES.filter((s) => s.popular).slice(0, 6)
  );
  const [recommendedSchemes, setRecommendedSchemes] = useState<GovernmentScheme[]>([]);
  const [loading, setLoading] = useState(false);

  const preferredState = userProfile?.state || 'KA';

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      apiClient.fetchSchemes({ popular: true }),
      apiClient.fetchSchemes({ state: preferredState }),
    ])
      .then(([popRes, stateRes]) => {
        if (!active) return;
        setPopularSchemes(popRes.schemes.slice(0, 6));
        // Prioritize state-specific schemes first, then central
        const sorted = [...stateRes.schemes].sort((a, b) => {
          const aState = a.stateCode === preferredState ? 0 : 1;
          const bState = b.stateCode === preferredState ? 0 : 1;
          return aState - bState;
        });
        setRecommendedSchemes(sorted.slice(0, 3));
      })
      .catch(() => {
        if (!active) return;
        setRecommendedSchemes(
          VERIFIED_SCHEMES.filter((s) => s.stateCode === preferredState || s.stateCode === 'ALL').slice(0, 3)
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [preferredState]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('explore-schemes', { searchQuery: searchInput.trim() });
  };

  const quickActions = [
    {
      id: 'explore-schemes' as const,
      title: t.home.qaExploreTitle,
      desc: t.home.qaExploreDesc,
      icon: <Landmark className="w-5 h-5" />,
      accentClass: 'bg-primary-fixed text-on-primary-fixed',
    },
    {
      id: 'ask-bhashasetu' as const,
      title: t.home.qaAskTitle,
      desc: t.home.qaAskDesc,
      icon: <MessageSquareText className="w-5 h-5" />,
      accentClass: 'bg-primary text-on-primary',
    },
    {
      id: 'document-analyser' as const,
      title: t.home.qaDocTitle,
      desc: t.home.qaDocDesc,
      icon: <FileSearch className="w-5 h-5" />,
      accentClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    },
    {
      id: 'eligibility-checker' as const,
      title: t.home.qaEligTitle,
      desc: t.home.qaEligDesc,
      icon: <CheckCircle2 className="w-5 h-5" />,
      accentClass: 'bg-secondary-fixed text-on-secondary-fixed',
    },
  ];

  return (
    <div className="flex flex-col gap-8 pb-8">
      {/* Ambient Civic Ivory Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-surface-container-lowest p-6 sm:p-10 shadow-sm border border-outline-variant/25">
        <div className="absolute -top-28 -left-28 w-80 h-80 rounded-full bg-primary-fixed/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 -right-28 w-80 h-80 rounded-full bg-tertiary-fixed/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.home.heroEyebrow}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-on-surface tracking-tight text-balance">
            {t.home.heroTitle}
          </h1>

          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl">
            {t.home.heroSubtitle}
          </p>

          {/* Multilingual Search Bar */}
          <form onSubmit={handleSearchSubmit} className="mt-2 flex flex-col sm:flex-row gap-2.5 max-w-2xl">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-on-surface-variant absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm sm:text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-3 focus:ring-primary/15 transition-all"
              />
            </div>
            <button
              type="submit"
              className="h-12 px-6 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0 cursor-pointer"
            >
              <span>{t.home.searchButton}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-on-surface-variant flex items-center gap-1.5 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{t.home.verifiedCatalogNote}</span>
          </p>
        </div>
      </section>

      {/* 4 Quick Action Service Cards */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold text-on-surface">
          {t.home.quickActionsTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((qa) => (
            <button
              key={qa.id}
              type="button"
              onClick={() => navigateTo(qa.id)}
              className="text-left p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-primary/50 hover:shadow-md transition-all flex flex-col gap-3 cursor-pointer group"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${qa.accentClass}`}>
                {qa.icon}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-base font-semibold text-on-surface group-hover:text-primary transition-colors">
                  {qa.title}
                </span>
                <span className="text-sm text-on-surface-variant leading-relaxed">{qa.desc}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Recommended for User's State */}
      {recommendedSchemes.length > 0 && (
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-on-surface">
                {t.home.recommendedTitle}
              </h2>
              <p className="text-sm text-on-surface-variant">{t.home.recommendedSub}</p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('eligibility-checker')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline self-start sm:self-auto cursor-pointer"
            >
              <span>{t.home.qaEligTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                onSelect={(schemeId) => navigateTo('explore-schemes', { schemeId })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Popular Verified Schemes */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-on-surface">
              {t.home.popularSchemesTitle}
            </h2>
            <p className="text-sm text-on-surface-variant">{t.home.popularSchemesSub}</p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('explore-schemes')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline self-start sm:self-auto cursor-pointer"
          >
            <span>{t.home.viewAllSchemes}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loading && popularSchemes.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-52 rounded-2xl bg-surface-container-low animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                onSelect={(schemeId) => navigateTo('explore-schemes', { schemeId })}
              />
            ))}
          </div>
        )}
      </section>

      {/* Multilingual Quick Banner */}
      <section className="p-6 rounded-3xl bg-primary text-on-primary flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-col gap-1 max-w-2xl">
          <h3 className="font-display text-lg font-semibold">
            {(CTA_BANNER_COPY[language] || CTA_BANNER_COPY.en).title}
          </h3>
          <p className="text-sm text-on-primary/90">
            {(CTA_BANNER_COPY[language] || CTA_BANNER_COPY.en).subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo('ask-bhashasetu')}
            className="px-5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            {t.home.qaAskTitle}
          </button>
          <button
            type="button"
            onClick={() => navigateTo('eligibility-checker')}
            className="px-5 py-2.5 rounded-xl bg-on-primary/15 text-on-primary border border-on-primary/35 font-semibold text-sm hover:bg-on-primary/25 transition-colors cursor-pointer"
          >
            {t.home.qaEligTitle}
          </button>
        </div>
      </section>
    </div>
  );
};
