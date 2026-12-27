// Jeu « La serrure » : tourner la clef jusqu'à la bonne position et la tenir, trois fois. Pendant ce temps, le soldat arrive. S'il touche le joueur, un ressort se referme.
const TENIR = 650, ECART = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
export function serrure(Z, { dire, bat, ressort, rate, fini }) {
  let zones = [11, 9, 7], temps = 45000, angle = 0, n = 0, cible, appui = null, depuis = 0, pouls = 0, court = 0, avant = Date.now(), parti = 0, muet = 0;
  const tire = () => { do cible = Math.random() * 360; while (ECART(cible, angle) < 80); }; tire();
  Z.innerHTML = `<div class="alertes" aria-hidden="true"><i></i><i></i><i></i></div><div class="cadran" tabindex="0" role="slider" aria-label="Clef" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0"><svg viewBox="-150 -150 300 300"><circle r="144" fill="#1b2429" stroke="#56636a" stroke-width="4"/>
    ${[...Array(24)].map((_, i) => `<path d="M0-136V-${i % 6 ? 126 : 116}" stroke="#7d868a" stroke-width="3" transform="rotate(${i * 15})"/>`).join('')}<circle class="halo" r="98" fill="#f2b90f" opacity="0"/><circle r="30" fill="#070b0d"/><g class="tige" fill="none" stroke="#f2b90f" stroke-width="15" stroke-linejoin="round"><path d="M0 34V-20"/><rect x="-33" y="-90" width="66" height="66"/></g></svg></div>
    <div class="poursuite" aria-hidden="true"><i><svg viewBox="-22 -46 44 48"><path d="M-9 0l2-26q7-7 14 0l2 26z" fill="#a8452f"/><circle cy="-32" r="7" fill="#c49a75"/><path d="M-9-33q0-11 9-12 9 1 9 12z" fill="#93a0a5"/><path d="M8-20l13-9" stroke="#e6ecee" stroke-width="3"/></svg></i><b>Toi</b></div>`;
  const C = Z.querySelector('.cadran'), tige = Z.querySelector('.tige'), halo = Z.querySelector('.halo'), S = Z.querySelector('.poursuite i'), R = Z.querySelectorAll('.alertes i');
  const pose = a => { angle = (a % 360 + 360) % 360; tige.setAttribute('transform', `rotate(${angle})`); C.setAttribute('aria-valuenow', Math.round(angle) % 360); parti = 1; };
  const dir = e => { const r = C.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  C.onpointerdown = e => { e.preventDefault(); C.focus({ preventScroll: true }); appui = dir(e); try { C.setPointerCapture(e.pointerId); } catch (x) { /* pointeur déjà levé */ } };
  C.onpointermove = e => { if (appui === null) return; const d = dir(e); pose(angle + ((d - appui + 540) % 360 - 180)); appui = d; };
  C.onpointerup = C.onpointercancel = () => { appui = null; };
  C.onkeydown = e => { const s = { ArrowRight: 4, ArrowUp: 4, ArrowLeft: -4, ArrowDown: -4 }[e.key]; if (s) { e.preventDefault(); pose(angle + s); } };
  const tour = setInterval(() => {
    if (!C.isConnected) return clearInterval(tour);
    const t = Date.now(), d = ECART(angle, cible), dedans = d <= zones[n]; if (parti) court = Math.min(1, court + Math.min(200, t - avant) / temps); avant = t;
    S.style.left = `calc(${court * 100}% - ${court * 80}px)`; halo.setAttribute('opacity', (Math.max(0, 1 - d / 90) * .55).toFixed(2));
    if (court >= 1) { court = 0; depuis = 0; if (n) R[--n].classList.remove('ok'); tire(); muet = t + 2200; return rate(n); }
    if (!parti || (appui === null && document.activeElement !== C)) { depuis = 0; return; }
    if (!dedans) { depuis = 0; if (t > muet) dire(d < 30 ? 'Tu brûles !' : d < 75 ? 'Tu chauffes…' : 'Froid.'); if (appui !== null && d < 75 && t - pouls > 90 + d * 6) { pouls = t; bat(12); } return; }
    if (!depuis) { depuis = t; bat(45); dire('Là ! Ne bouge plus.'); }
    if (t - depuis < TENIR) return;
    R[n].classList.add('ok'); n++; depuis = 0; muet = t + 1600;
    if (n < 3) { tire(); return ressort(n); }
    clearInterval(tour); C.onpointermove = C.onkeydown = null; tige.setAttribute('transform', 'rotate(90)'); Z.querySelector('.poursuite').remove(); fini();
  }, 50);
  return { eclaire: () => { zones = [22, 20, 18]; temps = 90000; court = 0; } };
}
