/**
 * File: src/components/Footer.tsx
 * Responsibility: Statutory civic footer referencing official Indian government portals
 * and a clear Privacy & Disclaimer dialog.
 * Feature: Layout Chrome.
 * Dependencies: lucide-react, src/context/AppContext.tsx.
 */

import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const Footer: React.FC = () => {
  const { t } = useApp();
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  return (
    <>
      <footer className="w-full bg-surface-container-low border-t border-outline-variant/25 py-5 pb-20 md:pb-6 mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
            <span>{t.footer.trustLine}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-on-surface-variant">
            <a
              href="https://www.india.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {t.footer.nationalPortal}
            </a>
            <a
              href="https://www.digitalindia.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {t.footer.digitalIndia}
            </a>
            <button
              type="button"
              onClick={() => setShowDisclaimer(true)}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              {t.footer.privacyLink}
            </button>
          </div>
        </div>
      </footer>

      {showDisclaimer && (
        <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-3xl max-w-lg w-full p-6 shadow-xl border border-outline-variant/30 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-on-surface">{t.footer.privacyLink}</h2>
              <button
                type="button"
                onClick={() => setShowDisclaimer(false)}
                className="p-1.5 rounded-lg hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-on-surface-variant flex flex-col gap-3">
              <p>
                <strong>Informational Guidance Only:</strong> BhashaSetu is an AI-assisted citizen navigation tool grounded in official Indian Central and State government portal documentation. It is not an official government approval authority.
              </p>
              <p>
                <strong>Privacy Protection:</strong> Never enter or upload Aadhaar numbers, OTPs, bank account PINs, or passwords. Uploaded documents are strictly isolated to your authenticated user account and are not verified for legal authenticity.
              </p>
              <p>
                <strong>Official Verification:</strong> Always confirm current deadlines, benefit amounts, and application status directly on the linked official <code>.gov.in</code> or <code>.nic.in</code> website.
              </p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowDisclaimer(false)}
                className="px-5 py-2 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
