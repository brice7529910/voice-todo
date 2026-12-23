// Teste la coque dans Chromium avec le vrai pont Capacitor et un faux Android derrière.
// node tests/coque.js [dossier de captures]   (Playwright requis)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http'), assert = require('assert');
const R = path.join(__dirname, '..'), W = path.join(R, 'www'), KEY = 'porte1576-v1';
const pont = fs.readFileSync(path.join(R, 'node_modules/@capacitor/android/capacitor/src/main/assets/native-bridge.js'), 'utf8');

const faux = `
window.__natif = JSON.parse(sessionStorage.getItem('natif') || '{}'); window.__appels = [];
window.androidBridge = { postMessage(m) {
  const c = JSON.parse(m); if (!c.pluginId) return;
  __appels.push(c.pluginId + '.' + c.methodName);
  if (c.pluginId === 'App' && c.methodName === 'addListener') { (window.__ev ||= {})[c.options.eventName] = c.callbackId; return; }
  let data = {};
  if (c.methodName === 'get') data = { value: __natif[c.options.key] ?? null };
  if (c.methodName === 'set') { __natif[c.options.key] = c.options.value; sessionStorage.setItem('natif', JSON.stringify(__natif)); }
  if (c.methodName === 'speak') window.__dit = c.options;
  setTimeout(() => Capacitor.fromNative({ callbackId: c.callbackId, pluginId: c.pluginId, methodName: c.methodName, success: true, data }), 5);
}};
window.Capacitor = { PluginHeaders: [
  { name: 'App', methods: [{ name: 'addListener' }, { name: 'removeListener' }, { name: 'minimizeApp', rtype: 'promise' }] },
  { name: 'Preferences', methods: ['get','set'].map(name => ({ name, rtype: 'promise' })) },
  { name: 'TextToSpeech', methods: ['speak','stop'].map(name => ({ name, rtype: 'promise' })) } ] };
${pont}
window.__retour = () => Capacitor.fromNative({ callbackId: __ev.backButton, pluginId: 'App', methodName: 'addListener', success: true, save: true, data: { canGoBack: false } });
`;

(async () => {
  const srv = http.createServer((q, r) => {
    const f = path.join(W, q.url === '/' ? 'index.html' : path.basename(q.url));
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.setHeader('Content-Type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html'); r.end(fs.readFileSync(f));
  }).listen(0);
  const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(faux);
  const p = await ctx.newPage(), err = [], dehors = [];
  p.on('pageerror', e => err.push(e.message));
  p.on('request', q => { if (/^https?:/.test(q.url()) && !q.url().startsWith(url)) dehors.push(q.url()); });
  const vue = () => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}').v, KEY);
  const clic = a => p.locator(`[data-a="${a}"]`).first().click();
  const retour = async () => { await p.evaluate(() => __retour()); await p.waitForTimeout(80); };
  const n = m => p.evaluate(x => __appels.filter(y => y === x).length, m);
  const ok = t => console.log('  ok  ' + t);

  await p.goto(url); await p.waitForSelector('.acc h1');
  if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'accueil.png') });
  ok('le jeu démarre');

  await clic('go:mission'); await p.locator('[data-a^="debut:"]').first().click();
  await p.waitForSelector('.ph'); assert.equal(await vue(), 'lieu');
  await p.waitForTimeout(50);
  assert.equal(await p.evaluate(k => __natif[k] === localStorage.getItem(k), KEY), true);
  ok('sauvegarde doublée côté natif');

  // Effets : on triche sur l'état enregistré puis on force un redessin, comme le jeu le fait.
  const simule = (champ, val) => p.evaluate(([k, c, v]) => {
    window.__vib = []; navigator.vibrate = m => { __vib.push(m); return true; };
    const s = JSON.parse(localStorage.getItem(k)); s[c] = v; localStorage.setItem(k, JSON.stringify(s));
    document.getElementById('app').insertAdjacentHTML('beforeend', '<div class="gain"></div>');
    return new Promise(r => setTimeout(() => {
      const x = { vib: __vib.length, eclats: document.querySelectorAll('.eclat').length, rate: document.getElementById('app').classList.contains('rate') };
      document.querySelector('.gain').remove(); r(x);
    }, 60));
  }, [KEY, champ, val]);
  assert.deepEqual(await simule('er', { 0: 1 }), { vib: 1, eclats: 0, rate: true });
  assert.deepEqual(await simule('ok', { 0: 1 }), { vib: 1, eclats: 18, rate: true });
  await p.evaluate(() => document.documentElement.classList.add('calme'));
  assert.equal((await simule('ok', { 0: 1, 1: 1 })).eclats, 0);
  await simule('ok', {});
  ok('effets : clef gagnée, erreur, et rien en mode calme');

  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForSelector('.ph');
  assert.equal(await vue(), 'lieu'); ok('localStorage vidé : partie restaurée au bon écran');

  await clic('dire'); await p.waitForTimeout(80);
  assert.ok((await p.evaluate(() => __dit)).text.length > 20); ok('voix du téléphone appelée');

  const capture = async a => {
    const att = p.waitForEvent('filechooser');
    await p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
    await att; return p.evaluate(() => document.getElementById('file').getAttribute('capture'));
  };
  assert.equal(await capture('pose:equipe'), 'environment');
  assert.equal(await capture('pose:01-entree-large.jpg'), null); ok('appareil photo / galerie selon le bouton');

  await p.evaluate(() => document.getElementById('d').showModal()); await retour();
  assert.equal(await p.evaluate(() => document.getElementById('d').open), false); assert.equal(await vue(), 'lieu');
  await retour(); assert.equal(await vue(), 'carte'); assert.equal(await n('App.minimizeApp'), 0);
  if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'carte.png') });
  await retour(); assert.equal(await n('App.minimizeApp'), 1); ok('bouton Retour : fenêtre, carte, sortie');

  assert.deepEqual(err, []); assert.deepEqual(dehors, []); ok('aucune erreur, aucun appel réseau');
  await b.close(); srv.close(); console.log('Coque : tout est bon');
})().catch(e => { console.error(e); process.exit(1); });
