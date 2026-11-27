/**
 * File: src/App.tsx
 * Responsibility: Root BhashaSetu application shell composing ErrorBoundary, AppProvider,
 * responsive Civic Ivory Header, active screen switcher, Footer, and AuthOnboardingModal.
 * Feature: Application Root Shell.
 * Dependencies: src/context/AppContext.tsx, src/components/*, src/screens/*.
 */

import React from 'react';
import { AuthOnboardingModal } from './components/AuthOnboardingModal.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { OfflineIndicator } from './components/PWAInstallButton.tsx';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { AskBhashaSetuScreen } from './screens/AskBhashaSetuScreen.tsx';
import { DocumentAnalyserScreen } from './screens/DocumentAnalyserScreen.tsx';
import { EligibilityCheckerScreen } from './screens/EligibilityCheckerScreen.tsx';
import { ExploreSchemesScreen } from './screens/ExploreSchemesScreen.tsx';
import { HomeScreen } from './screens/HomeScreen.tsx';
import { ProfileScreen } from './screens/ProfileScreen.tsx';

const BhashaSetuShell: React.FC = () => {
  const { activeSection } = useApp();

  const renderScreen = () => {
    switch (activeSection) {
      case 'home':
        return <HomeScreen />;
      case 'explore-schemes':
        return <ExploreSchemesScreen />;
      case 'ask-bhashasetu':
        return <AskBhashaSetuScreen />;
      case 'document-analyser':
        return <DocumentAnalyserScreen mode="analyser" />;
      case 'my-documents':
        return <DocumentAnalyserScreen mode="library" />;
      case 'eligibility-checker':
        return <EligibilityCheckerScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface text-on-surface">
      <Header />
      <main className="w-full pt-24 sm:pt-26 flex-1 max-w-7xl mx-auto px-4 sm:px-6">
        {renderScreen()}
      </main>
      <Footer />
      <AuthOnboardingModal />
      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BhashaSetuShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
