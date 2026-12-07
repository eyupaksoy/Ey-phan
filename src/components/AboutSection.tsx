import { Check, Pencil, User, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PersonalDetail } from '../utils/profileData';

interface AboutSectionProps {
  shortName: string;
  bio: string;
  personalDetails: PersonalDetail[];
  onSaveBio: (newBio: string) => void;
  onSaveDetail: (id: string, newValue: string) => void;
}

export function AboutSection({
  shortName,
  bio,
  personalDetails,
  onSaveBio,
  onSaveDetail,
}: AboutSectionProps) {
  const [editingBio, setEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState(bio);
  const [bioError, setBioError] = useState('');

  const [editingDetailId, setEditingDetailId] = useState<string | null>(null);
  const [detailDraft, setDetailDraft] = useState('');

  const handleStartBioEdit = () => {
    setBioDraft(bio);
    setBioError('');
    setEditingBio(true);
  };

  const handleSaveBio = () => {
    const trimmed = bioDraft.trim();
    if (!trimmed) {
      setBioError('Biyografi alanı boş bırakılamaz.');
      return;
    }
    onSaveBio(trimmed);
    setEditingBio(false);
    setBioError('');
  };

  const handleStartDetailEdit = (detail: PersonalDetail) => {
    setEditingDetailId(detail.id);
    setDetailDraft(detail.value);
  };

  const handleSaveDetail = (id: string) => {
    const trimmed = detailDraft.trim();
    if (!trimmed) return;
    onSaveDetail(id, trimmed);
    setEditingDetailId(null);
  };

  return (
    <section id="hakkimda" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-12 flex flex-col gap-3">
          <span className="text-xs font-medium tracking-[0.2em] text-violet-600 dark:text-sky-400 uppercase">
            01. Profil & Biyografi
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Hakkımda
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Modern Glassmorphism Profile Card */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-8 backdrop-blur-xl shadow-sm dark:shadow-[0_20px_60px_-24px_rgba(56,189,248,0.12)] transition-colors duration-200">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-sky-300">
                    <User className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                      {shortName}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Kişisel Profil Kartı
                    </p>
                  </div>
                </div>

                {!editingBio && (
                  <button
                    type="button"
                    onClick={handleStartBioEdit}
                    aria-label="Biyografiyi Düzenle"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-violet-400 dark:hover:border-sky-400/60 hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Biyografiyi Düzenle</span>
                  </button>
                )}
              </div>

              <div className="mt-6">
                {editingBio ? (
                  <div className="flex flex-col gap-3">
                    <label htmlFor="bio-editor" className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Kısa Biyografi
                    </label>
                    <textarea
                      id="bio-editor"
                      rows={5}
                      value={bioDraft}
                      onChange={(e) => setBioDraft(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-4 py-3 text-sm leading-relaxed text-slate-900 dark:text-slate-100 focus:border-violet-500 dark:focus:border-sky-400 focus:outline-none"
                      placeholder="Kendiniz hakkında kısa bir biyografi yazın..."
                    />
                    {bioError && (
                      <p className="text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
                        {bioError}
                      </p>
                    )}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSaveBio}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-white px-4 py-1.5 text-xs font-semibold text-white dark:text-slate-950 transition-colors hover:bg-violet-700 dark:hover:bg-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Kaydet</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingBio(false);
                          setBioError('');
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>İptal</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <p
                    data-testid="about-bio-text"
                    className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    {bio}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200/80 dark:border-white/10 pt-5 text-xs text-slate-500 dark:text-slate-400">
              Eyüphan Aksoy · Kişisel dijital kimlik alanı
            </div>
          </div>

          {/* Personal Info Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {personalDetails.map((detail) => {
              const isEditing = editingDetailId === detail.id;
              return (
                <div
                  key={detail.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-200 hover:border-violet-400/50 dark:hover:border-sky-400/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {detail.label}
                    </span>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => handleStartDetailEdit(detail)}
                        aria-label={`${detail.label} bilgisini düzenle`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="mt-3">
                    {isEditing ? (
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          value={detailDraft}
                          onChange={(e) => setDetailDraft(e.target.value)}
                          aria-label={`${detail.label} değeri`}
                          className="w-full rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 dark:focus:border-sky-400 focus:outline-none"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveDetail(detail.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-slate-900 dark:bg-white px-2.5 py-1 text-xs font-medium text-white dark:text-slate-950"
                          >
                            Kaydet
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingDetailId(null)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-white/15 px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300"
                          >
                            İptal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="font-display text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                        {detail.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
