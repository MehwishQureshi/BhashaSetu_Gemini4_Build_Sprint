/**
 * File: src/components/PWAInstallButton.tsx
 * Responsibility: In-app PWA install prompt trigger (Chromium native prompt + iOS Safari
 * Add-to-Home-Screen guide) and non-intrusive Offline Mode connectivity indicator.
 * Feature: Offline-Friendly PWA.
 * Dependencies: lucide-react, src/hooks/usePWAInstall.ts, src/hooks/useOnlineStatus.ts, src/context/AppContext.tsx.
 */

import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { useOnlineStatus } from '../hooks/useOnlineStatus.ts';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { t } = useApp();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        title={t.enhancements.installApp}
        className={`inline-flex items-center gap-1.5 rounded-xl bg-primary-fixed/70 hover:bg-primary hover:text-on-primary text-on-primary-fixed font-semibold transition-colors cursor-pointer shrink-0 ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-4 py-2 text-xs sm:text-sm'
        }`}
      >
        <Download className="w-3.5 h-3.5" />
        <span>{t.enhancements.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center gap-1.5 rounded-xl border border-outline-variant/60 bg-surface-container-low hover:bg-surface-container text-on-surface font-semibold transition-colors cursor-pointer shrink-0 ${
            compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-primary" />
          <span>{t.enhancements.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 backdrop-blur-xs p-4"
          >
            <div className="w-full max-w-sm rounded-3xl bg-surface-container-lowest border border-outline-variant/30 p-6 shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-on-surface">
                  {t.enhancements.installIOSTitle}
                </h3>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1.5 rounded-xl text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="list-decimal pl-5 text-sm text-on-surface-variant space-y-2">
                <li>{t.enhancements.installIOSStep1}</li>
                <li>{t.enhancements.installIOSStep2}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-2 w-full py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container cursor-pointer"
              >
                {t.enhancements.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const { t } = useApp();
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-16 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-tertiary text-on-tertiary px-3.5 py-2 text-xs font-semibold shadow-lg no-print"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>{t.enhancements.offlineBanner}</span>
    </div>
  );
};
