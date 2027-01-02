// Offre de lancement. C'est le seul endroit à modifier.
// reste : à baisser de 1 à chaque commande signée. À 0, ou après la date de fin, l'offre disparaît toute seule.
// Ne pas repousser la date ni regonfler le nombre de places : ce serait une fausse urgence.
const OFFRE={places:10,reste:10,fin:'2027-03-31',finTexte:'31 mars 2027'};
(()=>{
 const o=OFFRE;if(o.reste<1||new Date()>new Date(o.fin+'T23:59:59'))return;
 const places=o.reste>1?`Il reste ${o.reste} places sur ${o.places}`:`Il reste une place sur ${o.places}`;
 const bloc=`<aside class="lance" aria-label="Offre de lancement"><div><p class="lance-t">Offre de lancement</p><h3>${o.places} premiers clients : votre site dès 690 €</h3><p>Pour un site de cinq pages, textes compris. Après l’offre, il sera proposé dès 890 €.</p><p>Avec la fiche Google remise au propre : dès 790 €, puis 990 € après l’offre.</p></div><div class="lance-d"><p><b>${places}</b>Commande signée au plus tard le <span class="ins">${o.finTexte}</span>.</p><button type="button" class="btn" data-lance="Offre de lancement, site">Je suis intéressé</button></div></aside>`;
 const t=document.getElementById('t-liste');
 if(t)t.insertAdjacentHTML('beforebegin',bloc);
 else{const g=document.body.dataset.page!=='campings'&&document.querySelector('#v-metier .gris .plus');if(g)g.insertAdjacentHTML('beforebegin',bloc)}
 const h=document.querySelector('#v-accueil .mot .deux');
 if(h)h.insertAdjacentHTML('afterend',`<a class="lance-l" href="#tarifs"><b>Offre de lancement</b><span>Votre site dès 690 € pour les ${o.places} premiers clients</span></a>`);
})();
