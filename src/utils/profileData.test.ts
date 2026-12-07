import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PROFILE_STATE,
  containsSensitiveSecret,
  filterAccountsByCategory,
  formatTurkishDateTime,
  getSocialProfiles,
  sanitizePublicUrl,
  validateAccountInput,
} from './profileData';

test('sanitizePublicUrl allows https, http, mailto and blocks javascript/unsafe schemes', () => {
  assert.equal(sanitizePublicUrl('https://github.com/eyupaksoy'), 'https://github.com/eyupaksoy');
  assert.equal(sanitizePublicUrl('github.com/eyupaksoy'), 'https://github.com/eyupaksoy');
  assert.equal(sanitizePublicUrl('mailto:eyuphanorucli@gmail.com'), 'mailto:eyuphanorucli@gmail.com');
  assert.equal(sanitizePublicUrl('javascript:alert(1)'), '');
  assert.equal(sanitizePublicUrl('   '), '');
});

test('containsSensitiveSecret detects passwords, recovery codes, cookies, and tokens', () => {
  assert.equal(containsSensitiveSecret('my password 123'), true);
  assert.equal(containsSensitiveSecret('Hesap şifre bilgisi'), true);
  assert.equal(containsSensitiveSecret('kurtarma kodu 999'), true);
  assert.equal(containsSensitiveSecret('session cookie'), true);
  assert.equal(containsSensitiveSecret('@eyphnksy'), false);
  assert.equal(containsSensitiveSecret('eyupaksoy'), false);
});

test('validateAccountInput rejects empty fields and sensitive secrets', () => {
  assert.equal(validateAccountInput({ platform: '', username: 'user' }).valid, false);
  assert.equal(validateAccountInput({ platform: 'Steam', username: '' }).valid, false);
  assert.equal(
    validateAccountInput({ platform: 'Steam', username: 'password: 1234' }).valid,
    false
  );
  assert.equal(
    validateAccountInput({
      platform: 'Steam',
      username: '76561199284836119',
      url: 'https://steamcommunity.com/profiles/76561199284836119',
    }).valid,
    true
  );
});

test('filterAccountsByCategory filters gaming, social, personal, and all', () => {
  const all = DEFAULT_PROFILE_STATE.accounts;
  assert.equal(filterAccountsByCategory(all, 'all').length, all.length);
  const gaming = filterAccountsByCategory(all, 'gaming');
  assert.ok(gaming.length > 0);
  assert.ok(gaming.every((item) => item.category === 'gaming'));
});

test('getSocialProfiles includes exact TikTok, Steam, GitHub, and Google cards', () => {
  const profiles = getSocialProfiles(DEFAULT_PROFILE_STATE);
  assert.equal(profiles.length, 4);
  assert.equal(profiles.find((p) => p.id === 'tiktok')?.url, 'https://www.tiktok.com/@eyphnksy');
  assert.equal(
    profiles.find((p) => p.id === 'steam')?.url,
    'https://steamcommunity.com/profiles/76561199284836119'
  );
  assert.equal(profiles.find((p) => p.id === 'github')?.url, 'https://github.com/eyupaksoy');
  assert.ok(profiles.find((p) => p.id === 'google'));
});

test('formatTurkishDateTime returns formatted date, time, and weekday strings', () => {
  const sample = new Date('2026-12-06T20:15:30Z');
  const formatted = formatTurkishDateTime(sample);
  assert.ok(formatted.dateStr.length > 4);
  assert.ok(formatted.dayStr.length > 2);
  assert.match(formatted.timeStr, /\d{2}:\d{2}:\d{2}/);
});
