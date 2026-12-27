// Coque native : tout ce que le jeu ne sait pas faire seul dans une appli Android.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Preferences } from '@capacitor/preferences';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

import { effets } from './effets.js';
import { sons } from './sons.js';
import { mots } from './mots.js';
import { serrure } from './serrure.js';
import { bras } from './bras.js';
import { rue } from './rue.js';
import { nuit } from './nuit.js';
import { recit } from './recit.js';
import { gps } from './gps.js';
import { PORTRAITS, vue, carteSuspect } from './dessins.js';
import { voixGuetteur } from './voix.js';

const KEY = 'porte1576-v1';

// 1. Sauvegarde : localStorage reste la référence du jeu, doublé dans le stockage natif
//    (Android peut vider celui du WebView). Restauré seulement s'il manque.
async function sauvegarde() {
  try {
    if (localStorage.getItem(KEY) === null) {
      const { value } = await Preferences.get({ key: KEY });
      if (value !== null) localStorage.setItem(KEY, value);
    }
  } catch (e) { console.warn('restauration', e); }
  const ecrire = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    if (k === KEY) Preferences.set({ key: k, value: String(v) }).catch(() => {});
    return ecrire.call(this, k, v); // peut échouer : la copie native est déjà partie
  };
  navigator.storage?.persist?.().catch(() => {}); // photos (IndexedDB)
}

// 2. Voix : le WebView Android n'a pas speechSynthesis, on branche celle du téléphone.
function voix() {
  let n = 0;
  const synth = {
    speaking: false,
    getVoices: () => [],
    cancel() { n++; synth.speaking = false; TextToSpeech.stop().catch(() => {}); },
    speak(u) {
      const id = ++n;
      synth.speaking = true;
      TextToSpeech.speak({ text: u.text, lang: u.lang || 'fr-FR', rate: u.rate, pitch: u.pitch })
        .then(() => { if (id === n) u.onend?.(); }, e => { if (id === n) u.onerror?.(e); })
        .finally(() => { if (id === n) synth.speaking = false; });
    },
  };
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; this.rate = this.pitch = 1; } };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  App.addListener('pause', () => synth.cancel());
}

// 3. Bouton Retour : ferme la fenêtre ouverte, sinon revient à la carte, sinon quitte.
const clic = a => {
  const b = document.createElement('button');
  b.dataset.a = a; b.hidden = true;
  document.body.append(b); b.click(); b.remove();
};
function retour() {
  const z = document.getElementById('z'), d = document.getElementById('d');
  if (z.open) return z.close();
  if (d.open) return d.querySelector('[data-a="dx"]') ? clic('dx') : d.close();
  let v = 'accueil';
  try { v = JSON.parse(localStorage.getItem(KEY)).v; } catch (e) {}
  if (v === 'accueil' || v === 'carte') return App.minimizeApp();
  clic(v === 'mission' ? 'go:accueil' : 'go:carte');
}

// 4. Appareil photo : « Prendre la photo » et « Viser la porte » ouvrent l'appareil,
//    « Mettre ma photo » ouvre la galerie. Aucune permission demandée.
function photo() {
  document.addEventListener('click', e => {
    const a = e.target.closest?.('[data-a^="pose:"]')?.dataset.a;
    if (!a) return;
    const f = document.getElementById('file');
    if (/^pose:(pose-|ar$|equipe$)/.test(a)) f.setAttribute('capture', 'environment');
    else f.removeAttribute('capture');
  }, true);
}

(async () => {
  if (Capacitor.isNativePlatform()) {
    await sauvegarde();
    voix();
    photo();
    App.addListener('backButton', retour);
  }
  const liste = f => fetch(f).then(r => r.json()).catch(() => []);
  const [photos, voixListe] = await Promise.all([liste('photos/liste.json'), liste('voix/liste.json')]);
  window.photosLivrees = photos;
  window.voixGuetteur = voixGuetteur(voixListe);
  window.gps = gps(clic);
  window.portrait = k => PORTRAITS[k]();
  window.carteSuspect = carteSuspect;
  window.dessin = (i, fleche) => `<div class="ph dessin"><img src="${vue(i)}" alt=""><button class="ic" style="left:14px" data-a="go:carte" aria-label="Retour à la carte">${fleche}</button></div>`;
  window.recit = recit;
  window.mots = mots; // défis appelés par le jeu, branchés dans src/textes.js
  const jouer = sons();
  window.serrure = (...a) => serrure(...a, jouer);
  window.sonFuite = () => jouer('fuite'); // src/nuit.js : le coupable court
  window.bras = bras; window.rue = rue; window.nuit = nuit;
  effets(KEY, jouer);
  const s = document.createElement('script');
  s.src = 'jeu.js';
  document.body.append(s);
})();
