/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AccountsSection } from './components/AccountsSection';
import { AmbientCanvas } from './components/AmbientCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { SocialMediaSection } from './components/SocialMediaSection';
import {
  DEFAULT_AVATAR_URL,
  ProfileState,
  PublicAccountItem,
  loadProfileState,
  saveProfileState,
} from './utils/profileData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });
  const [introReady, setIntroReady] = useState(false);
  const [profile, setProfile] = useState<ProfileState>(() => loadProfileState());
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('ey-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  useEffect(() => {
    saveProfileState(profile);
  }, [profile]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroReady(true);
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleAvatarChange = (dataUrl: string) => {
    setProfile((prev) => ({ ...prev, avatarUrl: dataUrl }));
  };

  const handleAvatarReset = () => {
    setProfile((prev) => ({ ...prev, avatarUrl: DEFAULT_AVATAR_URL }));
  };

  const handleSaveBio = (newBio: string) => {
    setProfile((prev) => ({ ...prev, bio: newBio }));
  };

  const handleSaveDetail = (id: string, newValue: string) => {
    setProfile((prev) => ({
      ...prev,
      personalDetails: prev.personalDetails.map((d) =>
        d.id === id ? { ...d, value: newValue } : d
      ),
    }));
  };

  const handleUpdateGoogleLink = (label: string, url: string) => {
    setProfile((prev) => ({
      ...prev,
      googleAccountLabel: label,
      googleAccountUrl: url,
    }));
  };

  const handleAddAccount = (account: Omit<PublicAccountItem, 'id'>) => {
    const newItem: PublicAccountItem = {
      ...account,
      id: `acc-${Date.now()}`,
    };
    setProfile((prev) => ({
      ...prev,
      accounts: [newItem, ...prev.accounts],
    }));
  };

  const handleUpdateAccount = (updated: PublicAccountItem) => {
    setProfile((prev) => ({
      ...prev,
      accounts: prev.accounts.map((item) => (item.id === updated.id ? updated : item)),
    }));
  };

  const handleDeleteAccount = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      accounts: prev.accounts.filter((item) => item.id !== id),
    }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#050507] dark:text-slate-100 transition-colors duration-300">
        <Preloader onComplete={handleIntroComplete} />
        <CustomCursor />
        <AmbientCanvas isDark={isDark} />

        {/* Subtle mouse-reactive ambient radial light */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-0 hidden md:block h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-violet-500/10 via-sky-400/10 to-transparent blur-3xl transition-opacity duration-300 dark:from-violet-600/15 dark:via-sky-500/12"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

          <main className="flex-1">
            <HeroSection
              displayName={profile.displayName}
              subtitle={profile.subtitle}
              avatarUrl={profile.avatarUrl}
              onAvatarChange={handleAvatarChange}
              onAvatarReset={handleAvatarReset}
              introReady={introReady}
            />

            <div className="mx-auto max-w-6xl px-6">
              <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
            </div>

            <AboutSection
              shortName={profile.shortName}
              bio={profile.bio}
              personalDetails={profile.personalDetails}
              onSaveBio={handleSaveBio}
              onSaveDetail={handleSaveDetail}
            />

            <div className="mx-auto max-w-6xl px-6">
              <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
            </div>

            <SocialMediaSection
              profileState={profile}
              onUpdateGoogleLink={handleUpdateGoogleLink}
            />

            <div className="mx-auto max-w-6xl px-6">
              <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
            </div>

            <AccountsSection
              accounts={profile.accounts}
              onAddAccount={handleAddAccount}
              onUpdateAccount={handleUpdateAccount}
              onDeleteAccount={handleDeleteAccount}
            />
          </main>

          <Footer googleAccountUrl={profile.googleAccountUrl} />
        </div>
      </div>
    </MotionConfig>
  );
}
