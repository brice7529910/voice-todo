// Jeu « La lanterne » : la ville vue du poste de guet, dans le noir. Le doigt déplace la lumière. On suit l'ombre jusqu'à la porte.
// Au doigt, la lumière se met au-dessus : le doigt ne cache rien. L'ombre est prise quand on la garde éclairée, sans la toucher.
// L'ombre va et vient dans sa rue. Un garde éclairé trop longtemps se réveille, et l'ombre recule d'une étape.
const L = 390, H = 500, COURS = [[292, 158], [112, 268], [262, 378], [196, 462]], RAYON = 46, REVEIL = 900, PRISE = 800, HAUT = 78, TOUR = 2 * Math.PI * 40;
const maison = (x, y, w, h, c) => `<path d="M${x} ${y}v-${h}l${w / 2}-${w * .5} ${w / 2} ${w * .5}v${h}z" fill="${c}"/><path d="M${x - 5} ${y - h + 4}l${w / 2 + 5}-${w * .5 + 6} ${w / 2 + 5} ${w * .5 + 6}" fill="none" stroke="#2a3438" stroke-width="7" stroke-linejoin="round"/><path d="M${x + w * .36} ${y}v-${h * .5}h${w * .28}v${h * .5}z" fill="#3a2716"/><path d="M${x + w * .36} ${y - h * .85}h${w * .28}v${h * .2}h-${w * .28}z" fill="#20282b"/>`;
const rang = (y, l, t) => l.map(([x, w, h], i) => maison(x, y, w, h, t[i % t.length])).join('');
const coureur = '<path d="M-3-34q9-3 12 5l3 13-14 4-9-8q1-10 8-14z"/><circle cx="6" cy="-41" r="7"/><path d="M-2-50q9-7 16 2l1 9q-5-5-10-4-3 7-10 7 0-9 3-14z"/><path d="M2-14l-9 8-9 3M4-15l8 6-2 11M8-30l12 7 7-3M-5-28l-10 6-3 7" fill="none" stroke="#050709" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
const clefs = '<g fill="none" stroke="#f2b90f" stroke-width="2.4"><circle cx="30" cy="-24" r="4"/><path d="M29-20l-2 9M32-20l3 9M27-11h-4M35-11h4"/></g>';
const garde = '<path d="M-9 0l2-26q7-7 14 0l2 26z" fill="#6d3f2a"/><circle cy="-32" r="7" fill="#c49a75"/><path d="M-9-33q0-11 9-12 9 1 9 12z" fill="#93a0a5"/><path d="M14 2v-54" stroke="#7a5a36" stroke-width="3"/><path d="M14-62l4 11h-8z" fill="#cfd8db"/>';
const AUTRES = {
  chat: [66, 66, '<path d="M-10 0q-2-15 8-16l2-7 5 5 5-5 1 9q4 7-2 14z" fill="#0c1012"/><circle cx="3" cy="-14" r="1.6" fill="#f2b90f"/><circle cx="8" cy="-14" r="1.6" fill="#f2b90f"/>', 'Un chat. Pas lui.'],
  dormeur: [214, 268, `<g transform="rotate(9)">${garde}</g><text x="-20" y="-46" font-size="16" font-weight="700" font-family="sans-serif" fill="#e6ecee">Zz</text>`, 'Un cavalier de garde. Il dort debout.'],
  mur: [118, 440, garde, 'Un cavalier, sur le mur. Il surveille dehors, pas dedans.'],
  veilleur: [346, 378, garde, ''],
  tonneau: [150, 158, '<path d="M-11 0q-5-13 0-26h22q5 13 0 26z" fill="#7d5530"/><path d="M-13-7h26M-13-19h26" stroke="#b9a06a" stroke-width="3"/>', 'Un tonneau.'],
};
export const scene = () => `<path d="M0 0h${L}v${H}H0z" fill="#46525a"/><path d="M0 128h${L}v44H0zM0 238h${L}v44H0zM0 348h${L}v52H0z" fill="#8d7d62"/>
  ${rang(130, [[8, 62, 40], [82, 58, 48], [152, 66, 38], [232, 56, 50], [302, 70, 42]], ['#a89a7e', '#94876f', '#b3a689'])}${rang(240, [[-14, 66, 40], [64, 60, 46], [140, 64, 38], [216, 62, 48], [296, 74, 40]], ['#9b8e74', '#b0a285', '#8f8269'])}${rang(350, [[20, 64, 42], [98, 66, 38], [176, 58, 48], [248, 66, 40], [326, 60, 46]], ['#b0a285', '#94876f', '#a89a7e'])}
  <path d="M0 412h${L}v88H0z" fill="#7b7565"/>${[...Array(5)].map((_, j) => `<path d="M0 ${428 + j * 16}h${L}" stroke="#565144" stroke-width="2"/>`).join('')}${[...Array(13)].map((_, i) => `<path d="M${i * 31 + 2} 412v-12h18v12z" fill="#7b7565"/>`).join('')}<path d="M158 500v-54q0-34 38-34t38 34v54z" fill="#1a130c"/><path d="M158 500v-54q0-34 38-34t38 34v54" fill="none" stroke="#b3a689" stroke-width="7"/>`;

export function lanterne(Z, { fini, dire, pas, reveil }) {
  Z.innerHTML = `<svg class="lant" viewBox="0 0 ${L} ${H}" role="group" aria-label="La ville, la nuit, vue d’en haut"><defs><radialGradient id="lh"><stop offset=".5" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="lm" maskUnits="userSpaceOnUse" x="0" y="0" width="${L}" height="${H}"><path d="M0 0h${L}v${H}H0z" fill="#fff"/><g class="ltraces"></g><circle class="lrond" r="${RAYON}" fill="url(#lh)"/></mask></defs>${scene()}
    ${Object.entries(AUTRES).map(([k, [x, y, d]]) => `<g data-l="${k}" transform="translate(${x} ${y})">${d}</g>`).join('')}<path class="lchemin" fill="none" stroke="#f2b90f" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/><g class="lombre" fill="#050709"></g><path d="M0 0h${L}v${H}H0z" class="lnoir" fill="#04070a" mask="url(#lm)"/><circle class="lhalo" r="${RAYON}" fill="#f2b90f" opacity=".13"/><circle class="lprise" r="40" fill="none" stroke="#f2b90f" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 999"/></svg>`;
  const S = Z.querySelector('svg'), rond = Z.querySelector('.lrond'), halo = Z.querySelector('.lhalo'), ombre = Z.querySelector('.lombre'), chemin = Z.querySelector('.lchemin'), masque = Z.querySelector('.ltraces'), prise = Z.querySelector('.lprise');
  let n = 0, x0 = 70, y0 = 210;
  const place = (x, y) => { x0 = Math.max(0, Math.min(L, x)); y0 = Math.max(0, Math.min(H, y)); for (const c of [rond, halo, prise]) { c.setAttribute('cx', x0); c.setAttribute('cy', y0); } };
  // Amplitude du va-et-vient : l'ombre ne reste pas au même endroit.
  // Elle bouge même si le téléphone réduit les animations : c'est le jeu, pas un décor.
  const GARDES = ['dormeur', 'veilleur', 'mur'], t0 = performance.now(); let ox = 0, vu = 0, avant = t0, tient = 0, appui = 0, dernier;
  const pose = () => { const [x, y] = COURS[n]; if (dernier !== n) { dernier = n; ombre.innerHTML = `<g>${coureur}${n > 1 ? clefs : ''}</g>`; } ombre.firstChild.setAttribute('transform', `translate(${x + ox} ${y}) scale(${n === 1 ? -1 : 1} 1)`); };
  const point = e => { const r = S.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * L, (e.clientY - r.top) / r.height * H]; };
  const pres = (x, y, a, b, d) => Math.hypot(x - a, y - (b - 22)) < d;
  const attrape = () => {
      const [a0, b] = COURS[n], a = a0 + ox; tient = 0;
      masque.insertAdjacentHTML('beforeend', `<circle cx="${a}" cy="${b - 20}" r="40" fill="url(#lh)"/>`); n++;
      chemin.setAttribute('d', COURS.slice(0, n).map(([u, v], i) => `${i ? 'L' : 'M'}${u} ${v + 6}`).join('')); pas(n);
      ox = 0; if (n < COURS.length) pose(); else { S.classList.add('jour'); fini(); }
  };
  const touche = (x, y) => {
    if (n >= COURS.length) return;
    if (pres(x, y, COURS[n][0] + ox, COURS[n][1], 30)) return attrape();
    const k = Object.keys(AUTRES).filter(q => !GARDES.includes(q)).find(q => pres(x, y, AUTRES[q][0], AUTRES[q][1], 30)); if (k) dire(AUTRES[k][3]);
  };
  S.onpointerdown = e => { e.preventDefault(); try { S.setPointerCapture(e.pointerId); } catch (err) { /* pointeur simulé */ } suit(e); };
  const suit = e => { const [x, y] = point(e), souris = e.pointerType === 'mouse'; appui = 1; place(x, souris ? y : y - HAUT); };
  S.onpointermove = e => { if (e.pointerType === 'mouse' || e.buttons) suit(e); };
  S.onpointerup = e => { suit(e); if (e.pointerType === 'mouse') touche(x0, y0); else appui = 0; };
  S.onpointercancel = S.onpointerleave = () => { appui = 0; };
  // Au clavier : flèches pour la lumière, Entrée pour toucher.
  S.tabIndex = 0; S.onkeydown = e => { const d = { ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18] }[e.key]; if (d) { e.preventDefault(); place(x0 + d[0], y0 + d[1]); } else if (e.key === 'Enter') { e.preventDefault(); touche(x0, y0); } };
  place(x0, y0); pose();
  const tour = t => {
    if (!S.isConnected || n >= COURS.length) return;
    const dt = Math.min(60, t - avant); avant = t;
    if (n < COURS.length - 1) { ox = Math.sin((t - t0) / 1100) * 34; pose(); }
    // Le cercle se remplit tant que l'ombre reste dans la lumière, et se vide si on la perd.
    const [a, b] = COURS[n]; tient = appui && pres(x0, y0, a + ox, b, 34) ? tient + dt : Math.max(0, tient - dt * 1.5);
    prise.setAttribute('stroke-dasharray', `${tient ? Math.min(1, tient / PRISE) * TOUR : 0} 999`); prise.setAttribute('opacity', tient ? 1 : 0);
    if (tient > PRISE) { attrape(); prise.setAttribute('opacity', 0); return requestAnimationFrame(tour); }
    const g = GARDES.find(q => pres(x0, y0, AUTRES[q][0], AUTRES[q][1], RAYON * .72));
    vu = g ? vu + dt : 0; halo.setAttribute('fill', g ? '#e0432f' : '#f2b90f'); halo.setAttribute('opacity', g ? .16 + vu / REVEIL * .4 : .13);
    if (vu > REVEIL) { vu = 0; place(20, 24); if (n) { n--; masque.lastElementChild.remove(); chemin.setAttribute('d', COURS.slice(0, n).map(([u, v], i) => `${i ? 'L' : 'M'}${u} ${v + 6}`).join('')); pose(); } reveil(n); }
    requestAnimationFrame(tour);
  };
  requestAnimationFrame(tour);
  return { eclaire: () => { const [x, y] = COURS[Math.min(n, COURS.length - 1)]; place(x + ox, y - 20); } };
}
