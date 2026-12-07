export type AccountCategory = 'gaming' | 'social' | 'personal';

export interface PersonalDetail {
  id: string;
  label: string;
  value: string;
}

export interface SocialProfile {
  id: 'tiktok' | 'steam' | 'github' | 'google';
  platform: string;
  accountName: string;
  handle: string;
  description: string;
  url: string;
  accentColor: string;
  editableUrl?: boolean;
}

export interface PublicAccountItem {
  id: string;
  platform: string;
  username: string;
  category: AccountCategory;
  note: string;
  url?: string;
}

export interface ProfileState {
  displayName: string;
  shortName: string;
  subtitle: string;
  avatarUrl: string;
  bio: string;
  personalDetails: PersonalDetail[];
  googleAccountUrl: string;
  googleAccountLabel: string;
  accounts: PublicAccountItem[];
}

const PREVIOUS_DEFAULT_AVATAR_URL = '/src/assets/images/eyuphan_profile_avatar_1796616867623.jpg';
export const DEFAULT_AVATAR_URL = '/assets/aistudio/7854434e-444d-4c4c-8448-053a7422226b_65aa43df.jpg';
export const STORAGE_KEY = 'eyuphan_aksoy_profile_v1';

export const DEFAULT_PROFILE_STATE: ProfileState = {
  displayName: 'EYÜPHAN AKSOY',
  shortName: 'Eyüp Aksoy',
  subtitle: 'Personal Space | Digital Identity',
  avatarUrl: DEFAULT_AVATAR_URL,
  bio: 'Merhaba, ben Eyüp Aksoy. Modern web teknolojileri, kullanıcı arayüzü tasarımı ve dijital dünyadaki projelerimle sade ama etkileyici deneyimler üretmeyi seviyorum. Burası benim kişisel alanım ve dijital kimliğim.',
  personalDetails: [
    { id: 'name', label: 'İsim', value: 'Eyüp Aksoy' },
    { id: 'focus', label: 'Odak Alanı', value: 'Yazılım & Dijital Tasarım' },
    { id: 'location', label: 'Konum', value: 'Türkiye' },
    { id: 'interests', label: 'İlgi Alanları', value: 'Web Teknolojileri · Oyun · Minimalist UI' },
  ],
  googleAccountUrl: 'mailto:eyuphanorucli@gmail.com',
  googleAccountLabel: 'eyuphanorucli@gmail.com',
  accounts: [
    {
      id: 'acc-tiktok',
      platform: 'TikTok',
      username: '@eyphnksy',
      category: 'social',
      note: 'Kısa video paylaşımları ve günlük içerikler',
      url: 'https://www.tiktok.com/@eyphnksy',
    },
    {
      id: 'acc-github',
      platform: 'GitHub',
      username: 'eyupaksoy',
      category: 'social',
      note: 'Açık kaynak depolar ve yazılım projeleri',
      url: 'https://github.com/eyupaksoy',
    },
    {
      id: 'acc-steam',
      platform: 'Steam',
      username: '76561199284836119',
      category: 'gaming',
      note: 'PC oyun kütüphanesi ve Steam topluluk profili',
      url: 'https://steamcommunity.com/profiles/76561199284836119',
    },
    {
      id: 'acc-google',
      platform: 'Google',
      username: 'eyuphanorucli@gmail.com',
      category: 'personal',
      note: 'Herkese açık Google iletişim bağlantısı',
      url: 'mailto:eyuphanorucli@gmail.com',
    },
    {
      id: 'acc-discord',
      platform: 'Discord',
      username: 'eyupaksoy',
      category: 'gaming',
      note: 'Oyun ve topluluk sohbet kullanıcı adı',
      url: '',
    },
    {
      id: 'acc-portfolio',
      platform: 'Dijital Kimlik',
      username: 'Eyüphan Aksoy',
      category: 'personal',
      note: 'Kişisel profil ve tüm bağlantı merkezi',
      url: '',
    },
  ],
};

export function getSocialProfiles(state: ProfileState): SocialProfile[] {
  return [
    {
      id: 'tiktok',
      platform: 'TikTok',
      accountName: 'Eyüphan Aksoy',
      handle: '@eyphnksy',
      description: 'Kısa videolar, gündelik paylaşımlar ve dijital içerik akışı.',
      url: 'https://www.tiktok.com/@eyphnksy',
      accentColor: '#38bdf8',
    },
    {
      id: 'steam',
      platform: 'Steam',
      accountName: 'Steam Profili',
      handle: 'ID: 76561199284836119',
      description: 'Oyun kütüphanesi, rozetler, aktiviteler ve Steam topluluk profili.',
      url: 'https://steamcommunity.com/profiles/76561199284836119',
      accentColor: '#60a5fa',
    },
    {
      id: 'github',
      platform: 'GitHub',
      accountName: 'eyupaksoy',
      handle: '@eyupaksoy',
      description: 'Yazılım projeleri, kod depoları ve açık kaynak geliştirmeler.',
      url: 'https://github.com/eyupaksoy',
      accentColor: '#a855f7',
    },
    {
      id: 'google',
      platform: 'Google Hesabı',
      accountName: state.googleAccountLabel || 'Google Profili',
      handle: 'Doğrudan Bağlantı',
      description: 'Herkese açık Google hesap bağlantısı ve doğrudan iletişim kanalı.',
      url: sanitizePublicUrl(state.googleAccountUrl) || 'mailto:eyuphanorucli@gmail.com',
      accentColor: '#e2e8f0',
      editableUrl: true,
    },
  ];
}

const SENSITIVE_PATTERNS = [
  /(?:^|[^\p{L}\p{N}_])password(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])şifre(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])sifre(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])parola(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])recovery(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])kurtarma(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])cookie(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])çerez(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])token(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])secret(?:$|[^\p{L}\p{N}_])/iu,
  /(?:^|[^\p{L}\p{N}_])api[_-]?key(?:$|[^\p{L}\p{N}_])/iu,
];

export function containsSensitiveSecret(text: string): boolean {
  if (!text) return false;
  return SENSITIVE_PATTERNS.some((pattern) => pattern.test(text));
}

export function sanitizePublicUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('mailto:')) {
    return trimmed.length > 7 ? trimmed : '';
  }
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function filterAccountsByCategory(
  accounts: PublicAccountItem[],
  category: AccountCategory | 'all'
): PublicAccountItem[] {
  if (category === 'all') return accounts;
  return accounts.filter((item) => item.category === category);
}

export interface AccountValidationResult {
  valid: boolean;
  error?: string;
}

export function validateAccountInput(input: {
  platform: string;
  username: string;
  note?: string;
  url?: string;
}): AccountValidationResult {
  const platform = input.platform.trim();
  const username = input.username.trim();
  const note = (input.note ?? '').trim();

  if (!platform) {
    return { valid: false, error: 'Lütfen platform adını girin.' };
  }
  if (!username) {
    return { valid: false, error: 'Lütfen herkese açık kullanıcı adını girin.' };
  }
  if (
    containsSensitiveSecret(platform) ||
    containsSensitiveSecret(username) ||
    containsSensitiveSecret(note)
  ) {
    return {
      valid: false,
      error: 'Güvenlik nedeniyle şifre, kurtarma kodu, çerez veya gizli anahtar eklenemez.',
    };
  }
  if (input.url && input.url.trim() && !sanitizePublicUrl(input.url)) {
    return {
      valid: false,
      error: 'Geçerli bir bağlantı adresi (https:// veya mailto:) girin.',
    };
  }
  return { valid: true };
}

export function formatTurkishDateTime(date: Date): {
  dateStr: string;
  timeStr: string;
  dayStr: string;
} {
  const dateStr = new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);

  const dayStr = new Intl.DateTimeFormat('tr-TR', {
    weekday: 'long',
  }).format(date);

  const timeStr = new Intl.DateTimeFormat('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);

  return { dateStr, timeStr, dayStr };
}

export function loadProfileState(): ProfileState {
  if (typeof window === 'undefined') return DEFAULT_PROFILE_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE_STATE;
    const parsed = JSON.parse(raw) as Partial<ProfileState>;
    return {
      ...DEFAULT_PROFILE_STATE,
      ...parsed,
      personalDetails: Array.isArray(parsed.personalDetails) && parsed.personalDetails.length > 0
        ? parsed.personalDetails
        : DEFAULT_PROFILE_STATE.personalDetails,
      accounts: Array.isArray(parsed.accounts)
        ? parsed.accounts
        : DEFAULT_PROFILE_STATE.accounts,
      avatarUrl:
        !parsed.avatarUrl || parsed.avatarUrl === PREVIOUS_DEFAULT_AVATAR_URL
          ? DEFAULT_AVATAR_URL
          : parsed.avatarUrl,
    };
  } catch {
    return DEFAULT_PROFILE_STATE;
  }
}

export function saveProfileState(state: ProfileState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const CATEGORY_LABELS: Record<AccountCategory | 'all', string> = {
  all: 'Tümü',
  gaming: 'Oyun Hesaplarım',
  social: 'Sosyal Medya',
  personal: 'Kişisel Bağlantılar',
};
