// Apre ogni demo in Chrome headless a larghezza telefono, raccoglie gli errori
// in console e salva l'anteprima in site/img/<nome>.webp.
// Uso: node scripts/screenshots.cjs http://localhost:8123
// Richiede puppeteer-core (preso da ecommerce/client/node_modules) e google-chrome.
const path = require('path');
const puppeteer = require(path.join(__dirname, '../../ecommerce/client/node_modules/puppeteer-core'));

const BASE = process.argv[2] || 'http://localhost:8123';
const OUT = path.join(__dirname, '../site/img');
const demos = [
  { name: 'pip', url: '/demo/pip/', wait: 4000, landscape: true },
  { name: 'jammo', url: '/demo/jammo/', wait: 800 },
  { name: 'eurostats', url: '/demo/eurostats/', wait: 1500 },
  { name: 'humus-basket', url: '/demo/humus-basket/', wait: 800, clipY: 79 },
  { name: 'todo-app', url: '/demo/todo-app/', wait: 800 },
];

(async () => {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  for (const d of demos) {
    const page = await browser.newPage();
    const errors = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push(String(e)));
    const vp = d.landscape
      ? { width: 780, height: 360, deviceScaleFactor: 2, isMobile: true, hasTouch: true, isLandscape: true }
      : { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
    await page.setViewport(vp);
    const t0 = Date.now();
    const res = await page.goto(BASE + d.url, { waitUntil: 'networkidle0', timeout: 60000 });
    const loadMs = Date.now() - t0;
    await new Promise(r => setTimeout(r, d.wait));
    if (d.name === 'pip') {
      // Tocca il livello 1 nel menu (coordinate valide per il viewport 780x360) e aspetta la partita
      await page.touchscreen.tap(251, 127);
      await new Promise(r => setTimeout(r, 3500));
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: path.join(OUT, d.name + '.webp'), type: 'webp', quality: 80,
      clip: d.landscape ? undefined : { x: 0, y: d.clipY || 0, width: 390, height: 260 } });
    console.log(`${d.name}: HTTP ${res.status()}, caricata in ${loadMs} ms, overflow orizzontale ${overflow}px, errori: ${errors.length ? errors.join(' | ') : 'nessuno'}`);
    await page.close();
  }
  // Il portfolio stesso, pagina intera, per controllo
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.screenshot({ path: path.join(__dirname, '../anteprima-telefono.png'), fullPage: true });
  console.log(`portfolio: overflow orizzontale ${overflow}px`);
  await browser.close();
})();
