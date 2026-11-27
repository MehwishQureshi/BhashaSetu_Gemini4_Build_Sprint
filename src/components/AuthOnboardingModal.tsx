/**
 * File: src/components/AuthOnboardingModal.tsx
 * Responsibility: Welcome/onboarding and Firebase Authentication modal supporting
 * language selection (English, Hindi, Kannada), Google Sign-In, Email/Password login & signup,
 * and Continue as Guest access.
 * Feature: Welcome/Onboarding & Authentication.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/config/appConfig.ts.
 */

import React, { useState } from 'react';
import { AlertCircle, Globe, Lock, Mail, ShieldCheck, UserCheck, X } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig.ts';
import { useApp } from '../context/AppContext.tsx';

export const AuthOnboardingModal: React.FC = () => {
  const {
    showAuthModal,
    setShowAuthModal,
    language,
    setLanguage,
    t,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    continueAsGuest,
    authError,
    clearAuthError,
  } = useApp();

  const [mode, setMode] = useState<'options' | 'signin' | 'signup'>('options');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!showAuthModal) return null;

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) return;
    setSubmitting(true);
    try {
      if (mode === 'signup') {
        await signUpWithEmail(name, email, password);
      } else {
        await signInWithEmail(email, password);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } finally {
      setSubmitting(false);
    }
  };

  const handleGuest = async () => {
    setSubmitting(true);
    try {
      await continueAsGuest();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
      className="fixed inset-0 z-50 bg-on-surface/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="relative bg-surface-container-lowest rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-outline-variant/30 my-auto">
        <button
          type="button"
          aria-label="Close welcome dialog"
          onClick={() => void handleGuest()}
          className="absolute top-4 right-4 p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="flex flex-col gap-2 mb-6">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            <span>{t.brand.name} • {t.brand.badge}</span>
          </div>
          <h2 id="onboarding-title" className="font-display text-2xl font-bold text-on-surface">
            {t.onboarding.welcomeTitle}
          </h2>
          <p className="text-sm text-on-surface-variant">{t.onboarding.welcomeSubtitle}</p>
        </div>

        {/* Language Picker */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-on-surface-variant mb-2">
            {t.onboarding.chooseLanguage}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-surface-container-low rounded-2xl">
            {APP_CONFIG.supportedLanguages.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`py-2 px-2.5 rounded-xl text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  <span className="text-sm font-semibold leading-tight">{opt.nativeLabel}</span>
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

        {authError && (
          <div className="mb-4 p-3 rounded-xl bg-error-container/70 text-on-error-container text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-error" />
            <span>{authError}</span>
          </div>
        )}

        {mode === 'options' ? (
          <div className="flex flex-col gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleGoogle()}
              className="w-full h-12 px-4 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-semibold text-sm flex items-center justify-center gap-2.5 shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>{t.onboarding.continueGoogle}</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                clearAuthError();
                setMode('signin');
              }}
              className="w-full h-12 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-primary" />
              <span>{t.onboarding.emailSignIn} / {t.onboarding.emailSignUp}</span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-outline-variant/40" />
              <span className="mx-3 text-xs text-on-surface-variant">or</span>
              <div className="flex-grow border-t border-outline-variant/40" />
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleGuest()}
              className="w-full h-11 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-semibold text-sm transition-colors cursor-pointer"
            >
              {t.onboarding.continueGuest}
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void handleEmailSubmit(e)} className="flex flex-col gap-3.5">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  {t.onboarding.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-surface-container-lowest"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">
                {t.onboarding.emailLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-surface-container-lowest"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">
                {t.onboarding.passwordLabel}
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-surface-container-lowest"
                />
                <Lock className="w-4 h-4 text-on-surface-variant absolute right-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-semibold text-sm transition-colors disabled:opacity-60 cursor-pointer"
            >
              {mode === 'signup' ? t.onboarding.submitSignUp : t.onboarding.submitSignIn}
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => {
                  clearAuthError();
                  setMode(mode === 'signup' ? 'signin' : 'signup');
                }}
                className="text-primary font-semibold hover:underline cursor-pointer"
              >
                {mode === 'signup' ? t.onboarding.switchToSignIn : t.onboarding.switchToSignUp}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAuthError();
                  setMode('options');
                }}
                className="text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                Back
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 pt-4 border-t border-outline-variant/25 flex items-start gap-2.5 text-xs text-on-surface-variant">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="font-medium text-on-surface">{t.onboarding.privacyNote}</span>
            <span>{t.onboarding.guestModeActiveNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
