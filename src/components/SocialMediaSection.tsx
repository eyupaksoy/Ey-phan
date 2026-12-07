import { ArrowUpRight, Check, Pencil, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ProfileState, SocialProfile, getSocialProfiles, sanitizePublicUrl } from '../utils/profileData';
import { GitHubLogo, GoogleLogo, SteamLogo, TikTokLogo } from './BrandLogos';

interface SocialMediaSectionProps {
  profileState: ProfileState;
  onUpdateGoogleLink: (label: string, url: string) => void;
}

function PlatformIcon({ id }: { id: SocialProfile['id'] }) {
  switch (id) {
    case 'tiktok':
      return <TikTokLogo className="h-6 w-6 text-slate-900 dark:text-white" />;
    case 'steam':
      return <SteamLogo className="h-6 w-6 text-sky-600 dark:text-sky-300" />;
    case 'github':
      return <GitHubLogo className="h-6 w-6 text-slate-900 dark:text-violet-300" />;
    case 'google':
      return <GoogleLogo className="h-6 w-6" />;
  }
}

export function SocialMediaSection({
  profileState,
  onUpdateGoogleLink,
}: SocialMediaSectionProps) {
  const profiles = getSocialProfiles(profileState);
  const [editingGoogle, setEditingGoogle] = useState(false);
  const [googleLabelDraft, setGoogleLabelDraft] = useState(profileState.googleAccountLabel);
  const [googleUrlDraft, setGoogleUrlDraft] = useState(profileState.googleAccountUrl);
  const [googleError, setGoogleError] = useState('');

  const handleSaveGoogle = () => {
    const cleanUrl = sanitizePublicUrl(googleUrlDraft);
    const cleanLabel = googleLabelDraft.trim();
    if (!cleanLabel) {
      setGoogleError('Hesap adı boş bırakılamaz.');
      return;
    }
    if (!cleanUrl) {
      setGoogleError('Geçerli bir Google bağlantısı (https:// veya mailto:) girin.');
      return;
    }
    onUpdateGoogleLink(cleanLabel, cleanUrl);
    setEditingGoogle(false);
    setGoogleError('');
  };

  return (
    <section id="sosyal-medya" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-12 flex flex-col gap-3">
          <span className="text-xs font-medium tracking-[0.2em] text-violet-600 dark:text-sky-400 uppercase">
            02. Bağlantılar
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Sosyal Medya ve Hesaplarım
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Aktif dijital platformlarım ve doğrudan ulaşabileceğiniz resmi profil bağlantılarım.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {profiles.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:scale-[1.015] hover:border-violet-400/60 dark:hover:border-sky-400/50 hover:shadow-xl hover:shadow-violet-500/10 dark:hover:shadow-[0_20px_50px_-15px_rgba(56,189,248,0.22)]"
            >
              {/* Hover soft neon aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br from-violet-500/15 via-sky-400/15 to-transparent opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 dark:border-white/15 bg-slate-50 dark:bg-white/[0.06] transition-transform duration-200 group-hover:scale-105">
                      <PlatformIcon id={card.id} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                        {card.platform}
                      </h3>
                      <p className="text-sm font-medium text-slate-600 dark:text-sky-300">
                        {card.accountName}
                        <span className="mx-1.5 text-slate-400 dark:text-slate-600">·</span>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {card.handle}
                        </span>
                      </p>
                    </div>
                  </div>

                  {card.editableUrl && !editingGoogle && (
                    <button
                      type="button"
                      onClick={() => {
                        setGoogleLabelDraft(profileState.googleAccountLabel);
                        setGoogleUrlDraft(profileState.googleAccountUrl);
                        setGoogleError('');
                        setEditingGoogle(true);
                      }}
                      aria-label="Google bağlantısını düzenle"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 text-slate-500 dark:text-slate-300 transition-colors hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.description}
                </p>

                {card.id === 'google' && editingGoogle && (
                  <div className="mt-4 flex flex-col gap-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50/90 dark:bg-[#09090f]/90 p-4">
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Google Hesap Etiketi
                      <input
                        type="text"
                        value={googleLabelDraft}
                        onChange={(e) => setGoogleLabelDraft(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#050507] px-3 py-1.5 text-sm text-slate-900 dark:text-white"
                      />
                    </label>
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Google Bağlantı Adresi
                      <input
                        type="text"
                        value={googleUrlDraft}
                        onChange={(e) => setGoogleUrlDraft(e.target.value)}
                        placeholder="https://... veya mailto:..."
                        className="mt-1 w-full rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#050507] px-3 py-1.5 text-sm text-slate-900 dark:text-white"
                      />
                    </label>
                    {googleError && (
                      <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                        {googleError}
                      </p>
                    )}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleSaveGoogle}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Kaydet</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingGoogle(false)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/15 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>İptal</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative mt-7 flex items-center justify-between gap-4 border-t border-slate-200/80 dark:border-white/10 pt-5">
                <span className="truncate text-xs font-mono text-slate-500 dark:text-slate-400 max-w-[200px] sm:max-w-[240px]">
                  {card.url.replace(/^mailto:/, '')}
                </span>

                <a
                  href={card.url}
                  target={card.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={card.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-transparent dark:border-white/15 bg-slate-900 dark:bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-violet-700 dark:hover:bg-white dark:hover:text-slate-950 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
                >
                  <span>Profili Görüntüle</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
