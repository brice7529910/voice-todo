// La lanterne au doigt, en vrai : la lumière est au-dessus du doigt, l'ombre bouge toujours (même animations réduites), et on l'attrape en la suivant, sans lever le doigt.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
(async () => { const W = path.join(__dirname, '../www-v2'), T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };
 const srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[path.extname(f)] || ''); r.end(fs.readFileSync(f)); }).listen(0), b = await chromium.launch();
 const joue = async reducedMotion => {
  const c = await b.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, reducedMotion }), p = await c.newPage(), s = await c.newCDPSession(p), err = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(() => localStorage.setItem('kertizi-concarneau-v2', JSON.stringify({ ecran: 'jeu', lieu: 1, pas: 4 }))); await p.goto(`http://localhost:${srv.address().port}/`); await p.getByRole('button', { name: /^Reprendre/ }).click(); await p.waitForSelector('.lant'); await p.waitForTimeout(700);
  // Où poser le doigt pour que la lumière soit sur l'ombre ; et où elle est vraiment.
  const vise = () => p.evaluate(() => { const m = document.querySelector('.lombre g').getAttribute('transform').match(/\((\S+) (\S+)\)/), r = document.querySelector('.lant').getBoundingClientRect(); return { x: r.left + m[1] / 390 * r.width, y: r.top + (m[2] - 22 + 78) / 500 * r.height, ox: m[1] }; });
  const doigt = (type, v) => s.send('Input.dispatchTouchEvent', { type, touchPoints: v ? [{ x: v.x, y: v.y }] : [] }), dit = () => p.locator('#dit').innerText();
  const xs = new Set(); let v = await vise(); await doigt('touchStart', v);
  const ecart = await p.evaluate(y => { const h = document.querySelector('.lhalo').getBoundingClientRect(); return y - h.bottom; }, v.y); assert.ok(ecart > 15, 'le doigt cache la lumière : ' + ecart);
  for (let i = 0; i < 150 && !/ouverte/.test(await dit()); i++) { v = await vise(); xs.add(v.ox); await doigt('touchMove', v); await p.waitForTimeout(40); if (i === 8 && process.argv[2] && reducedMotion !== 'reduce') await p.screenshot({ path: process.argv[2] }); }
  await doigt('touchEnd'); assert.match(await dit(), /ouverte/); assert.ok(xs.size > 10, 'l’ombre ne bouge pas'); assert.deepEqual(err, []); await p.getByRole('button', { name: 'Continuer' }).waitFor(); await c.close();
 };
 await Promise.all([joue('no-preference'), joue('reduce')]); console.log('v2 : ombre suivie au doigt, avec et sans animations'); await b.close(); srv.close(); })().catch(e => { console.error(e); process.exit(1); });
