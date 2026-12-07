import { ArrowUp } from 'lucide-react';
import { GitHubLogo, GoogleLogo, SteamLogo, TikTokLogo } from './BrandLogos';

interface FooterProps {
  googleAccountUrl: string;
}

export function Footer({ googleAccountUrl }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#050507]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Eyüphan Aksoy
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Personal Space · Digital Identity · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://www.tiktok.com/@eyphnksy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok profili"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-slate-950 dark:hover:text-white"
          >
            <TikTokLogo className="h-4 w-4" />
          </a>

          <a
            href="https://steamcommunity.com/profiles/76561199284836119"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Steam profili"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] text-slate-700 dark:text-sky-300 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400/50"
          >
            <SteamLogo className="h-4 w-4" />
          </a>

          <a
            href="https://github.com/eyupaksoy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profili"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] text-slate-700 dark:text-violet-300 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-400/50"
          >
            <GitHubLogo className="h-4 w-4" />
          </a>

          <a
            href={googleAccountUrl || 'mailto:eyuphanorucli@gmail.com'}
            target={googleAccountUrl.startsWith('mailto:') ? undefined : '_blank'}
            rel={googleAccountUrl.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label="Google hesabı"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-400/50"
          >
            <GoogleLogo className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Yukarı çık"
            className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100/70 dark:bg-white/[0.05] px-3.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-violet-400 dark:hover:border-sky-400/50 whitespace-nowrap"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Yukarı</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
