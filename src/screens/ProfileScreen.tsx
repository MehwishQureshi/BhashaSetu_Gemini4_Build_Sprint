/**
 * File: src/screens/ProfileScreen.tsx
 * Responsibility: Citizen profile, account management (Google / Email / Guest upgrade),
 * language & home state preferences, accessibility controls, saved schemes, and
 * saved eligibility assessments synced with Cloud Firestore.
 * Feature: User Profile & Account Settings.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/config/appConfig.ts, src/data/verifiedSchemes.ts.
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  LogIn,
  LogOut,
  Moon,
  Save,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import { PWAInstallButton } from '../components/PWAInstallButton.tsx';
import { APP_CONFIG } from '../config/appConfig.ts';
import { useApp } from '../context/AppContext.tsx';
import { VERIFIED_SCHEMES } from '../data/verifiedSchemes.ts';
import { pickLocalized } from '../i18n/localize.ts';

export const ProfileScreen: React.FC = () => {
  const {
    firebaseUser,
    userProfile,
    language,
    setLanguage,
    largeText,
    setLargeText,
    highContrast,
    setHighContrast,
    themeMode,
    setThemeMode,
    t,
    updatePreferences,
    bookmarks,
    assessments,
    navigateTo,
    setShowAuthModal,
    signOutUser,
  } = useApp();

  const [displayName, setDisplayName] = useState(userProfile?.displayName || 'Citizen');
  const [homeState, setHomeState] = useState(userProfile?.state || 'KA');
  const [district, setDistrict] = useState(userProfile?.district || '');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName);
      setHomeState(userProfile.state || 'KA');
      setDistrict(userProfile.district || '');
    }
  }, [userProfile]);

  const isGuest = !firebaseUser || firebaseUser.isAnonymous;

  const handleSavePrefs = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(false);
    try {
      await updatePreferences({
        displayName: displayName.trim() || 'Citizen',
        state: homeState,
        district: district.trim(),
        preferredLanguage: language,
      });
      setSavedNotice(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header */}
      <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0">
            <User className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-on-surface">{t.profile.pageTitle}</h1>
            <p className="text-sm text-on-surface-variant">{t.profile.pageSubtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <PWAInstallButton />
          {isGuest ? (
            <button
              type="button"
              onClick={() => setShowAuthModal(true)}
              className="px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.nav.signIn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-error-container hover:text-on-error-container text-sm font-semibold text-on-surface inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.profile.signOut}</span>
            </button>
          )}
        </div>
      </section>

      {isGuest && (
        <div className="p-4 rounded-2xl bg-primary-fixed/30 border border-primary/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-sm text-on-primary-fixed">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span>{t.profile.upgradeGuestPrompt}</span>
          </div>
          <button
            type="button"
            onClick={() => setShowAuthModal(true)}
            className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors shrink-0 cursor-pointer"
          >
            {t.nav.signIn}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Preferences Form */}
        <form
          onSubmit={(e) => void handleSavePrefs(e)}
          className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-5"
        >
          <h2 className="font-display text-lg font-semibold text-on-surface">
            {t.profile.preferencesSection}
          </h2>

          {firebaseUser?.email && (
            <div className="p-3 rounded-xl bg-surface-container-low text-xs text-on-surface-variant">
              Signed in as <strong className="text-on-surface">{firebaseUser.email}</strong>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-on-surface">{t.profile.displayName}</label>
            <input
              type="text"
              maxLength={120}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="h-11 px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-on-surface">{t.profile.preferredLang}</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-surface-container-low rounded-xl">
              {APP_CONFIG.supportedLanguages.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={`py-2 px-2 rounded-lg text-center transition-colors cursor-pointer flex flex-col items-center justify-center ${
                      active
                        ? 'bg-primary text-on-primary shadow-xs'
                        : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                    }`}
                  >
                    <span className="text-xs font-semibold leading-tight">{opt.nativeLabel}</span>
                    <span
                      className={`text-[10px] leading-tight mt-0.5 ${
                        active ? 'text-on-primary/80' : 'text-on-surface-variant/80'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-on-surface">{t.profile.homeState}</label>
              <select
                value={homeState}
                onChange={(e) => setHomeState(e.target.value)}
                className="h-11 px-3 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer"
              >
                {APP_CONFIG.indianStates.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-on-surface">{t.profile.district}</label>
              <input
                type="text"
                maxLength={80}
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Bengaluru Urban"
                className="h-11 px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary"
              />
            </div>
          </div>

          {/* Accessibility Toggles */}
          <div className="flex flex-col gap-2.5 pt-2 border-t border-outline-variant/20">
            <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer">
              <span className="text-sm font-medium text-on-surface">{t.accessibility.largeText}</span>
              <input
                type="checkbox"
                checked={largeText}
                onChange={(e) => setLargeText(e.target.checked)}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer">
              <span className="text-sm font-medium text-on-surface">{t.accessibility.contrastMode}</span>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer">
              <span className="text-sm font-medium text-on-surface inline-flex items-center gap-2">
                {themeMode === 'dark' ? (
                  <Moon className="w-4 h-4 text-primary" />
                ) : (
                  <Sun className="w-4 h-4 text-primary" />
                )}
                <span>{t.accessibility.darkMode}</span>
              </span>
              <input
                type="checkbox"
                checked={themeMode === 'dark'}
                onChange={(e) => setThemeMode(e.target.checked ? 'dark' : 'light')}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="h-11 px-5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{t.profile.savePreferences}</span>
          </button>

          {savedNotice && (
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.profile.savedSuccess}</span>
            </div>
          )}
        </form>

        {/* Right: Saved Schemes & Saved Eligibility Assessments */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Bookmarked Schemes */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-on-surface flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-primary" />
                <span>
                  {t.profile.savedSchemesSection} ({bookmarks.length})
                </span>
              </h2>
              <button
                type="button"
                onClick={() => navigateTo('explore-schemes')}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                {t.home.viewAllSchemes}
              </button>
            </div>

            {bookmarks.length === 0 ? (
              <p className="text-sm text-on-surface-variant py-3">{t.profile.noBookmarks}</p>
            ) : (
              <div className="flex flex-col gap-2.5">
                {bookmarks.map((bm) => {
                  const fullScheme = VERIFIED_SCHEMES.find((s) => s.id === bm.schemeId);
                  return (
                    <div
                      key={bm.schemeId}
                      className="p-4 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-semibold text-primary">{bm.category}</span>
                        <span className="text-sm font-semibold text-on-surface">
                          {fullScheme ? pickLocalized(fullScheme.name, language) : bm.schemeName}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateTo('explore-schemes', { schemeId: bm.schemeId })}
                        className="px-3 py-1.5 rounded-xl bg-surface-container-lowest hover:bg-primary hover:text-on-primary text-xs font-semibold text-primary inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                      >
                        <span>{t.schemes.viewDetails}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Past Eligibility Assessments */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-on-surface flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-primary" />
                <span>
                  {t.profile.assessmentsSection} ({assessments.length})
                </span>
              </h2>
              <button
                type="button"
                onClick={() => navigateTo('eligibility-checker')}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                {t.nav.eligibilityChecker}
              </button>
            </div>

            {assessments.length === 0 ? (
              <p className="text-sm text-on-surface-variant py-3">{t.profile.noAssessments}</p>
            ) : (
              <div className="flex flex-col gap-3">
                {assessments.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-surface-container-low flex flex-col gap-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant">
                      <span className="font-semibold text-on-surface">
                        {item.state} · {item.occupation} · {item.ageBracket}
                      </span>
                      <span className="tabular-nums">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs font-semibold tabular-nums">
                      <span className="text-primary">
                        {item.potentiallyEligibleIds.length} Potentially Eligible
                      </span>
                      <span className="text-tertiary">
                        {item.moreInfoIds.length} More Info Needed
                      </span>
                      <span className="text-on-surface-variant">
                        {item.likelyIneligibleIds.length} Likely Ineligible
                      </span>
                    </div>
                    {item.aiExplanation && (
                      <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3">
                        {item.aiExplanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
