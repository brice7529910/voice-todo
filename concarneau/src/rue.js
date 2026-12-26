// Lieu 4 : la Grand-Rue, de nuit. On promène la lanterne : toutes les portes sont barrées, sauf une.
// Les enseignes sont inventées. L'ordre suit les choix de l'énigme (src/recit.js).
const E = [
  '<path d="M-20 0q16-15 32 0-16 15-32 0zM10 0l12-9v18z"/>',
  '<path d="M-9-16h15v18q14 2 15 12H-9z"/>',
  '<path d="M0-16V14M-9-8H9M-15 2q2 14 15 14T15 2" fill="none" stroke-width="5"/><circle cy="-17" r="4"/>',
  '<path d="M-12-15h24q8 15 0 30h-24q-8-15 0-30z"/><path d="M-16-6h32M-16 6h32" stroke="#0d1214" stroke-width="3"/>',
  '<circle r="9"/><path d="M0-19v7M0 12v7M-19 0h7M12 0h7M-13-13l5 5M8 8l5 5M13-13l-5 5M-8 8l-5 5" stroke-width="4"/>',
];
const PLACE = [2, 0, 4, 3, 1], LARGE = 300; // ordre des maisons dans la rue
function maison(k, i) {
  const x = i * LARGE, ouverte = k === 3;
  return `<g transform="translate(${x} 0)"><path d="M12 700V250L150 110l138 140v450z" fill="${['#4b5558', '#565046', '#454e54'][i % 3]}"/>
    ${[...Array(12)].map((_, j) => `<path d="M12 ${280 + j * 34}h276" stroke="#2b3336" stroke-width="2"/>`).join('')}
    <rect x="112" y="196" width="76" height="66" fill="#12181b" stroke="#2b3336" stroke-width="5"/>
    <g transform="translate(52 398)"><path d="M-34-44H40" stroke="#1a2022" stroke-width="6"/><rect x="-32" y="-36" width="64" height="72" rx="5" fill="#241a10"/><g fill="#e8d7a6" stroke="#e8d7a6" stroke-linecap="round">${E[k]}</g></g>
    <path d="M98 700V470q52-52 104 0v230z" fill="#1d1510"/>
    ${ouverte ? '<path d="M100 698V472q50-46 100 0v226z" fill="#b87a1e"/><path d="M100 698V472q34-34 66-26v262z" fill="#6b4a2b"/><circle cx="156" cy="590" r="5" fill="#e8d7a6"/>'
      : '<path d="M102 698V474q48-44 96 0v224z" fill="#6b4a2b"/><path d="M134 456v242M166 456v242" stroke="#4a321c" stroke-width="3"/><path d="M84 530l132 42M84 632l132-42" stroke="#a68a5c" stroke-width="22"/><path d="M84 530l132 42M84 632l132-42" stroke="#5e4a2c" stroke-width="2" opacity=".6"/>'}
  </g>`;
}
export function rue(Z, ret) {
  const n = PLACE.length * LARGE;
  Z.innerHTML = `<div class="rue"><svg viewBox="0 0 ${n} 760" preserveAspectRatio="xMidYMid slice"><rect width="${n}" height="760" fill="#0a0e12"/>${PLACE.map(maison).join('')}<path d="M0 700h${n}v60H0z" fill="#3a4144"/></svg><i></i></div>
    <button class="ic" style="left:14px;z-index:2" data-a="zx" aria-label="Fermer">${ret}</button>
    <p class="rue-t"><b>Une seule porte n'est pas barrée.</b><br>Glisse ton doigt d'un bout à l'autre de la rue, et retiens son enseigne.</p>`;
  Z.showModal();
  const R = Z.firstChild, s = R.firstChild, l = R.children[1];
  const voir = (x, y) => {
    const W = innerWidth, H = innerHeight, w = Math.max(W, H * n / 760);
    s.style.width = w + 'px'; s.style.transform = `translateX(${-(w - W) * Math.min(1, Math.max(0, (x / W - 0.1) / 0.8))}px)`;
    l.style.background = `radial-gradient(circle 150px at ${x}px ${y}px,#ffb84018,#0006 62%,#040506f7)`;
  };
  voir(innerWidth * 0.1, innerHeight * 0.55);
  R.onpointerdown = R.onpointermove = e => { if (e.type === 'pointerdown' || e.buttons || e.pointerType === 'mouse') voir(e.clientX, e.clientY); };
}
