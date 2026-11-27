/**
 * File: src/components/Header.tsx
 * Responsibility: Responsive top navigation header and mobile navigation bar adhering to
 * the Civic Ivory Stitch design system, featuring BhashaSetu identity, primary navigation,
 * English/Hindi/Kannada language switcher, A/A+/Contrast accessibility toolbar, and account control.
 * Feature: Global Navigation & Multilingual Accessibility Chrome.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/config/appConfig.ts.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Contrast,
  FileSearch,
  FolderOpen,
  Globe,
  Home,
  Landmark,
  Menu,
  MessageSquareText,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig.ts';
import { useApp } from '../context/AppContext.tsx';
import type { NavSection } from '../types/index.ts';
import { PWAInstallButton } from './PWAInstallButton.tsx';

export const Header: React.FC = () => {
  const {
    activeSection,
    navigateTo,
    language,
    setLanguage,
    t,
    largeText,
    setLargeText,
    highContrast,
    setHighContrast,
    themeMode,
    toggleThemeMode,
    firebaseUser,
    userProfile,
    setShowAuthModal,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const currentLangOption =
    APP_CONFIG.supportedLanguages.find((opt) => opt.code === language) ||
    APP_CONFIG.supportedLanguages[0];

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  const navItems: { id: NavSection; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.nav.home, icon: <Home className="w-4 h-4" /> },
    { id: 'explore-schemes', label: t.nav.exploreSchemes, icon: <Landmark className="w-4 h-4" /> },
    { id: 'ask-bhashasetu', label: t.nav.askBhashaSetu, icon: <MessageSquareText className="w-4 h-4" /> },
    { id: 'document-analyser', label: t.nav.documentAnalyser, icon: <FileSearch className="w-4 h-4" /> },
    { id: 'eligibility-checker', label: t.nav.eligibilityChecker, icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'my-documents', label: t.nav.myDocuments, icon: <FolderOpen className="w-4 h-4" /> },
  ];

  const handleNavClick = (section: NavSection) => {
    navigateTo(section);
    setMobileMenuOpen(false);
  };

  const displayName = userProfile?.displayName || firebaseUser?.displayName || t.nav.citizenPortal;
  const isSignedInAccount = Boolean(firebaseUser && !firebaseUser.isAnonymous);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-surface/92 backdrop-blur-xl shadow-[0_1px_8px_rgba(17,28,45,0.05)] border-b border-outline-variant/25 no-print">
        <div className="h-18 sm:h-20 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-xl"
          >
            <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 18h16M5 18V9l7-5 7 5v9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 18v-5h6v5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-base sm:text-lg text-primary leading-tight whitespace-nowrap">
                  {t.brand.name}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap">
                  {t.brand.badge}
                </span>
              </div>
              <span className="hidden md:inline-block text-[11px] font-medium text-on-surface-variant leading-tight">
                {t.brand.tagline}
              </span>
            </div>
          </button>

          {/* Desktop Primary Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1 p-1 bg-surface-container-low rounded-xl"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Accessibility + Profile */}
          <div className="flex items-center gap-2 shrink-0">
            {/* 7-Language Dropdown Switcher */}
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={langMenuOpen}
                aria-label={`Select language (${currentLangOption.label})`}
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-full bg-surface-container-lowest hover:bg-surface-container-low shadow-[0_1px_3px_rgba(15,23,42,0.06)] border border-outline-variant/35 text-xs font-semibold text-on-surface transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="whitespace-nowrap">{currentLangOption.nativeLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-on-surface-variant transition-transform ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="menu"
                  aria-label="Supported Indian languages"
                  className="absolute right-0 mt-2 w-52 rounded-2xl bg-surface-container-lowest border border-outline-variant/35 shadow-xl p-1.5 z-50"
                >
                  {APP_CONFIG.supportedLanguages.map((langOpt) => {
                    const active = language === langOpt.code;
                    return (
                      <button
                        key={langOpt.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => {
                          setLanguage(langOpt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary'
                            : 'text-on-surface hover:bg-surface-container-low'
                        }`}
                      >
                        <span className="flex flex-col leading-tight">
                          <span className="text-sm font-semibold">{langOpt.nativeLabel}</span>
                          <span
                            className={`text-[11px] ${
                              active ? 'text-on-primary/85' : 'text-on-surface-variant'
                            }`}
                          >
                            {langOpt.label}
                          </span>
                        </span>
                        {active && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Accessibility & Theme Toolbar (A / A+ / Contrast / Dark Mode) */}
            <div className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-lg bg-surface-container-low">
              <button
                type="button"
                onClick={() => setLargeText(false)}
                title={t.accessibility.standardText}
                className={`px-1.5 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  !largeText
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setLargeText(true)}
                title={t.accessibility.largeText}
                className={`px-1.5 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  largeText
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                A+
              </button>
              <div className="w-px h-3.5 bg-outline-variant/60 mx-0.5" />
              <button
                type="button"
                onClick={() => setHighContrast(!highContrast)}
                title={t.accessibility.contrastMode}
                aria-pressed={highContrast}
                className={`p-1 rounded transition-colors cursor-pointer ${
                  highContrast
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <Contrast className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleThemeMode}
                title={themeMode === 'dark' ? t.accessibility.lightMode : t.accessibility.darkMode}
                aria-label={themeMode === 'dark' ? t.accessibility.lightMode : t.accessibility.darkMode}
                aria-pressed={themeMode === 'dark'}
                className={`p-1 rounded transition-colors cursor-pointer ${
                  themeMode === 'dark'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {themeMode === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="hidden md:flex">
              <PWAInstallButton compact />
            </div>

            {/* Citizen Profile / Account Trigger */}
            <button
              type="button"
              onClick={() => {
                if (!firebaseUser) {
                  setShowAuthModal(true);
                } else {
                  handleNavClick('profile');
                }
              }}
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden sm:flex flex-col text-left max-w-[110px]">
                <span className="text-xs font-semibold text-on-surface leading-tight truncate">
                  {displayName}
                </span>
                <span className="text-[11px] font-medium text-primary leading-tight whitespace-nowrap">
                  {isSignedInAccount ? t.nav.signedInBadge : t.nav.guestBadge}
                </span>
              </div>
            </button>

            {/* Tablet/Mobile Hamburger */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden p-2 rounded-xl bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant/30 shadow-lg px-4 py-4">
            <div className="max-w-7xl mx-auto flex flex-col gap-1.5">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary-container text-on-primary-container'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activeSection === 'profile'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <User className="w-4 h-4" />
                <span>{t.nav.profile}</span>
              </button>

              {/* Mobile Accessibility & Theme Controls */}
              <div className="mt-2 pt-3 border-t border-outline-variant/25 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLargeText(!largeText)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      largeText
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface'
                    }`}
                  >
                    {largeText ? 'A+ On' : 'A+ Text'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHighContrast(!highContrast)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      highContrast
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface'
                    }`}
                  >
                    {t.accessibility.contrastMode}
                  </button>
                  <button
                    type="button"
                    onClick={toggleThemeMode}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      themeMode === 'dark'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface'
                    }`}
                  >
                    {themeMode === 'dark' ? (
                      <>
                        <Sun className="w-3.5 h-3.5" />
                        <span>{t.accessibility.lightMode}</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3.5 h-3.5" />
                        <span>{t.accessibility.darkMode}</span>
                      </>
                    )}
                  </button>
                  <PWAInstallButton compact />
                </div>
                {!firebaseUser && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowAuthModal(true);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer"
                  >
                    {t.nav.signIn}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar (5 core sections) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-lg border-t border-outline-variant/30 px-2 py-1.5 no-print"
      >
        <div className="grid grid-cols-5 gap-1">
          {[
            { id: 'home' as NavSection, label: t.nav.home, icon: <Home className="w-4 h-4" /> },
            { id: 'explore-schemes' as NavSection, label: t.nav.exploreSchemes, icon: <Landmark className="w-4 h-4" /> },
            { id: 'ask-bhashasetu' as NavSection, label: t.nav.askBhashaSetu, icon: <MessageSquareText className="w-4 h-4" /> },
            { id: 'my-documents' as NavSection, label: t.nav.myDocuments, icon: <FolderOpen className="w-4 h-4" /> },
            { id: 'profile' as NavSection, label: t.nav.profile, icon: <User className="w-4 h-4" /> },
          ].map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl text-[10px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-primary bg-surface-container-low' : 'text-on-surface-variant'
                }`}
              >
                {item.icon}
                <span className="truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
