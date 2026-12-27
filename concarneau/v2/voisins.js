// Jeu « Les voisins » : huit maisons, une rue. Trois voisins ont entendu une porte. On cloue les portes qui ne vont pas, il doit en rester une.
// Chaque témoignage est nécessaire : sans l'un des trois, il reste deux portes possibles.
const MUR = ['#8e8676', '#a39a86', '#7f7a70', '#978b74', '#a89f8e', '#857d6c', '#9c927e', '#8a8478'];
const planches = '<g stroke="#2b1c0f" stroke-width="1.5"><path d="M26 86l38 10-2 8-38-10z" fill="#a5743f"/><path d="M62 104l4 7-38 12-3-8z" fill="#8f6233"/></g><g fill="#d5d9da"><circle cx="30" cy="91" r="1.6"/><circle cx="58" cy="99" r="1.6"/><circle cx="31" cy="117" r="1.6"/><circle cx="60" cy="108" r="1.6"/></g>';
const SIGNES = {
  Boulanger: '<path d="M33 50q0-10 12-10t12 10v5H33z" fill="#6b3d12"/><path d="M39 43l3 6M45 42l3 6M51 43l3 6" stroke="#f2c878" stroke-width="2"/>',
  Pêcheur: '<path d="M32 48q10-10 21 0l6-5v10l-6-5q-11 10-21 0z" fill="#23424f"/><circle cx="38" cy="47" r="1.6" fill="#f2c878"/>',
  Couturière: '<path d="M34 57l20-18" stroke="#5b636a" stroke-width="3" stroke-linecap="round"/><path d="M53 40q8 4 0 9t-3 9" fill="none" stroke="#8c2f2f" stroke-width="2.2"/>',
};
export const maison = (i, nom, clouee, ouverte) => `<svg viewBox="0 0 90 132" aria-hidden="true"><path d="M5 128V46L45 6l40 40v82z" fill="${MUR[i]}"/><path d="M2 50L45 6l43 44" fill="none" stroke="#2d373c" stroke-width="7" stroke-linejoin="round"/><path d="M12 70h12M64 62h13M10 112h11M70 100h10M60 34h9" stroke="#0003" stroke-width="2"/>
  <path d="M29 36h32v25H29z" fill="${nom ? '#f2c878' : '#151d22'}"/><path d="M29 36h32v25H29z" fill="none" stroke="#4d463c" stroke-width="3"/>${SIGNES[nom] || '<path d="M45 36v25M29 48h32" stroke="#4d463c" stroke-width="2"/>'}
  <path d="M30 128V92q0-14 15-14t15 14v36z" fill="${ouverte ? '#f2b90f' : '#3a2716'}"/><path d="M30 128V92q0-14 15-14t15 14v36" fill="none" stroke="#4d463c" stroke-width="3"/>${ouverte ? '<path d="M30 128V92q0-9 6-12v52z" fill="#3a2716"/>' : '<circle cx="55" cy="106" r="2" fill="#c9a24a"/>'}${clouee ? planches : ''}</svg>`;
