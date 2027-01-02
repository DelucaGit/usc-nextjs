// Läser den byggda sajten så som Google ser den. Kör med "npm test".
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';

const SITE_URL = 'https://www.zenithkampsport.se';

let server;
let baseUrl;

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

function decode(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function matches(html, pattern) {
  return [...html.matchAll(pattern)].map((match) => decode(match[1]));
}

async function readPage(path) {
  const response = await fetch(`${baseUrl}${path}`, { redirect: 'manual' });
  const html = await response.text();
  const head = html.slice(0, html.indexOf('</head>'));
  const meta = (attribute, name) =>
    matches(head, new RegExp(`<meta ${attribute}="${name}" content="([^"]*)"`, 'g'));

  return {
    path,
    status: response.status,
    lang: matches(html, /<html[^>]* lang="([^"]*)"/g),
    title: matches(head, /<title>([^<]*)<\/title>/g),
    description: meta('name', 'description'),
    canonical: matches(head, /<link rel="canonical" href="([^"]*)"/g),
    ogTitle: meta('property', 'og:title'),
    ogDescription: meta('property', 'og:description'),
    ogUrl: meta('property', 'og:url'),
    ogImage: meta('property', 'og:image'),
  };
}

async function sitemapUrls() {
  const response = await fetch(`${baseUrl}/sitemap.xml`);
  return matches(await response.text(), /<loc>([^<]*)<\/loc>/g);
}

before(async () => {
  const port = await freePort();
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)],
    { stdio: 'ignore' }
  );

  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) {
      throw new Error('Servern startade inte. Är sajten byggd? Kör "npm test".');
    }
    try {
      await fetch(`${baseUrl}/sitemap.xml`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error('Servern svarade inte inom 20 sekunder.');
});

after(() => server?.kill());

test('sajtkartan använder bara adressen med www', async () => {
  const urls = await sitemapUrls();
  assert.ok(urls.length > 0, 'sajtkartan är tom');
  for (const url of urls) {
    assert.equal(new URL(url).origin, SITE_URL);
  }
});

test('startsidan berättar om de gratis provträningarna', async () => {
  const page = await readPage('/');
  assert.equal(page.status, 200);
  assert.deepEqual(page.lang, ['sv']);
  assert.deepEqual(page.title, ['Zenith Kampsport – kampsportsklubb i Järva']);
  assert.equal(page.description.length, 1);
  assert.match(page.description[0], /gratis två gånger/);
  assert.deepEqual(page.canonical, [`${SITE_URL}/`]);
});

test('startsidan och provträningssidan leder rätt', async () => {
  const [start, trial] = await Promise.all(
    ['/', '/provtrana'].map(async (path) => (await fetch(`${baseUrl}${path}`)).text())
  );
  assert.match(start, /href="\/provtrana"/);
  assert.match(trial, /href="\/schema"/);
  assert.match(trial, /href="\/kontakt"/);
  assert.match(trial, /href="https:\/\/docs\.google\.com\/forms\//);
  assert.doesNotMatch(trial, /<form/, 'provträning är drop-in och ska inte ha något formulär');
});

test('varje sida har egen text, egen adress och en förhandsvisning', async () => {
  const urls = await sitemapUrls();
  const pages = await Promise.all(urls.map((url) => readPage(new URL(url).pathname)));

  pages.forEach((page, i) => {
    assert.equal(page.status, 200, page.path);
    assert.deepEqual(page.lang, ['sv'], page.path);
    assert.equal(page.title.length, 1, `${page.path} ska ha en titel`);
    assert.equal(page.description.length, 1, `${page.path} ska ha en beskrivning`);
    assert.deepEqual(page.canonical, [urls[i]], `${page.path} ska ange sig själv som original`);
    assert.deepEqual(page.ogTitle, page.title, page.path);
    assert.deepEqual(page.ogDescription, page.description, page.path);
    assert.equal(page.ogUrl.length, 1, page.path);
    assert.equal(new URL(page.ogUrl[0]).href, urls[i], page.path);
    assert.equal(page.ogImage.length, 1, page.path);
  });

  for (const field of ['title', 'description']) {
    const values = pages.map((page) => page[field][0]);
    assert.equal(new Set(values).size, values.length, `två sidor har samma ${field}`);
  }
});

test('bilden för delade länkar finns', async () => {
  const { ogImage } = await readPage('/');
  const response = await fetch(`${baseUrl}${new URL(ogImage[0]).pathname}`);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'image/jpeg');
});
