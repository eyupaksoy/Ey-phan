import { ArrowDown, Camera, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { DEFAULT_AVATAR_URL, formatTurkishDateTime } from '../utils/profileData';

interface HeroSectionProps {
  displayName: string;
  subtitle: string;
  avatarUrl: string;
  onAvatarChange: (dataUrl: string) => void;
  onAvatarReset: () => void;
  introReady: boolean;
}

export function HeroSection({
  displayName,
  subtitle,
  avatarUrl,
  onAvatarChange,
  onAvatarReset,
  introReady,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    setImgError(false);
  }, [avatarUrl]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const { dateStr, timeStr, dayStr } = formatTurkishDateTime(now);
  const isCustomAvatar = avatarUrl !== DEFAULT_AVATAR_URL;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAvatarChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <section
      id="ana-sayfa"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-6 py-20"
    >
      {/* Ambient gradient glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-violet-600/20 via-sky-500/15 to-white/10 blur-[110px] dark:from-violet-600/25 dark:via-sky-500/20 dark:to-white/10"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Interactive Profile Avatar Slot */}
        <div className="group relative mb-8">
          <div
            aria-hidden="true"
            className="absolute -inset-1 rounded-full bg-gradient-to-tr from-violet-500 via-sky-400 to-white/70 opacity-60 blur-sm transition-opacity duration-300 group-hover:opacity-95"
          />
          <div className="relative h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-full border border-slate-200/80 dark:border-white/20 bg-slate-200 dark:bg-[#0e0e16] shadow-2xl">
            {!imgError ? (
              <img
                src={avatarUrl}
                alt="Eyüphan Aksoy profil fotoğrafı"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                  isCustomAvatar ? 'object-center' : 'object-[50%_68%] scale-110'
                }`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-950 via-slate-900 to-sky-950 text-2xl font-display font-semibold text-white">
                EY
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Profil fotoğrafı seç"
          />

          <div className="mt-5 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300/80 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 backdrop-blur-md transition-all duration-150 hover:border-violet-400 dark:hover:border-sky-400/60 hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fotoğraf Ekle</span>
            </button>

            {isCustomAvatar && (
              <button
                type="button"
                onClick={onAvatarReset}
                aria-label="Varsayılan fotoğrafa dön"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300/80 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 backdrop-blur-md transition-colors hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sıfırla</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Display Headline */}
        <h1 className="font-display text-balance text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl bg-gradient-to-r from-slate-950 via-violet-700 to-sky-600 dark:from-white dark:via-sky-200 dark:to-violet-300 bg-clip-text text-transparent animate-gradient-pan">
          {displayName}
        </h1>

        {/* Subtitle */}
        <p className="mt-4 font-display text-base font-medium tracking-[0.18em] text-slate-600 dark:text-slate-300 sm:text-lg">
          {subtitle}
        </p>

        {/* Live Date & Time Metadata Line (Clean Unboxed Typography) */}
        <div
          aria-label="Canlı tarih ve saat"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400"
        >
          <span>{dateStr}</span>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            ·
          </span>
          <span className="capitalize">{dayStr}</span>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            ·
          </span>
          <time
            dateTime={now.toISOString()}
            className="font-mono tabular-nums text-slate-800 dark:text-sky-300 font-medium"
          >
            {timeStr}
          </time>
        </div>

        {/* Primary CTA & Scroll Down Animation */}
        <div className="mt-12 flex flex-col items-center gap-5">
          <a
            href="#hakkimda"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-slate-900 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-violet-500/10 dark:shadow-sky-500/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-700 dark:hover:bg-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap"
          >
            <span>Kimliğimi Keşfet</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href="#hakkimda"
            aria-label="Aşağı kaydır"
            className="inline-flex flex-col items-center gap-2 text-xs text-slate-500 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            <div className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-300 dark:border-white/25 p-1">
              <motion.span
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-sky-400"
              />
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
