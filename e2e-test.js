/* Diagnostic E2E détaillé */
const puppeteer = require('puppeteer-core');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = 'http://localhost:3456/pages';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--window-size=1400,900']
  });
  const page = await browser.newPage();
  const logs = [];
  page.on('console', m => logs.push('[' + m.type() + '] ' + m.text()));
  page.on('pageerror', e => logs.push('[pageerror] ' + e.message));
  page.on('requestfailed', r => { if (!r.url().includes('favicon')) logs.push('[reqfail] ' + r.url() + ' ' + (r.failure() || {}).errorText); });

  const log = (ok, msg) => console.log((ok ? 'PASS' : 'FAIL') + ' | ' + msg);

  await page.goto(BASE + '/admin.html', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1200));

  // Attendre que l'admin soit prêt
  await page.waitForFunction(() => typeof saveProduct === 'function', { timeout: 10000 }).catch(() => {});
  log(typeof (await page.evaluate(() => typeof saveProduct)) === 'function', 'saveProduct() définie');

  // Écran de connexion ou admin ?
  const screen = await page.evaluate(() => ({
    login: !!document.getElementById('login-screen') && !document.getElementById('login-screen').classList.contains('hidden'),
    demoBtn: !!document.querySelector('button[onclick="enterDemoMode()"]'),
    adminVisible: document.getElementById('main') ? getComputedStyle(document.getElementById('main')).display !== 'none' : false
  }));
  console.log('INFO | écran initial:', JSON.stringify(screen));

  // Entrer en mode démo si besoin
  const demoBtn = await page.$('button[onclick="enterDemoMode()"]');
  if (demoBtn) {
    await page.evaluate(() => document.querySelector('button[onclick="enterDemoMode()"]').click());
    await new Promise(r => setTimeout(r, 1500));
    log(true, 'Mode démo cliqué');
  }

  // Ouvrir le modal
  await page.evaluate(() => document.getElementById('add-btn').click());
  await new Promise(r => setTimeout(r, 600));
  const modalOpen = await page.evaluate(() => document.getElementById('modal').classList.contains('open'));
  log(modalOpen, 'Modal ouvert');

  // Remplir
  await page.evaluate(() => {
    document.getElementById('f-name').value = 'Produit E2E Buffy';
    document.getElementById('f-price').value = '5000';
    document.getElementById('f-stock').value = '3';
    document.getElementById('f-cat').value = 'mode';
  });

  // Image via canvas
  const imgResult = await page.evaluate(() => new Promise(resolve => {
    const c = document.createElement('canvas');
    c.width = 600; c.height = 450;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#C76B1E'; ctx.fillRect(0, 0, 600, 450);
    c.toBlob(blob => {
      const f = new File([blob], 'e2e.png', { type: 'image/png' });
      const dt = new DataTransfer();
      dt.items.add(f);
      const inp = document.getElementById('f-image');
      inp.files = dt.files;
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      setTimeout(() => resolve({
        currentFileSet: typeof currentFile !== 'undefined' && currentFile !== null,
        previewDisplay: document.getElementById('image-preview').style.display,
        previewImgSrc: document.getElementById('preview-img').src ? document.getElementById('preview-img').src.slice(0, 40) : '(vide)'
      }), 800);
    }, 'image/png');
  }));
  console.log('INFO | image:', JSON.stringify(imgResult));

  // Clic sur Enregistrer
  await page.evaluate(() => document.getElementById('modal-btn').click());
  await new Promise(r => setTimeout(r, 3500));

  const after = await page.evaluate(() => {
    const t = document.getElementById('toast-msg');
    const grid = document.getElementById('prod-grid');
    let ls = null;
    try { ls = JSON.parse(localStorage.getItem('nadia_products') || 'null'); } catch (e) {}
    const foundInLs = Array.isArray(ls) ? ls.filter(p => p.name === 'Produit E2E Buffy').length : -1;
    return {
      toast: t ? t.textContent : '(no toast)',
      modalStillOpen: document.getElementById('modal').classList.contains('open'),
      gridHasProduct: grid ? grid.textContent.includes('Produit E2E Buffy') : false,
      lsCount: Array.isArray(ls) ? ls.length : (ls === null ? 'null' : 'invalid'),
      foundInLs,
      uploadStatus: document.getElementById('upload-status').textContent,
      uploadWrap: document.getElementById('upload-progress-wrap').style.display
    };
  });
  console.log('INFO | après clic Enregistrer:', JSON.stringify(after, null, 1));
  log(after.toast.includes('succès'), 'Toast de succès affiché : "' + after.toast + '"');
  log(after.gridHasProduct, 'Produit dans la grille admin');
  log(after.foundInLs > 0, 'Produit dans localStorage (nadia_products)');

  console.log('--- LOGS CONSOLE ---');
  logs.forEach(l => console.log(l));
  console.log('--- FIN LOGS (' + logs.length + ') ---');

  await browser.close();
  process.exit(0);
})().catch(e => { console.error('E2E CRASH:', e.message); process.exit(1); });
