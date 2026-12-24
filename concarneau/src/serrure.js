// Défi « crocheter la serrure » : tourner la clef, sentir le téléphone vibrer, tenir la bonne position.
const ZONES = [11, 9, 7], TENIR = 650; // tolérance en degrés pour chaque ressort, temps à tenir en ms
const ecart = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);

export function serrure(Z, afficher, gagne, bip, jouer) {
  let angle = 0, n = 0, cible, appui = null, depuis = 0, pouls = 0;
  const tirer = () => { do cible = Math.random() * 360; while (ecart(cible, angle) < 80); };
  tirer();
  afficher(`<div class="se-r" role="img" aria-label="Aucun ressort ouvert sur 3"><i></i><i></i><i></i></div>
    <div class="se-c" tabindex="0" role="slider" aria-label="Clef" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0">
    <svg viewBox="-150 -150 300 300"><circle r="144" fill="#1c2428" stroke="#56636a" stroke-width="4"/>
    ${[...Array(24)].map((_, i) => `<path d="M0-136V-${i % 6 ? 126 : 116}" stroke="#7d868a" stroke-width="3" transform="rotate(${i * 15})"/>`).join('')}
    <circle class="se-h" r="98"/><circle r="30" fill="#070b0d"/>
    <g class="se-k" fill="none" stroke="#f2b90f" stroke-width="15" stroke-linejoin="round"><path d="M0 34V-20"/><rect x="-33" y="-90" width="66" height="66"/></g></svg></div>
    <p class="se-t" role="status">Tourne la clef</p>`);
  const C = Z.querySelector('.se-c'), cle = Z.querySelector('.se-k'), halo = Z.querySelector('.se-h');
  const texte = Z.querySelector('.se-t'), R = Z.querySelector('.se-r');
  const dire = t => { if (texte.textContent !== t) texte.textContent = t; };
  const vibre = m => { try { navigator.vibrate?.(m); } catch (e) {} };
  const poser = a => {
    angle = (a % 360 + 360) % 360;
    cle.setAttribute('transform', `rotate(${angle})`); C.setAttribute('aria-valuenow', Math.round(angle) % 360);
  };
  const dir = e => { const r = C.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  C.onpointerdown = e => { e.preventDefault(); C.focus({ preventScroll: true }); appui = dir(e); try { C.setPointerCapture(e.pointerId); } catch (x) {} };
  C.onpointermove = e => { if (appui === null) return; const d = dir(e); poser(angle + ((d - appui + 540) % 360 - 180)); appui = d; };
  C.onpointerup = C.onpointercancel = () => { appui = null; };
  C.onkeydown = e => {
    const s = { ArrowRight: 4, ArrowUp: 4, ArrowLeft: -4, ArrowDown: -4 }[e.key];
    if (s) { e.preventDefault(); poser(angle + s); }
  };

  const horloge = setInterval(() => {
    if (!Z.open || !C.isConnected) return clearInterval(horloge);
    const t = Date.now(), d = ecart(angle, cible), dedans = d <= ZONES[n];
    const actif = appui !== null || document.activeElement === C;
    halo.style.opacity = Math.max(0, 1 - d / 90) * 0.55;
    C.classList.toggle('la', dedans);
    if (!actif) { depuis = 0; return; }
    if (!dedans) {
      depuis = 0;
      dire(d < 30 ? 'Tu brûles' : d < 75 ? 'Tu chauffes' : 'Froid');
      if (appui !== null && d < 75 && t - pouls > 90 + d * 6) { pouls = t; vibre(12); } // plus on approche, plus ça bat vite
      return;
    }
    if (!depuis) { depuis = t; vibre(45); dire('Là ! Ne bouge plus.'); }
    if (t - depuis < TENIR) return;
    R.children[n].className = 'ok'; n++; depuis = 0;
    R.setAttribute('aria-label', `${n} ressort${n > 1 ? 's' : ''} ouvert${n > 1 ? 's' : ''} sur 3`);
    if (n === ZONES.length) {
      clearInterval(horloge);
      C.onpointermove = C.onkeydown = null; C.classList.add('ouvert');
      dire('La serrure cède.'); vibre([60, 60, 200]); jouer('clef'); return gagne();
    }
    bip(420 + n * 120, 0.3); vibre([30, 50, 90]); tirer();
    dire(n === 1 ? 'Un ressort. Encore deux.' : 'Deux ressorts. Encore un.');
  }, 50);
}
