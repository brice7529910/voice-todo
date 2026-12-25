// GPS : la distance s'affiche pendant la marche, et le lieu s'ouvre à l'arrivée.
// Points : src/points.json (livrés), et ceux relevés sur place depuis l'écran Photos (prioritaires).
// La position ne quitte jamais le téléphone. Le bouton « J'y suis » marche toujours, avec ou sans GPS.
import livres from './points.json';
const CLE = 'porte1576-points', OUI = 'porte1576-gps', RAYON = 20, PRECIS = 35;
const metres = (a, b) => {
  const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r;
  return Math.hypot(x, y) * 6371000;
};
export function gps(clic) {
  let suivi = null, cible = null, releves = {};
  try { releves = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) {}
  const point = i => releves[i] || livres[i];
  const $ = id => document.getElementById(id);
  const arret = () => { if (suivi !== null) navigator.geolocation.clearWatch(suivi); suivi = cible = null; };
  const dire = t => { const e = $('gps'); if (e) e.textContent = t; };

  function suivre(i) {
    if (suivi !== null && cible === i) return;
    arret(); cible = i; dire('Je cherche ta position…');
    suivi = navigator.geolocation.watchPosition(p => {
      if (!$('gps') || $('gps').dataset.i !== String(i)) return arret();
      const { latitude, longitude, accuracy } = p.coords, d = metres([latitude, longitude], point(i));
      if (accuracy <= PRECIS && d <= RAYON) { arret(); navigator.vibrate?.([80, 60, 160]); return clic('arrive'); }
      dire(accuracy > PRECIS ? 'Signal faible entre les murs. Fie-toi à tes yeux.' : `Encore ${d < 100 ? Math.round(d / 5) * 5 || 5 : Math.round(d / 10) * 10} mètres environ.`);
    }, e => {
      arret();
      if (e.code === 1) { localStorage.removeItem(OUI); dire('GPS refusé. Pas grave : touche « J\'y suis » en arrivant.'); }
      else dire('Pas de signal GPS. Touche « J\'y suis » en arrivant.');
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) arret(); else if ($('gps') && localStorage.getItem(OUI)) suivre(+$('gps').dataset.i); });

  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-gps]'); if (!b) return;
    const [quoi, i] = b.dataset.gps.split(':');
    if (quoi === 'oui') { localStorage.setItem(OUI, '1'); b.remove(); suivre(+i); }
    if (quoi === 'ici') {
      const m = $('rep' + i); m.textContent = 'Mesure en cours, ne bouge pas…'; b.disabled = true;
      // On garde la meilleure mesure de dix secondes.
      let mieux = null; const fin = () => {
        navigator.geolocation.clearWatch(w); b.disabled = false;
        if (!mieux) return m.textContent = 'Pas de signal. Réessaie à ciel ouvert.';
        releves[i] = [+mieux.latitude.toFixed(6), +mieux.longitude.toFixed(6)];
        localStorage.setItem(CLE, JSON.stringify(releves));
        m.textContent = `Enregistré, à ${Math.round(mieux.accuracy)} m près.`; $('rept').value = JSON.stringify(releves);
      };
      const w = navigator.geolocation.watchPosition(p => { if (!mieux || p.coords.accuracy < mieux.accuracy) mieux = p.coords; },
        x => { if (x.code === 1) { clearTimeout(t); fin(); m.textContent = 'GPS refusé. Autorise la position dans les réglages du téléphone.'; } }, { enableHighAccuracy: true, maximumAge: 0 });
      const t = setTimeout(fin, window.__gpsDuree || 10000);
    }
    if (quoi === 'copie') { const t = $('rept'); t.select(); (navigator.clipboard?.writeText(t.value) || Promise.reject()).catch(() => document.execCommand('copy')); b.textContent = 'Copié'; }
  });

  return {
    // Dans l'écran de marche. Rien si le point n'est pas connu.
    bloc(i) {
      if (!point(i) || !navigator.geolocation) return '';
      const oui = localStorage.getItem(OUI);
      if (oui) setTimeout(() => $('gps')?.dataset.i === String(i) && suivre(i));
      return `<p id="gps" data-i="${i}" class="j" role="status"></p>${oui ? '' : `<button class="s w" data-gps="oui:${i}">Me guider avec le GPS</button>`}`;
    },
    // Dans l'écran Photos : outil de construction, à retirer avant la vente, comme le reste de cet écran.
    reperage: noms => `<details><summary>Repérage GPS</summary><p>Va sur place, mets-toi là où le joueur doit arriver, et touche « Je suis ici ». Ne bouge pas pendant dix secondes.</p>
      ${noms.map((n, i) => `<div class="rep"><div><b>${i + 1}. ${n}</b><p class="g" id="rep${i}">${releves[i] ? 'Enregistré.' : livres[i] ? 'Déjà livré avec le jeu.' : 'Pas encore relevé.'}</p></div><button class="s" data-gps="ici:${i}">Je suis ici</button></div>`).join('')}
      <p style="margin-top:12px">Quand tu as fini, copie ce texte et envoie-le dans la conversation.</p><textarea id="rept" readonly rows="3">${JSON.stringify(releves)}</textarea><button class="s w" data-gps="copie:">Copier les points</button></details>`,
  };
}
