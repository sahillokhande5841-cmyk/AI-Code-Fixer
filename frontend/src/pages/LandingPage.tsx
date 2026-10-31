import React from 'react';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingHero } from '../components/landing/LandingHero';
import { LandingFeatures } from '../components/landing/LandingFeatures';
import { LandingSupportedLanguages } from '../components/landing/LandingSupportedLanguages';
import { LandingHowItWorks } from '../components/landing/LandingHowItWorks';
import { LandingCTA } from '../components/landing/LandingCTA';
import { LandingFooter } from '../components/landing/LandingFooter';
import { ToastContainer } from '../components/common/Toast';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 selection:bg-brand-500/30 selection:text-brand-300">
      <ToastContainer />
      <LandingNavbar />
      <main>
        <LandingHero />
        <LandingFeatures />
        <LandingSupportedLanguages />
        <LandingHowItWorks />
        <LandingCTA />
      </main>
      <LandingFooter />
    </div>
  );
};
