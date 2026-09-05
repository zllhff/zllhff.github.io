import { test } from 'node:test';
import assert from 'node:assert/strict';
import { APPS } from '../assets/js/apps-data.js';

// summa wurde am 04.09.2026 eingestellt und aus der Gallery genommen (Subdir bleibt als Legacy).
const REQUIRED_IDS = ['faro', 'floe', 'kept', 'marker', 'roll', 'shin', 'till', 'vow'];

test('APPS contains exactly the 8 expected apps, alphabetically', () => {
  assert.deepEqual(APPS.map((a) => a.id), REQUIRED_IDS);
});

test('every app has name, icon, tagline, philosophy, and benefit in both languages', () => {
  for (const app of APPS) {
    assert.ok(app.name, `${app.id} missing name`);
    assert.ok(app.icon, `${app.id} missing icon`);
    for (const field of ['tagline', 'philosophy', 'benefit']) {
      assert.ok(app[field]?.de, `${app.id} missing ${field}.de`);
      assert.ok(app[field]?.en, `${app.id} missing ${field}.en`);
    }
  }
});

test('every app has 3 to 10 screenshots per language, matching de/en counts', () => {
  for (const app of APPS) {
    for (const lang of ['de', 'en']) {
      const n = app.screenshots[lang].length;
      assert.ok(n >= 3 && n <= 10, `${app.id} ${lang} has ${n} screenshots (want 3 to 10)`);
    }
    assert.equal(
      app.screenshots.de.length,
      app.screenshots.en.length,
      `${app.id} de/en screenshot counts differ`,
    );
  }
});

test('every app is live: storeUrl points at the App Store, pageUrl at the app subdir', () => {
  for (const app of APPS) {
    assert.match(app.storeUrl, /^https:\/\/apps\.apple\.com\/app\/id\d+$/, `${app.id} storeUrl`);
    assert.equal(app.pageUrl, `${app.id}/`, `${app.id} pageUrl`);
  }
});

test('every app has exactly 3 features per language', () => {
  for (const app of APPS) {
    assert.equal(app.features.de.length, 3, `${app.id} de features`);
    assert.equal(app.features.en.length, 3, `${app.id} en features`);
  }
});

test('every app has a theme with bg, surface, text, accent, buttonText, and font', () => {
  for (const app of APPS) {
    for (const field of ['bg', 'surface', 'text', 'accent', 'buttonText', 'font']) {
      assert.ok(app.theme?.[field], `${app.id} missing theme.${field}`);
    }
  }
});

test('no copy field contains an em-dash', () => {
  const emDash = /[—–]/;
  for (const app of APPS) {
    for (const field of ['tagline', 'philosophy', 'benefit']) {
      assert.ok(!emDash.test(app[field].de), `${app.id} ${field}.de has an em/en-dash`);
      assert.ok(!emDash.test(app[field].en), `${app.id} ${field}.en has an em/en-dash`);
    }
    for (const lang of ['de', 'en']) {
      for (const feature of app.features[lang]) {
        assert.ok(!emDash.test(feature), `${app.id} feature "${feature}" has an em/en-dash`);
      }
    }
  }
});
