const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const racine = path.join(__dirname, '../prototypes');
const config = fs.readFileSync(path.join(__dirname, '../deploy/ovh/.htaccess'), 'utf8');
const entetes = Object.fromEntries(Array.from(
  config.matchAll(/^[ \t]*Header (?:always )?set ([\w-]+) "([^"]+)"/gm), m => [m[1], m[2]]
));

test('HTTPS, en-têtes Apache et cache', () => {
  assert.match(config, /^Options -Indexes$/m);
  assert.match(config, /RewriteEngine On\s+RewriteCond %\{HTTPS\} !=on\s+RewriteRule \^ https:\/\/.*\[R=301,L,NE\]/);
  assert.equal(entetes['Strict-Transport-Security'], 'max-age=31536000');
  assert.equal(entetes['X-Content-Type-Options'], 'nosniff');
  assert.equal(entetes['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.equal(entetes['Permissions-Policy'], 'camera=(), microphone=(), geolocation=()');
  assert.equal(entetes['Cache-Control'], 'public, max-age=31536000, immutable');
  assert.equal(entetes['X-Robots-Tag'], 'noindex');
  assert.match(config, /X-Robots-Tag "noindex" env=personnel/);
});

const directives = entetes['Content-Security-Policy'].split(/;\s*/);
test('CSP restrictive', () => {
  for (const regle of ["default-src 'none'", "object-src 'none'", "base-uri 'none'",
    "frame-ancestors 'none'", "form-action 'self'", "style-src 'self' 'unsafe-inline'",
    "font-src 'self'", "img-src 'self' data:"]) {
    assert.ok(directives.includes(regle), regle);
  }
  assert.ok(directives.some(d => /^connect-src 'self' https:\/\/(?:\*|[a-z0-9-]+)\.supabase\.co$/.test(d)));
});

test('inventaire des scripts intégrés et concordance des empreintes CSP', t => {
  const empreintes = new Set();
  for (const fichier of fs.readdirSync(racine, { recursive: true }).sort()) {
    if (!fichier.endsWith('.html')) continue;
    const html = fs.readFileSync(path.join(racine, fichier), 'utf8').replace(/\r\n?/g, '\n');
    for (const [, attributs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
      if (/\bsrc\s*=/i.test(attributs)) continue;
      const json = /application\/ld\+json/i.test(attributs);
      const hash = "'sha256-" + createHash('sha256').update(code).digest('base64') + "'";
      const publie = /^(atelier|missions|landing|positionnement|onboarding)\//.test(fichier)
        && !fichier.includes('maquettes-') && !json;
      t.diagnostic(fichier + ' ' + (json ? 'JSON-LD' : hash) + (publie ? '' : ' (hors CSP)'));
      if (publie) empreintes.add(hash);
    }
  }
  const scripts = directives.find(d => d.startsWith('script-src '));
  assert.deepEqual(scripts.split(' ').slice(1).sort(), ["'self'", ...empreintes].sort());
});
