// Version 2, neuf premiers lieux, joué au clic. node tests/v2.js [dossier de captures]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www-v2'), cap = process.argv[2];
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.jpg': 'image/jpeg', '.wav': 'audio/wav' };
// Les voisins : une seule porte possible avec les trois témoignages, plusieurs dès qu'on en retire un.
{ const L = [1, 2, 4, 5, 7], T = [i => i > 3, i => [5, 7, 2].includes(i), i => i !== 7], n = t => L.filter(i => t.every(f => f(i)));
  assert.deepEqual(n(T), [5]); for (const f of T) assert.ok(n(T.filter(g => g !== f)).length > 1, 'témoignage inutile'); }
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[path.extname(f)] || ''); r.end(fs.readFileSync(f)); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' }), err = [];
  p.setDefaultTimeout(5000); p.on('pageerror', e => err.push(e.message)); p.on('response', r => r.status() >= 400 && !/favicon/.test(r.url()) && err.push(r.url()));
  await p.clock.install(); await p.goto(`http://localhost:${srv.address().port}/`);
  // Le nom d'une étape est aussi une classe CSS : aucun autre élément ne doit la reprendre (sauf « cherche », voulue).
  const types = [...fs.readFileSync(path.join(W, 'jeu.js'), 'utf8').match(/const GESTE = \{([^}]*)\}/)[1].matchAll(/(\w+):/g)].map(m => m[1]); assert.ok(types.length > 12);
  const css = fs.readFileSync(path.join(W, 'style.css'), 'utf8'); assert.deepEqual(types.filter(t => t !== 'cherche' && new RegExp('\\.' + t + '(?![\\w-])').test(css)), []);
  let n = 0; const vu = async () => { await p.waitForTimeout(80); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'déborde'); if (cap) await p.screenshot({ path: path.join(cap, String(++n).padStart(3, '0') + '.png'), fullPage: true }); };
  const clic = async t => { await vu(); await p.getByRole('button', { name: t, exact: true }).click(); }, texte = () => p.locator('#app').innerText();
  await clic('Retrouve-le'); await clic('Raconte'); assert.match(await texte(), /janvier 1576/); for (let i = 0; i < 5; i++) await clic('Continuer');
  await clic('Je t’aide'); await clic('J’y suis');
  // Pas d'aide avant une minute, puis une deuxième plus tard.
  assert.ok(await p.locator('[data-a=aide]').isDisabled()); await p.clock.runFor(61000); await clic('Un coup de pouce'); assert.match(await texte(), /presque blanc/); assert.ok(await p.locator('[data-a=aide]').isDisabled());
  await clic('J’ai trouvé'); await p.locator('[data-a="choix:0"]').click(); assert.match(await texte(), /Lève encore la tête/); await vu();
  await p.locator('[data-a=maison]').click(); await vu(); await p.locator('[data-a="choix:2"]').click(); assert.match(await texte(), /EFFACÉ/i);
  await clic('Continuer'); await clic('Ramasser une lettre');
  // La lettre ne montre pas la réponse : aucune initiale mise en avant.
  assert.equal(await p.locator('.papier b, .papier strong, .papier span').count(), 0); await vu();
  const tape = async m => { for (const l of m) await p.locator('.lettres button:not(:disabled)', { hasText: l }).first().click(); };
  await tape('MOTS'); assert.match(await texte(), /Relis la dernière phrase/); await vu(); await tape('RUSE'); assert.match(await texte(), /piège/);
  await p.reload(); assert.match(await texte(), /mot de passe/); await tape('RUSE'); await clic('Continuer');
  const o = p.locator('.ombres button'); assert.equal(await o.count(), 6); await vu(); for (let i = 0; i < 6; i++) await o.nth(i).click(); assert.equal(await p.locator('.ombres [aria-pressed=true]').count(), 6); await p.waitForTimeout(50); await p.clock.runFor(1500); await p.waitForTimeout(900); await clic('Continuer'); await clic('J’arrive');
  // Deuxième lieu : le mot lu sur le cadran, puis l'ombre suivie à la lanterne.
  await clic('Je la vois'); await clic('Je l’ai'); await tape('TABLE'); assert.match(await texte(), /jusqu’au dernier mot/); await tape('OMBRE'); assert.match(await texte(), /1853/); await clic('Continuer'); await clic('Prendre la lanterne'); await vu();
  const tap = async (x, y) => { const r = await p.locator('.lant').boundingBox(); await p.mouse.move(r.x + x / 390 * r.width, r.y + y / 500 * r.height); await p.mouse.down(); await p.mouse.up(); };
  await p.locator('.lnoir').waitFor(); await tap(262, 356); assert.ok(!/Des clefs/.test(await texte()), 'dans l’ordre'); await tap(292, 136); assert.match(await texte(), /Entre les maisons/); await vu();
  // Un garde éclairé trop longtemps se réveille : on perd une étape.
  await tap(214, 246); for (let i = 0; i < 40 && !/réveillé/.test(await texte()); i++) await p.clock.runFor(50); assert.match(await texte(), /réveillé/); await vu(); await tap(112, 246); assert.ok(!/sans bruit/.test(await texte())); await tap(292, 136); assert.match(await texte(), /Entre les maisons/);
  await tap(20, 200); await p.clock.runFor(61000); await p.getByRole('button', { name: 'Un coup de pouce' }).click(); assert.match(await texte(), /va et vient/); await p.clock.runFor(61000); await p.getByRole('button', { name: 'Un coup de pouce' }).click(); await vu();
  await tap(112, 246); await tap(262, 356); assert.match(await texte(), /Des clefs/); await tap(196, 440); assert.match(await texte(), /Il l’a ouverte/); await clic('Continuer');
  assert.equal(await p.locator('.ombres [aria-pressed=true]').count(), 6); await clic('Continuer'); await p.reload(); assert.match(await texte(), /défendre la ville/); await clic('J’y vais');
  // Troisième lieu : la forme des poutres, puis le face-à-face avec le capitaine.
  await clic('J’y suis'); await clic('Je les vois'); await p.locator('[data-a="choix:0"]').click(); assert.match(await texte(), /juste en dessous/); await vu(); await p.locator('[data-a="choix:1"]').click(); assert.match(await texte(), /qui ment/i); await clic('Continuer');
  await vu(); assert.equal(await p.locator('[data-a=ment]').count(), 0); await p.locator('[data-a="demande:0"]').click(); await p.locator('[data-a="demande:1"]').click(); assert.match(await texte(), /Dix de mes soldats/); assert.equal(await p.locator('[data-a=ment]').count(), 0); await p.locator('[data-a="demande:2"]').click(); await clic('Il ment !');
  // Une mauvaise paire ne dit pas laquelle des deux moitiés est fausse ; l'aide attend une minute.
  assert.ok(await p.locator('[data-a=aide]').isDisabled()); await vu();
  for (const [x, y] of [[0, 1], [1, 0], [1, 2], [2, 2]]) { await p.locator(`[data-a="phrase:${x}"]`).click(); await p.locator(`[data-a="preuve:${y}"]`).click(); assert.match(await texte(), /ne contredit pas/); } await vu();
  await p.clock.runFor(61000); await p.locator('[data-a=aide]').click(); assert.match(await texte(), /ne ment pas sur son voyage/);
  await p.locator('[data-a="phrase:0"]').click(); await p.locator('[data-a=autre]').click(); await p.locator('[data-a="phrase:1"]').click(); await vu(); await p.locator('[data-a="preuve:1"]').click(); assert.match(await texte(), /Un seul homme\. Oui/); await clic('Continuer');
  await p.getByText('Défi pour les parents').click(); await p.getByText('Réponse').click(); await clic('Continuer'); assert.match(await texte(), /cloué les portes/); assert.match(await texte(), /gratuite/); await clic('Je continue');
  // Quatrième lieu : la statue, les trois voisins, puis le marchand.
  await clic('J’y suis'); await clic('Je l’ai trouvé'); await p.locator('[data-a="choix:0"]').click(); assert.match(await texte(), /encore sa main/); await vu(); await p.locator('[data-a="choix:2"]').click(); assert.match(await texte(), /1954/); await clic('Continuer'); await clic('Écouter les voisins'); await vu();
  const cloue = async l => { for (const i of l) await p.locator(`[data-a="cloue:${i}"]`).click(); };
  assert.equal(await p.locator('.rue button:disabled').count(), 3); await cloue([1, 2, 4, 5]); assert.match(await texte(), /pas d’accord/); assert.equal(await p.locator('.rue [aria-pressed=true]').count(), 0); await vu();
  await cloue([1]); await cloue([1]); assert.equal(await p.locator('.rue [aria-pressed=true]').count(), 0); await cloue([1, 2, 4]); await vu(); await cloue([7]); assert.match(await texte(), /porte du marchand/i); await clic('Continuer');
  for (const i of [0, 1, 2]) await p.locator(`[data-a="demande:${i}"]`).click(); await clic('Il ment !'); await p.locator('[data-a="phrase:2"]').click(); await p.locator('[data-a="preuve:2"]').click(); assert.match(await texte(), /ne contredit pas/); await p.locator('[data-a="phrase:1"]').click(); await vu(); await p.locator('[data-a="preuve:2"]').click(); assert.match(await texte(), /je ne te dirai pas qui/); await clic('Continuer');
  await clic('Continuer'); assert.match(await texte(), /si c’était un ennemi/i); await clic('J’y vais');
  // Cinquième lieu : quatre animaux, le code des cloches, puis La Vigne qui ment deux fois.
  await clic('J’y suis'); await clic('Je les ai tous'); const coche = async l => { for (const i of l) await p.locator(`[data-a="coche:${i}"]`).click(); };
  await coche([0, 2, 4]); await clic('Valider'); assert.match(await texte(), /Refais le tour/); await coche([1, 6]); await clic('Valider'); assert.match(await texte(), /Refais le tour/); await coche([1]); await clic('Valider'); assert.match(await texte(), /pas avalé/i); await clic('Continuer'); await clic('Écouter les cloches');
  const L = l => p.locator(`.grille [data-l="${l}"]`).click();
  // Les coups allumés à l'écran donnent bien la lettre : E = 1 gros, 5 petits.
  await p.evaluate(() => { window.coups = [0, 0]; new MutationObserver(m => m.forEach(x => { if (x.target.classList.contains('sonne')) window.coups[+x.target.classList.contains('petite')]++; })).observe(document.querySelector('.sonnerie'), { subtree: true, attributes: true, attributeFilter: ['class'] }); });
  await p.getByRole('button', { name: 'Écouter' }).click(); await p.waitForTimeout(300); for (let i = 0; i < 60; i++) { await p.clock.runFor(100); if ((await p.evaluate(() => window.coups[1])) === 5) break; } await p.clock.runFor(1500); assert.deepEqual(await p.evaluate(() => window.coups), [1, 5]);
  await L('F'); assert.match(await texte(), /sans te presser/); await vu(); for (const l of 'ECH') await L(l); await p.clock.runFor(61000); await p.locator('[data-a=aide]').click(); assert.match(await texte(), /Pas de son/); await p.clock.runFor(61000); await p.locator('[data-a=aide]').click(); assert.equal(await p.locator('.montre').innerText(), 'E'); await vu(); for (const l of 'ELLE') await L(l); assert.match(await texte(), /fabriquaient des échelles/); await clic('Continuer');
  for (const i of [0, 1, 2, 3]) await p.locator(`[data-a="demande:${i}"]`).click(); assert.match(await texte(), /ment deux fois/); await clic('Il ment !');
  const paire = async (x, y) => { await p.locator(`[data-a="phrase:${x}"]`).click(); await p.locator(`[data-a="preuve:${y}"]`).click(); };
  await paire(3, 0); assert.match(await texte(), /ne contredit pas/); await paire(2, 1); assert.match(await texte(), /encore une fois/); assert.ok(await p.locator('[data-a="phrase:2"]').isDisabled()); await vu(); await paire(1, 3); assert.match(await texte(), /Des centaines, oui/); await clic('Continuer');
  await clic('Continuer'); assert.match(await texte(), /couru vers la porte/i); await clic('J’y vais');
  // Sixième lieu : la gargouille, les quatre alertes de la garde, puis le soldat.
  await clic('J’y suis'); await clic('J’ai trouvé'); await p.locator('[data-a="choix:0"]').click(); assert.match(await texte(), /sous le toit/); await vu(); await p.locator('[data-a="choix:1"]').click(); assert.match(await texte(), /53 tonneaux/); await clic('Continuer'); await clic('Monter la garde');
  await p.evaluate(() => { window.feux = []; new MutationObserver(m => m.forEach(x => { if (x.target.dataset.t && x.target.classList.contains('allume') && !document.getElementById('garde').dataset.pret) window.feux.push(+x.target.dataset.t); })).observe(document.querySelector('.tours'), { subtree: true, attributes: true, attributeFilter: ['class'] }); });
  const alerte = async n => { for (let i = 0; i < 80; i++) { if ((await p.locator('#garde').getAttribute('data-pret')) === String(n)) return p.evaluate(() => window.feux.splice(0)); await p.clock.runFor(100); await p.waitForTimeout(5); } assert.fail('alerte ' + n); };
  const tours = async l => { for (const t of l) { await p.locator(`[data-t="${t}"]`).click(); await p.clock.runFor(250); } };
  await p.getByRole('button', { name: 'Monter au poste' }).click(); let f = await alerte(0); assert.equal(f.length, 3); await tours([(f[0] + 1) % 4]); assert.match(await texte(), /mauvais côté/); await p.evaluate(() => { window.feux = []; });
  for (const [i, l] of [3, 4, 5, 6].entries()) { f = await alerte(i); assert.equal(f.length, l); if (i === 2) await vu(); await p.evaluate(() => { document.getElementById('garde').dataset.pret = 'x'; }); await tours(f); await p.evaluate(() => { window.feux = []; }); }
  assert.match(await texte(), /miettes de pain/); await clic('Continuer');
  for (const i of [0, 1, 2, 3]) await p.locator(`[data-a="demande:${i}"]`).click(); await clic('Il ment !'); await paire(2, 1); assert.match(await texte(), /ne contredit pas/); await paire(1, 1); await paire(2, 3); assert.match(await texte(), /avec un panier/); await clic('Continuer');
  await clic('Continuer'); assert.match(await texte(), /les échelles/i); await clic('J’y vais');
  // Septième lieu : la pile, les mots cachés (au toucher puis en glissant), et le capitaine écarté.
  await clic('J’y suis'); await clic('J’ai compté'); const plus = async (n, d = 1) => { for (let i = 0; i < n; i++) await p.locator(`[data-a="pile:${d}"]`).click(); };
  await clic('Valider'); assert.match(await texte(), /Trop court/); await plus(9); await clic('Valider'); assert.match(await texte(), /Trop haut/); await vu(); await plus(5, -1); await clic('Valider'); assert.match(await texte(), /8 à 10 mètres/); await clic('Continuer'); await clic('Alors, qui a ouvert ?');
  const jl = await p.evaluate(async () => { const m = await import('./lettres.js'), g = [...document.querySelectorAll('[data-i]')].map(b => b.textContent).join(''), G = m.GRILLES.find(x => x.g === g);
    // Dans chaque grille, les lettres jamais utilisées donnent le mot de la fin, et chaque mot n'apparaît qu'une fois.
    const ok = m.GRILLES.every(x => { const l = x.mots.map(w => m.place(x.g, w)); const une = (w, i = 0, n = 0) => { for (; i < 49; i++) for (const s of [1, 7]) if ((s > 1 || i % 7 + w.length <= 7) && [...w].every((c, j) => x.g[i + j * s] === c)) n++; return n === 1; }; return x.mots.length === 9 && x.mots.every(w => une(w)) && [...x.g].filter((_, i) => !l.flat().includes(i)).join('') === m.RESTE; });
    return { ok, l: G.mots.map(w => m.place(g, w)) }; });
  assert.ok(jl.ok); const TL = i => p.locator(`[data-i="${i}"]`); await TL(jl.l[1][0]).click(); await TL(jl.l[1][1]).click(); assert.match(await texte(), /pas dans la liste/);
  for (const [n, l] of jl.l.entries()) { if (n % 2) { await TL(l[0]).click(); await TL(l.at(-1)).click(); } else { const x = await TL(l[0]).boundingBox(), y = await TL(l.at(-1)).boundingBox(); await p.mouse.move(x.x + 20, x.y + 20); await p.mouse.down(); await p.mouse.move(y.x + 20, y.y + 20, { steps: 4 }); await p.mouse.up(); } assert.equal(await p.locator('.mots .ok').count(), n + 1); if (n === 2) { await p.clock.runFor(61000); await p.locator('[data-a=aide]').click(); await p.clock.runFor(61000); await p.locator('[data-a=aide]').click(); assert.equal(await p.locator('.montre').count(), 2); await vu(); } }
  assert.equal((await p.locator('.tableau .reste').allInnerTexts()).join(''), 'DEDANS'); assert.match(await texte(), /ouverte de l’intérieur/); await vu(); await clic('Continuer');
  await p.getByRole('button', { name: 'Garde' }).click(); assert.match(await texte(), /Un seul t’a dit/); await vu(); await p.getByRole('button', { name: 'Capitaine' }).click(); assert.match(await texte(), /Il en reste cinq/i); assert.equal(await p.locator('.ecarte').count(), 1);
  await clic('Continuer'); assert.match(await texte(), /se vante/i); await clic('Je vais le voir');
  // Huitième lieu : la pente, le bateau contre le vent, le domestique, puis deux candidats écartés.
  await clic('J’y suis'); await clic('J’ai trouvé'); await p.locator('[data-a="choix:0"]').click(); assert.match(await texte(), /Sans descendre/); await vu(); await p.locator('[data-a="choix:2"]').click(); assert.match(await texte(), /porte du Passage/i); await clic('Continuer'); await clic('Prendre la barre');
  // Les trois cartes : neuf coups au plus court, donc après le 22 janvier, et jamais d'impasse.
  const mer = await p.evaluate(async () => { const m = await import('./bateau.js'); const ok = m.CARTES.length === 3 && m.CARTES.every(c => { const d = c.indexOf('D'), P = c.indexOf('P'), vu = new Set([d]), f = [d]; while (f.length) for (const x of m.coups(c, f.shift())) if (!x.choc && !vu.has(x.j)) { vu.add(x.j); if (x.j !== P) f.push(x.j); } return m.chemin(c, d).length === 9 && [...vu].every(a => a === P || m.chemin(c, a)); });
    const r = [...document.querySelectorAll('.mer [data-i]')].map((b, i) => (/rocher/.test(b.getAttribute('aria-label')) ? 'r' : /la ville/.test(b.getAttribute('aria-label')) ? 'P' : '.')).join(''), c = m.CARTES.find(x => [...x].every((l, i) => (l === '#') === (r[i] === 'r') && (l === 'P') === (r[i] === 'P')));
    // Parcours de test : on va jusqu'à un point d'où le vent jette sur un rocher.
    let a = c.indexOf('D'); const route = [a]; for (const i of m.chemin(c, a)) { const s = m.coups(c, a).find(x => x.i === i); a = s.j; route.push(a); } const k = route.findIndex(x => m.coups(c, x).some(y => y.choc)); return { ok, chemin: m.chemin(c, c.indexOf('D')), k, choc: k < 0 ? -1 : m.coups(c, route[k]).find(y => y.choc).i }; });
  assert.ok(mer.ok); assert.ok(mer.k >= 0); const vogue = async i => { await p.locator(`.mer [data-i="${i}"]`).click(); await p.clock.runFor(900); await p.waitForTimeout(20); };
  for (const [n, i] of mer.chemin.entries()) { if (n === mer.k) { await vogue(mer.choc); assert.match(await texte(), /jeté sur un rocher/); await vu(); } if (n === 5) { await p.clock.runFor(61000); await p.locator('[data-a=aide]').click(); await p.clock.runFor(61000); await p.locator('[data-a=aide]').click(); assert.equal(await p.locator('.mer .montre').getAttribute('data-i'), String(i)); await vu(); } await vogue(i); }
  assert.match(await texte(), /trop tard/i); assert.match(await p.locator('.journal b').innerText(), /2[34] janvier/); await vu(); await clic('Continuer');
  for (const i of [0, 1, 2, 3]) await p.locator(`[data-a="demande:${i}"]`).click(); await clic('Il ment !'); await paire(3, 0); assert.match(await texte(), /ne contredit pas/); await paire(0, 1); await paire(2, 2); assert.match(await texte(), /racheter ma vie/); await clic('Continuer');
  await coche([1]); await clic('Valider'); assert.match(await texte(), /dans le foin/); await coche([3]); await vu(); await clic('Valider'); assert.match(await texte(), /Il en reste trois/i); assert.equal(await p.locator('.ecarte').count(), 3);
  await clic('Continuer'); assert.match(await texte(), /étaient les clefs/i); await clic('J’y vais');
  // Neuvième lieu : le puits, les trois nœuds, puis la servante, confondue deux fois par la même preuve.
  await clic('J’y suis'); await clic('J’ai trouvé'); await p.locator('[data-a="choix:2"]').click(); assert.match(await texte(), /de près/); await vu(); await p.locator('[data-a="choix:1"]').click(); assert.match(await texte(), /Kériolet/); await clic('Continuer'); await clic('Entrer sans bruit'); await vu();
  const M = await p.locator('#noeuds .k').boundingBox(), lit = p.locator('.br'), etat = () => lit.getAttribute('data-e'); await p.mouse.move(M.x + 60, M.y + 30);
  await p.mouse.down(); for (let i = 0; i < 160 && !/ouvert un œil/.test(await texte()); i++) await p.clock.runFor(80); assert.match(await texte(), /ouvert un œil/); assert.equal(await p.locator('#noeuds .ok').count(), 0); await vu(); await p.mouse.up();
  let bas = 0; for (let i = 0; i < 900 && !(await p.getByRole('button', { name: 'Continuer' }).count()); i++) { const r = (await etat()) === 'ronfle'; if (r && !bas) { await p.mouse.down(); bas = 1; } else if (!r && bas) { await p.mouse.up(); bas = 0; } await p.clock.runFor(120); }
  await p.mouse.up(); assert.equal(await p.locator('#noeuds .ok').count(), 3); assert.match(await texte(), /assommé/); await vu(); await clic('Continuer');
  for (const i of [0, 1, 2, 3]) await p.locator(`[data-a="demande:${i}"]`).click(); await clic('Elle ment !'); await paire(3, 2); assert.match(await texte(), /ne contredit pas/); await paire(1, 0); assert.match(await texte(), /encore une fois/); await paire(2, 0); assert.match(await texte(), /protéger/); await clic('Continuer');
  await clic('Continuer'); assert.match(await texte(), /que la porte/i); await clic('J’y retourne'); assert.match(await texte(), /Reviens à la porte/i); // La suite : tests/v2-fin.js
  assert.deepEqual(err, []); await b.close(); srv.close(); console.log('v2 : neuf lieux OK');
})().catch(e => { console.error(e); process.exit(1); });
