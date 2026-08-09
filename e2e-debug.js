/* Trace du flux saveProduct en mode démo */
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

  await page.goto(BASE + '/admin.html', { waitUntil: 'networkidle2', timeout: 30000 });
  // Attendre que les scripts admin soient chargés (saveProduct définie)
  try {
    await page.waitForFunction(() => typeof saveProduct === 'function', { timeout: 20000 });
    console.log('PASS | saveProduct définie après attente');
  } catch (e) {
    console.log('FAIL | saveProduct jamais définie en 20s');
  }

  // Entrer en mode démo
  await page.evaluate(() => document.querySelector('button[onclick="enterDemoMode()"]').click());
  await new Promise(r => setTimeout(r, 1500));

  // Patcher compressImage + FileReader pour tracer
  await page.evaluate(() => {
    window.__trace = [];
    const origCompress = window.firebaseApp.compressImage;
    window.firebaseApp.compressImage = async function(file) {
      window.__trace.push('compressImage appelé, size=' + file.size + ' type=' + file.type + ' name=' + file.name);
      const r = await origCompress(file);
      window.__trace.push('compressImage retour: ' + (r === null ? 'null' : (r && r.error ? '{error:' + r.error + '}' : ('Blob size=' + (r.size || '?')))));
      return r;
    };
    const origRDA = FileReader.prototype.readAsDataURL;
    FileReader.prototype.readAsDataURL = function(blob) {
      window.__trace.push('readAsDataURL appelé, blob=' + (blob && blob.constructor ? blob.constructor.name : String(blob)) + ' size=' + (blob && blob.size));
      origRDA.call(this, blob);
    };
  });

  // Ouvrir le modal et remplir
  await page.evaluate(() => document.getElementById('add-btn').click());
  await new Promise(r => setTimeout(r, 500));
  await page.evaluate(() => {
    document.getElementById('f-name').value = 'Produit E2E Buffy';
    document.getElementById('f-price').value = '5000';
    document.getElementById('f-stock').value = '3';
    document.getElementById('f-cat').value = 'mode';
  });

  // Image via canvas
  await page.evaluate(() => new Promise(resolve => {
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
      setTimeout(resolve, 600);
    }, 'image/png');
  }));

  // Lancer saveProduct directement (on capture le retour)
  const result = await page.evaluate(async () => {
    window.__trace.push('=== saveProduct() lancé ===');
    try {
      await saveProduct();
      window.__trace.push('=== saveProduct() terminé ===');
    } catch (err) {
      window.__trace.push('=== saveProduct() EXCEPTION: ' + err.message + ' ===');
    }
    return {
      trace: window.__trace,
      toast: document.getElementById('toast-msg').textContent,
      modalOpen: document.getElementById('modal').classList.contains('open'),
      ls: localStorage.getItem('nadia_products'),
      uploadStatus: document.getElementById('upload-status').textContent
    };
  });

  console.log('=== TRACE ===');
  result.trace.forEach(t => console.log('  ' + t));
  console.log('=== ÉTAT ===');
  console.log('toast:', result.toast);
  console.log('modalOpen:', result.modalOpen);
  console.log('uploadStatus:', result.uploadStatus);
  console.log('localStorage nadia_products:', result.ls ? result.ls.slice(0, 200) : '(null)');

  console.log('=== LOGS CONSOLE ===');
  logs.forEach(l => console.log(l));

  await browser.close();
  process.exit(0);
})().catch(e => { console.error('CRASH:', e.message); process.exit(1); });
