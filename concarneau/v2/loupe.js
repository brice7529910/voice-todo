// Jeu « La loupe » : un morceau de la photo en gros plan, à retrouver et à toucher sur la photo entière.
// Un point = [x, y] en part de la photo. ZOOM : grossissement de la loupe par rapport à la photo affichée en grand.
const ZONE = .11, ZOOM = 5.35, FORME = 4 / 3;
export function loupe(Z, { photo, alt, points, rate, trouve, fini }) {
  let n = 0, attend = 0;
  Z.innerHTML = `<div class="lp-h"><div class="lp-v" role="img" aria-label="Morceau à retrouver"></div><div class="alertes" aria-hidden="true">${points.map(() => '<i></i>').join('')}</div></div><div class="lp-p"><img src="images/${photo}" alt="${alt}" draggable="false"></div>`;
  const V = Z.querySelector('.lp-v'), P = Z.querySelector('.lp-p');
  const place = c => { const [x, y] = points[n], i = document.createElement('i'); i.className = c; i.style.left = x * 100 + '%'; i.style.top = y * 100 + '%'; P.append(i); return i; };
  const montre = () => {
    const [x, y] = points[n], l = V.clientWidth, L = l * ZOOM, H = L * FORME;
    V.style.backgroundImage = `url(images/${photo})`; V.style.backgroundSize = `${L}px ${H}px`; V.style.backgroundPosition = `${l / 2 - x * L}px ${l / 2 - y * H}px`;
  };
  montre();
  P.onclick = e => {
    if (attend || n >= points.length) return;
    const r = P.getBoundingClientRect(), [x, y] = points[n], dx = (e.clientX - r.left) / r.width - x, dy = (e.clientY - r.top) / r.height * FORME - y * FORME;
    if (Math.hypot(dx, dy) > ZONE) { V.classList.remove('secoue'); void V.offsetWidth; V.classList.add('secoue'); return rate(); }
    P.querySelectorAll('.ici').forEach(i => i.remove()); place('ok'); Z.querySelectorAll('.alertes i')[n].classList.add('ok');
    n++; trouve(n); if (n === points.length) { Z.querySelector('.lp-h').remove(); return fini(); }
    attend = 1; setTimeout(() => { attend = 0; if (V.isConnected) { montre(); } }, 1200);
  };
  return { eclaire: () => { if (n < points.length && !attend) { P.querySelectorAll('.ici').forEach(i => i.remove()); place('ici'); } } };
}
