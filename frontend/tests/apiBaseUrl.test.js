import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeApiBaseUrl, normalizeBackendBaseUrl } from '../src/services/api.js';

describe('API Base URL Normalization', () => {
  test('preserves valid HTTPS URL with /api', () => {
    assert.equal(
      normalizeApiBaseUrl('https://ssgloblepublicschool-production.up.railway.app/api'),
      'https://ssgloblepublicschool-production.up.railway.app/api'
    );
    assert.equal(
      normalizeBackendBaseUrl('https://ssgloblepublicschool-production.up.railway.app/api'),
      'https://ssgloblepublicschool-production.up.railway.app'
    );
  });

  test('prepends https:// when VITE_API_URL is configured without a protocol scheme', () => {
    assert.equal(
      normalizeApiBaseUrl('ssgloblepublicschool-production.up.railway.app/api'),
      'https://ssgloblepublicschool-production.up.railway.app/api'
    );
    assert.equal(
      normalizeBackendBaseUrl('ssgloblepublicschool-production.up.railway.app/api'),
      'https://ssgloblepublicschool-production.up.railway.app'
    );
  });

  test('appends /api when omitted and strips trailing slashes', () => {
    assert.equal(
      normalizeApiBaseUrl('https://ssgloblepublicschool-production.up.railway.app/'),
      'https://ssgloblepublicschool-production.up.railway.app/api'
    );
    assert.equal(
      normalizeApiBaseUrl('https://ssgloblepublicschool-production.up.railway.app/api/'),
      'https://ssgloblepublicschool-production.up.railway.app/api'
    );
  });

  test('falls back to default production Railway URL when empty', () => {
    assert.equal(
      normalizeApiBaseUrl(''),
      'https://ssgloblepublicschool-production.up.railway.app/api'
    );
    assert.equal(
      normalizeBackendBaseUrl(''),
      'https://ssgloblepublicschool-production.up.railway.app'
    );
  });
});
