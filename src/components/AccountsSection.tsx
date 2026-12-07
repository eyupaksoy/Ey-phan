import { Check, Copy, ExternalLink, Pencil, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  AccountCategory,
  CATEGORY_LABELS,
  PublicAccountItem,
  filterAccountsByCategory,
  sanitizePublicUrl,
  validateAccountInput,
} from '../utils/profileData';

interface AccountsSectionProps {
  accounts: PublicAccountItem[];
  onAddAccount: (account: Omit<PublicAccountItem, 'id'>) => void;
  onUpdateAccount: (account: PublicAccountItem) => void;
  onDeleteAccount: (id: string) => void;
}

const CATEGORIES: (AccountCategory | 'all')[] = ['all', 'gaming', 'social', 'personal'];

export function AccountsSection({
  accounts,
  onAddAccount,
  onUpdateAccount,
  onDeleteAccount,
}: AccountsSectionProps) {
  const [filter, setFilter] = useState<AccountCategory | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Add new account state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPlatform, setNewPlatform] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newCategory, setNewCategory] = useState<AccountCategory>('gaming');
  const [newNote, setNewNote] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [addError, setAddError] = useState('');

  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<PublicAccountItem | null>(null);
  const [editError, setEditError] = useState('');

  const filteredAccounts = filterAccountsByCategory(accounts, filter);

  const handleCopyUsername = async (id: string, username: string) => {
    try {
      await navigator.clipboard.writeText(username);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Fallback ignored if clipboard denied
    }
  };

  const handleCreateAccount = () => {
    const check = validateAccountInput({
      platform: newPlatform,
      username: newUsername,
      note: newNote,
      url: newUrl,
    });
    if (!check.valid) {
      setAddError(check.error || 'Geçersiz bilgi.');
      return;
    }

    onAddAccount({
      platform: newPlatform.trim(),
      username: newUsername.trim(),
      category: newCategory,
      note: newNote.trim() || 'Herkese açık profil bilgisi',
      url: newUrl.trim() ? sanitizePublicUrl(newUrl) : '',
    });

    setNewPlatform('');
    setNewUsername('');
    setNewNote('');
    setNewUrl('');
    setAddError('');
    setShowAddForm(false);
  };

  const handleStartEdit = (item: PublicAccountItem) => {
    setEditingId(item.id);
    setEditDraft({ ...item });
    setEditError('');
  };

  const handleSaveEdit = () => {
    if (!editDraft) return;
    const check = validateAccountInput({
      platform: editDraft.platform,
      username: editDraft.username,
      note: editDraft.note,
      url: editDraft.url,
    });
    if (!check.valid) {
      setEditError(check.error || 'Geçersiz bilgi.');
      return;
    }

    onUpdateAccount({
      ...editDraft,
      platform: editDraft.platform.trim(),
      username: editDraft.username.trim(),
      note: editDraft.note.trim() || 'Herkese açık profil bilgisi',
      url: editDraft.url?.trim() ? sanitizePublicUrl(editDraft.url) : '',
    });
    setEditingId(null);
    setEditDraft(null);
    setEditError('');
  };

  return (
    <section id="hesaplarim" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium tracking-[0.2em] text-violet-600 dark:text-sky-400 uppercase">
              03. Kullanıcı Adları & Bağlantılar
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Hesap Bilgilerim
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Oyun, sosyal medya ve kişisel bağlantılarım için herkese açık kullanıcı adı dizini.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowAddForm((prev) => !prev);
              setAddError('');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 self-start md:self-auto rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 transition-all duration-150 hover:bg-violet-700 dark:hover:bg-sky-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Yeni Hesap Ekle</span>
          </button>
        </div>

        {/* Public-Only Privacy Assurance */}
        <div className="mb-8 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
          <ShieldCheck className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          <span>
            Yalnızca herkese açık kullanıcı adları ve bağlantılar gösterilir; şifre, kurtarma kodu veya gizli oturum bilgileri kesinlikle saklanmaz.
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Hesap kategorileri"
          className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] p-1"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  active
                    ? 'bg-white dark:bg-white/15 text-slate-950 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        {/* Add New Account Inline Form */}
        {showAddForm && (
          <div className="mb-8 rounded-2xl border border-violet-300/60 dark:border-sky-400/30 bg-white/90 dark:bg-white/[0.04] p-6 backdrop-blur-xl">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Yeni Herkese Açık Hesap Ekle
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                Platform Adı
                <input
                  type="text"
                  value={newPlatform}
                  onChange={(e) => setNewPlatform(e.target.value)}
                  placeholder="Örn. Valorant, Instagram"
                  className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 dark:focus:border-sky-400 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                Kullanıcı Adı / Etiket
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="Örn. eyupaksoy#TR1"
                  className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 dark:focus:border-sky-400 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                Kategori
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as AccountCategory)}
                  className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 dark:focus:border-sky-400 focus:outline-none"
                >
                  <option value="gaming">Oyun Hesaplarım</option>
                  <option value="social">Sosyal Medya</option>
                  <option value="personal">Kişisel Bağlantılar</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                Profil Bağlantısı (İsteğe Bağlı)
                <input
                  type="text"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://..."
                  className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 dark:focus:border-sky-400 focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              Kısa Açıklama
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Örn. Rekabetçi oyun profili"
                className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 dark:focus:border-sky-400 focus:outline-none"
              />
            </label>

            {addError && (
              <p className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
                {addError}
              </p>
            )}

            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCreateAccount}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-white px-4 py-1.5 text-xs font-semibold text-white dark:text-slate-950 transition-colors hover:bg-violet-700 dark:hover:bg-sky-200"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hesabı Kaydet</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Vazgeç</span>
              </button>
            </div>
          </div>
        )}

        {/* Accounts Grid */}
        {filteredAccounts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.02] p-12 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Bu kategoride henüz kayıtlı bir hesap yok. Yukarıdan yeni hesap ekleyebilirsiniz.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAccounts.map((item) => {
              const isEditing = editingId === item.id && editDraft !== null;
              const safeUrl = item.url ? sanitizePublicUrl(item.url) : '';

              return (
                <div
                  key={item.id}
                  data-testid="account-card"
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-200 hover:border-violet-400/50 dark:hover:border-sky-400/40"
                >
                  {isEditing && editDraft ? (
                    <div className="flex flex-col gap-3">
                      <input
                        type="text"
                        value={editDraft.platform}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, platform: e.target.value })
                        }
                        aria-label="Platform"
                        className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-1.5 text-sm font-semibold text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        value={editDraft.username}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, username: e.target.value })
                        }
                        aria-label="Kullanıcı adı"
                        className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-1.5 text-sm font-mono text-slate-900 dark:text-sky-300"
                      />
                      <select
                        value={editDraft.category}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            category: e.target.value as AccountCategory,
                          })
                        }
                        aria-label="Kategori"
                        className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                      >
                        <option value="gaming">Oyun Hesaplarım</option>
                        <option value="social">Sosyal Medya</option>
                        <option value="personal">Kişisel Bağlantılar</option>
                      </select>
                      <input
                        type="text"
                        value={editDraft.note}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, note: e.target.value })
                        }
                        aria-label="Açıklama"
                        className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300"
                      />
                      <input
                        type="text"
                        value={editDraft.url ?? ''}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, url: e.target.value })
                        }
                        placeholder="https://... (isteğe bağlı)"
                        aria-label="Bağlantı URL"
                        className="rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#09090f] px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300"
                      />
                      {editError && (
                        <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                          {editError}
                        </p>
                      )}
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={handleSaveEdit}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-slate-900 dark:bg-white px-3 py-1 text-xs font-semibold text-white dark:text-slate-950"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kaydet</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setEditDraft(null);
                            setEditError('');
                          }}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 dark:border-white/15 px-3 py-1 text-xs text-slate-600 dark:text-slate-300"
                        >
                          <span>İptal</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              {CATEGORY_LABELS[item.category]}
                            </span>
                            <h3 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                              {item.platform}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(item)}
                              aria-label={`${item.platform} bilgisini düzenle`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteAccount(item.id)}
                              aria-label={`${item.platform} kaydını sil`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 transition-colors hover:bg-rose-50 dark:hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <p className="mt-3 font-mono text-sm font-medium text-violet-700 dark:text-sky-300 break-all">
                          {item.username}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.note}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/80 dark:border-white/10 pt-4">
                        <button
                          type="button"
                          onClick={() => handleCopyUsername(item.id, item.username)}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-violet-400 dark:hover:border-sky-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                              <span>Kopyalandı</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Kopyala</span>
                            </>
                          )}
                        </button>

                        {safeUrl && (
                          <a
                            href={safeUrl}
                            target={safeUrl.startsWith('mailto:') ? undefined : '_blank'}
                            rel={safeUrl.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                            aria-label={`${item.platform} bağlantısını aç`}
                            className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-violet-700 dark:hover:text-sky-300 whitespace-nowrap"
                          >
                            <span>Bağlantı</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </section>
  );
}
