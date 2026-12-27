// Effets : réagissent à ce que le jeu enregistre, sans toucher à son code.
export function effets(KEY, jouer) {
  const app = document.getElementById('app'), d = document.getElementById('d');
  const lire = () => {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    const vrais = o => Object.values(o || {}).filter(Boolean).length;
    return {
      v: s.v || 'accueil', vue: s.v + ':' + s.i, clefs: vrais(s.ok), mensonges: vrais(s.me),
      erreurs: Object.values(s.er || {}).reduce((a, b) => a + b, 0),
    };
  };
  const calme = () => document.documentElement.classList.contains('calme')
    || matchMedia('(prefers-reduced-motion:reduce)').matches;
  const vibre = m => { try { navigator.vibrate?.(m); } catch (e) {} };
  const marque = (c, ms) => { app.classList.add(c); setTimeout(() => app.classList.remove(c), ms); };

  function eclats() {
    const g = app.querySelector('.gain');
    if (!g || calme()) return;
    for (let i = 0; i < 18; i++) {
      const e = document.createElement('i'), a = i / 18 * 6.28, r = 80 + Math.random() * 90;
      e.className = 'eclat'; e.setAttribute('aria-hidden', 'true'); g.append(e);
      e.animate([{ transform: 'scale(1.4)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 30}px) scale(0)`, opacity: 0 }],
      { duration: 800 + Math.random() * 500, delay: 350, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }).onfinish = () => e.remove();
    }
  }

  let av = lire(), marchait = !!app.querySelector('.marche');
  const voir = () => {
    const s = lire(), a = av; av = s;
    if (s.vue !== a.vue) marque('entre', 340);
    // En route vers un lieu : quelques pas, coupés dès qu'on quitte l'écran.
    const m = !!app.querySelector('.marche');
    if (m && (!marchait || s.vue !== a.vue)) { jouer.couper('pas'); jouer('pas'); } else if (!m && marchait) jouer.couper('pas');
    marchait = m;
    if (a.v === 'accueil' && s.v !== 'accueil') jouer('porte');
    if (s.clefs === a.clefs + 1) { vibre([40, 60, 120]); eclats(); jouer('clef'); }
    if (s.erreurs > a.erreurs) { vibre(180); marque('rate', 420); jouer('erreur'); }
    if (s.mensonges > a.mensonges) { vibre([30, 40, 30, 40, 160]); jouer('mensonge'); }
  };
  const o = new MutationObserver(voir);
  o.observe(app, { childList: true }); o.observe(d, { childList: true });
}
