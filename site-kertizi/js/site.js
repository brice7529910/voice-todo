{
// Adresse de contact publique : à renseigner ici, le formulaire ouvrira alors la messagerie du visiteur.
const EMAIL='contact@studio-kertizi.fr';
// Profils : code, nom, phrase type.
const PROFILS=[['','Tout voir','Choisissez votre profil, ou piochez directement dans la liste.'],
['c','Commerce et restaurant','« Je fais mes commandes de tête, et je me trompe une fois sur deux. »'],
['a','Artisan et indépendant','« Le soir, je passe encore une heure sur les devis et les relances. »'],
['t','Camping et tourisme','« Le téléphone sonne toute la journée pour les mêmes dix questions. »'],
['s','Association et établissement','« On saisit la même information à trois endroits différents. »'],
['p','Particulier','« J’ai une idée, mais je ne sais pas par où commencer. »']];
// Témoignages : uniquement de vrais clients, avec leur accord. La rubrique apparaît dès le premier.
// Exemple de ligne : {texte:'…',nom:'…',role:'…',service:'mars 2027',publie:'2 avril 2027'}
const AVIS=[];
// Sur une page métier, l'accueil n'existe pas : ses rubriques se dessinent dans des blocs vides, jamais affichés.
const PAGE=document.body.dataset.page||'',vides={},$=i=>document.getElementById(i)||(vides[i]||=document.createElement('div')),F=['nom','act','mel','msg'],calme=matchMedia('(prefers-reduced-motion:reduce)'),borne=x=>Math.min(1,Math.max(0,x));
// Prix de départ affichés. Une ligne à retirer ou à changer, et le site suit.
const PRIX={'Création de site':'Dès 890 €','Entretien du site':'35 € par mois','Jeu de piste et visite':'Dès 2 490 €','Fiche Google':'190 €, puis 69 € par mois avec les avis','Réponses aux avis':'69 € par mois, fiche Google comprise','Saisies automatiques':'Dès 490 €','Atelier pour une équipe':'Dès 600 € la demi-journée, par groupe'};
// Section Tarifs : [prix, précision, titre, texte, nom ajouté à la demande]. À garder d'accord avec PRIX et js/metiers.js.
const TARIFS=[['190 €','puis 69 € par mois','Fiche Google et avis','Votre fiche remise au propre, puis une réponse préparée pour chaque avis, jusqu’à 20 par mois.','Fiche Google'],
['dès 890 €','','Site de cinq pages','Clair, rapide, lisible sur téléphone, textes compris. Entretien en option : 35 € par mois, 30 minutes de modifications incluses.','Création de site'],
['dès 1 490 €','','Site de camping','Emplacements, tarifs par période, plan et accès, en trois langues. Réservation en ligne en option, sur devis.','Site du camping'],
['dès 490 €','','Automatisation','Une corvée qui revient chaque semaine : on la fait faire par l’ordinateur. Si un abonnement est nécessaire, son prix est annoncé avant.','Saisies automatiques'],
['dès 600 €','la demi-journée','Atelier IA en équipe','Les bases, les bons réflexes et des exercices sur votre travail. Prix par groupe.','Atelier pour une équipe'],
['dès 2 490 €','','Jeu de piste sur mesure','Votre lieu se visite en jouant, sur téléphone, avec une histoire écrite pour lui.','Jeu de piste et visite']];
// Packs, même format. Au plus 10 % sous la somme des prix de départ ci-dessus, jamais sur les abonnements.
const PACKS=[['dès 990 €','séparément : 1 080 €','Bien démarrer','Le site de cinq pages et votre fiche Google remise au propre. Tout est juste, partout, dès l’ouverture.','Pack Bien démarrer'],
['dès 990 €','séparément : 1 090 €','Équipe','Un atelier d’une demi-journée, puis une corvée de votre équipe confiée à l’ordinateur.','Pack Équipe'],
['dès 3 790 €','séparément : 4 170 €','Camping complet','Le site du camping, la fiche Google et un jeu de piste pour les familles.','Pack Camping complet']];
const carte=x=>`<article><p class="gros">${x[0]}${x[1]?` <small>${x[1]}</small>`:''}</p><h3>${x[2]}</h3><p>${x[3]}</p><button type="button" class="aj" data-n="${x[4]}" aria-pressed="false" aria-label="Ajouter à ma demande : ${x[2]}">Ajouter à ma demande</button></article>`;
$('t-liste').innerHTML=TARIFS.map(carte).join('');$('k-liste').innerHTML=PACKS.map(carte).join('');
$('e-liste').innerHTML=EXEMPLES.map((x,i)=>`<a href="exemples/${x[0]}.html" data-e="${i}"><div class="vue"><img src="exemples/vues/${x[0]}.webp" loading="lazy" alt="Page d’accueil du site de démonstration ${x[1]}"></div><h3>${x[2]}</h3><p>${x[3]}</p><b>Visiter ${x[1]}</b></a>`).join('');
let vu=null,taille='o';
const cadreV=()=>{$('v-e').dataset.t=taille;$('v-t').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===taille))};
const visite=i=>{vu=EXEMPLES[i];$('v-nom').textContent=vu[1]+', exemple';$('v-e').innerHTML=`<iframe src="exemples/${vu[0]}.html" title="Site de démonstration ${vu[1]}"></iframe>`;cadreV();$('vis').showModal()};
addEventListener('click',e=>{const a=e.target.closest('[data-e]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();visite(a.dataset.e)}});
$('v-t').onclick=e=>{if(e.target.dataset.t){taille=e.target.dataset.t;cadreV()}};$('v-x').onclick=()=>$('vis').close();$('vis').onclose=()=>$('v-e').innerHTML='';
$('v-ok').onclick=()=>{pris.add(vu[4]);panier();$('vis').close();$('contact').scrollIntoView()};
addEventListener('click',e=>{const a=e.target.closest('[data-lance]');if(a){pris.add(a.dataset.lance);panier();$('contact').scrollIntoView()}});
const NOMS=METIERS.flatMap(m=>[m.pack,...m.plus.map(x=>x[3])]).concat(EXEMPLES.map(x=>x[4]),PACKS.map(x=>x[4]),'Offre de lancement, site');
let profil='',pris=new Set();
const sur=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
$('a-liste').innerHTML=AVIS.map(a=>`<li><blockquote>« ${sur(a.texte)} »</blockquote><p>${sur(a.nom)}, ${sur(a.role)}<br>Service rendu en ${sur(a.service)}, avis publié le ${sur(a.publie)}</p></li>`).join('');$('avis').hidden=!AVIS.length;

// Démos
const eur=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const NOTES=[['« Salle de bain, 6 m² de carrelage, deux jours de pose »',[['Dépose et préparation du sol','6 m² à 18 €',108],['Fourniture du carrelage','6 m² à 42 €',252],['Pose','2 jours à 380 €',760]]],
['« Peindre un salon, 48 m² de murs, deux couches »',[['Protection et préparation','forfait',140],['Peinture acrylique mate','48 m² à 6 €',288],['Application, deux couches','48 m² à 17 €',816]]],
['« Changer trois fenêtres, évacuer les anciennes »',[['Fenêtres double vitrage','3 à 410 €',1230],['Dépose et pose','3 à 190 €',570],['Évacuation','forfait',90]]]];
const CARTE={fr:['Toucher un plat pour le marquer épuisé',[['Soupe de poisson, croûtons et rouille','Poisson, gluten, œuf',9],['Galette complète au blé noir','Lait, œuf',11],['Moules marinières, frites','Mollusques, céleri',15],['Lieu jaune, beurre blanc','Poisson, lait',19],['Far breton','Gluten, lait, œuf',6]],'Épuisé'],
en:['Tap a dish to mark it sold out',[['Fish soup, croutons and rouille','Fish, gluten, egg',9],['Buckwheat galette, ham, egg, cheese','Milk, egg',11],['Mussels in white wine, fries','Molluscs, celery',15],['Pollack, white butter sauce','Fish, milk',19],['Breton custard cake','Gluten, milk, egg',6]],'Sold out'],
de:['Gericht antippen, um es als ausverkauft zu markieren',[['Fischsuppe mit Croûtons und Rouille','Fisch, Gluten, Ei',9],['Buchweizen-Galette mit Schinken, Ei, Käse','Milch, Ei',11],['Miesmuscheln in Weißwein, Pommes','Weichtiere, Sellerie',15],['Pollack mit weißer Buttersauce','Fisch, Milch',19],['Bretonischer Far','Gluten, Milch, Ei',6]],'Ausverkauft']};
const QUEST=[['À quelle heure peut-on arriver ?',{fr:'Bonjour,\n\nVotre emplacement vous attend à partir de 14 h. Si vous arrivez après 20 h, appelez-nous dans la journée : nous vous laisserons le plan et le code à l’entrée.\n\nBonne route !',en:'Hello,\n\nYour pitch is ready from 2 pm. If you arrive after 8 pm, please call us during the day: we will leave the map and the code at the entrance.\n\nSafe travels!',de:'Guten Tag,\n\nIhr Stellplatz ist ab 14 Uhr frei. Falls Sie nach 20 Uhr ankommen, rufen Sie uns bitte tagsüber an: Wir hinterlegen Plan und Code am Eingang.\n\nGute Fahrt!'}],
['Les chiens sont-ils acceptés ?',{fr:'Bonjour,\n\nOui, votre chien est le bienvenu, tenu en laisse dans le camping. Pensez à prendre son carnet de vaccination.\n\nÀ bientôt !',en:'Hello,\n\nYes, your dog is welcome, on a lead within the campsite. Please bring its vaccination record.\n\nSee you soon!',de:'Guten Tag,\n\nja, Ihr Hund ist willkommen, auf dem Platz bitte an der Leine. Bringen Sie bitte den Impfpass mit.\n\nBis bald!'}],
['La plage est-elle loin à pied ?',{fr:'Bonjour,\n\nLa plage est à dix minutes à pied par le sentier, qui part derrière l’aire de jeux. Une poussette passe sans problème.\n\nBelle journée !',en:'Hello,\n\nThe beach is a ten-minute walk along the path that starts behind the playground. It is fine with a pushchair.\n\nHave a lovely day!',de:'Guten Tag,\n\nder Strand ist zu Fuß in zehn Minuten über den Weg hinter dem Spielplatz erreichbar. Auch mit Kinderwagen kein Problem.\n\nSchönen Tag!'}]];
const LG=[['fr','Français'],['en','English'],['de','Deutsch']],dm={t:0,n:0,l:'fr',fini:[],q:0,m:'fr'};
const op=(k,v,t)=>`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(dm[k])===String(v)}">${t}</button>`;
const DEMOS=[['Le devis dicté','Une phrase sur le chantier, un devis prêt à relire.',()=>{const n=NOTES[dm.n],ht=n[1].reduce((a,x)=>a+x[2],0);return`<h4>L’artisan dit :</h4><div class="opts">${NOTES.map((x,i)=>op('n',i,x[0])).join('')}</div><div class="feuille"><h4>Le brouillon de devis</h4>${n[1].map(x=>`<div class="lg"><span>${x[0]}</span><span>${eur(x[2])}</span><small>${x[1]}</small></div>`).join('')}<div class="total"><span>Total hors taxes</span><span>${eur(ht)}</span></div></div>`}],
['La carte du restaurant','Trois langues, et un plat épuisé barré en un geste.',()=>{const c=CARTE[dm.l];return`<div class="opts">${LG.map(x=>op('l',...x)).join('')}</div><div class="feuille"><h4>${c[0]}</h4>${c[1].map((x,i)=>{const f=dm.fini.includes(i);return`<button type="button" class="plat-l lg${f?' fini':''}" data-plat="${i}" aria-pressed="${f}"><span>${x[0]}</span><span>${f?c[2]:eur(x[2])}</span><small>${x[1]}</small></button>`}).join('')}</div>`}],
['La réponse du camping','Une question qui revient, une réponse déjà écrite.',()=>`<h4>Le vacancier demande :</h4><div class="opts">${QUEST.map((x,i)=>op('q',i,x[0])).join('')}</div><div class="opts">${LG.map(x=>op('m',...x)).join('')}</div><div class="feuille mail">${QUEST[dm.q][1][dm.m]}</div>`]];
$('d-tabs').innerHTML=DEMOS.map((d,i)=>`<button type="button" role="tab" id="d${i}" aria-controls="d-vue"><b>${d[0]}</b>${d[1]}</button>`).join('');
const demo=()=>{[...$('d-tabs').children].forEach((b,i)=>{b.setAttribute('aria-selected',i===dm.t);b.tabIndex=i===dm.t?0:-1});$('d-vue').setAttribute('aria-labelledby','d'+dm.t);$('d-vue').innerHTML=DEMOS[dm.t][2]();
if(!calme.matches)$('d-vue').querySelectorAll('.feuille>*').forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:380,delay:i*55,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}))};
$('d-tabs').onclick=e=>{const b=e.target.closest('button');if(b){dm.t=+b.id[1];demo()}};
$('d-tabs').onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();dm.t=(dm.t+d+3)%3;demo();$('d'+dm.t).focus()}};
$('d-vue').onclick=e=>{const b=e.target.closest('button');if(!b)return;let c;if(b.dataset.plat){const i=+b.dataset.plat;dm.fini=dm.fini.includes(i)?dm.fini.filter(x=>x!==i):[...dm.fini,i];c=`[data-plat="${i}"]`}else{dm[b.dataset.k]=b.dataset.v;c=`[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`}demo();$('d-vue').querySelector(c).focus({preventScroll:true})};
demo();

$('choix').innerHTML=PROFILS.map(p=>`<button type="button" id="p-${p[0]||'tous'}" data-p="${p[0]}">${p[1]}</button>`).join('');
let n=0;
$('grille').innerHTML=SERVICES.map((g,i)=>`<div class="gr"><h3><button type="button" class="gt" aria-expanded="false" aria-controls="g${i}"><b>${g[0]}</b><span></span><i></i></button></h3><ul id="g${i}" hidden>${g[1].map(s=>`<li data-q="${s[2]}" style="view-transition-name:s${n}"><button type="button" class="sv" id="s${n}" aria-expanded="false" aria-controls="f${n}" data-o="${s[0]}"><b>${s[0]}</b><span>${s[1]}</span>${PRIX[s[0]]?`<em>${PRIX[s[0]]}</em>`:''}<i></i></button><div class="fi" id="f${n++}" hidden><p class="cas">${s[3]}</p><h4>Ce que vous recevez</h4><ol>${s[4].map(x=>`<li>${x}</li>`).join('')}</ol><p>${s[5]}</p><button type="button" class="aj" data-n="${s[0]}" aria-pressed="false">Ajouter à ma demande</button></div></li>`).join('')}</ul></div>`).join('');

const filtre=p=>{profil=p;document.querySelectorAll('#choix button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));
$('dit').textContent=PROFILS.find(x=>x[0]===p)[2];
document.querySelectorAll('.gr').forEach(g=>{const v=[];g.querySelectorAll('li[data-q]').forEach(l=>{l.hidden=!l.dataset.q.includes(p);if(!l.hidden)v.push(l.querySelector('.sv').dataset.o)});const k=v.length;g.querySelector('.gt span').textContent=v.join(', ');g.hidden=!k;g.style.display=k?'':'none'})};
$('choix').onclick=e=>{const b=e.target.closest('button');if(!b)return;
if(document.startViewTransition&&!calme.matches)document.startViewTransition(()=>filtre(b.dataset.p)).ready.catch(()=>{});else filtre(b.dataset.p)};

const panier=()=>{document.querySelectorAll('.aj').forEach(b=>{const o=pris.has(b.dataset.n);b.setAttribute('aria-pressed',o);b.textContent=o?'Ajouté, retirer':'Ajouter à ma demande';b.closest('li')?.classList.toggle('pris',o)});
$('panier').dataset.n=pris.size;if(pris.size)$('panier').textContent=pris.size>1?`Demander ces ${pris.size} services`:'Demander ce service';
$('liste').innerHTML=[...pris].map(x=>`<button type="button" data-n="${x}" aria-label="Retirer ${x}">${x}</button>`).join('');
$('msg').required=!pris.size;demande()};
const bascule=e=>{const b=e.target.closest('[data-n]');if(!b)return;const x=b.dataset.n;pris.has(x)?pris.delete(x):pris.add(x);panier()};
const ouvre=b=>document.querySelectorAll('.sv').forEach(x=>{const o=x===b&&x.getAttribute('aria-expanded')!=='true',f=x.nextElementSibling;if(x!==b&&f.hidden)return;
const y=b.getBoundingClientRect().top;x.setAttribute('aria-expanded',o);f.hidden=!o;if(x!==b){const d=b.getBoundingClientRect().top-y;if(d)scrollBy({top:d,behavior:'instant'})}
if(o&&!calme.matches)f.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.7,.2,1)'})});
$('grille').onclick=e=>{const t=e.target.closest('.gt');if(t){const o=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',o);$(t.getAttribute('aria-controls')).hidden=!o;demande();return}const b=e.target.closest('.sv');b?ouvre(b):bascule(e)};$('liste').onclick=bascule;$('t-liste').onclick=$('k-liste').onclick=bascule;
const menu=o=>{$('menu').setAttribute('aria-expanded',o);$('liens').classList.toggle('ouvert',o)};
$('menu').onclick=()=>menu($('menu').getAttribute('aria-expanded')!=='true');$('liens').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('liens').classList.contains('ouvert')){menu(false);$('menu').focus()}});
addEventListener('click',e=>{if(!e.target.closest('nav'))menu(false)});
const vue=new IntersectionObserver(es=>$('panier').classList.toggle('loin',es[0].isIntersecting),{rootMargin:'0px 0px -80px'});vue.observe($('contact'));

// Pages métiers : une seule vue, redessinée selon l'adresse (#campings, #hotels…). Le contact sert à toutes.
const TITRE=document.title;
let metier=null,ex=0;$('m-liste').innerHTML=METIERS.map(lienM).join('');
const exemple=()=>{$('a-demo').innerHTML=demoM(metier,ex)};
$('v-metier').addEventListener('click',e=>{const i=e.target.closest('#a-demo button');if(i){ex=+i.dataset.i;exemple();$('a-demo').querySelector(`[data-i="${ex}"]`).focus({preventScroll:true});return}
const p=e.target.closest('[data-pack]');if(p){pris.add(p.dataset.pack);panier();$('contact').scrollIntoView()}else bascule(e)});
const ligneM=(t,v)=>`<dt>${t}</dt><dd>${v?sur(v):'À compléter'}</dd>`;
const MENTIONS={id:'mentions',pour:'mentions',html:()=>`<section class="ment"><div class="w"><h1>Mentions légales</h1>
<h2>Qui édite ce site</h2><dl>${ligneM('Nom',EDITEUR.nom)}${ligneM('Nom commercial','Studio Kertizi')}${ligneM('Adresse',EDITEUR.adresse)}${ligneM('Téléphone',EDITEUR.tel)}${ligneM('E-mail',EMAIL)}${ligneM('SIRET',EDITEUR.siret)}${EDITEUR.tva?ligneM('TVA',EDITEUR.tva):''}${ligneM('Directeur de la publication',EDITEUR.nom)}${EDITEUR.mediateur?ligneM('Médiateur de la consommation',EDITEUR.mediateur):''}</dl>
<h2>Qui l’héberge</h2><p>OVH SAS, 2 rue Kellermann, 59100 Roubaix, France. Téléphone : 1007.</p>
<h2>Vos données</h2><p>Ce site ne dépose pas de cookie et ne mesure pas votre visite. Le formulaire m’envoie par e-mail votre nom, votre activité, votre adresse et votre message, en passant par mon hébergeur, OVH. Une copie arrive dans ma boîte Gmail, chez Google. Je m’aide de Claude, un outil d’IA de la société Anthropic, pour lire et préparer mes réponses ; je relis tout avant d’envoyer. Ces deux sociétés sont américaines : vos données peuvent donc être traitées hors d’Europe. N’écrivez rien de confidentiel dans ce formulaire. Rien n’est enregistré sur le site. Je me sers de ces informations uniquement pour vous répondre et je les garde le temps de traiter votre demande. Vous pouvez demander à le consulter ou à le faire supprimer, et saisir la CNIL en cas de désaccord.</p>
<h2>Images et textes</h2><p>Les textes, le logo et les jeux appartiennent au Studio Kertizi. Certaines images sont créées par IA. Les exemples des démonstrations et les sept sites à visiter sont inventés, leurs images sont créées par ordinateur. Polices Onest, Gabarito, Big Shoulders, Caprasimo, Figtree, Bricolage Grotesque, Outfit, Instrument Sans, Familjen Grotesk et Lexend, sous licence libre SIL OFL.</p></div></section>`};
const vueDe=()=>{if(PAGE){metier=METIERS.find(x=>x.id===PAGE);exemple();panier();return}const k=location.hash.slice(1),m=k==='mentions'?MENTIONS:METIERS.find(x=>x.id===k)||null;if(k==='contact'||m===metier)return;
metier=m;ex=0;$('v-accueil').hidden=!!m;$('v-metier').hidden=!m;$('v-metier').innerHTML=m?(m.html?m.html():page(m)):'';if(m&&!m.html){exemple();panier()}
document.title=m?(m.html?'Mentions légales, Studio Kertizi':'Studio Kertizi pour '+m.pour):TITRE;(m||!k||!$(k)?$('haut'):$(k)).scrollIntoView({behavior:'instant'});demande()};
addEventListener('hashchange',vueDe);
addEventListener('click',e=>{const a=e.target.closest('[data-m]');if(a&&!PAGE&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();location.hash=a.dataset.m}});

// La corde 3D : nœud puis spirale à l'accueil, un dessin par étape, un nœud qui se défait avec le message.
// Elle pèse lourd : elle arrive après le texte, et seulement près du contact sur une page métier.
let corde=null,appel=0;
const script=u=>new Promise((ok,ko)=>{const x=document.createElement('script');x.src=u;x.onload=ok;x.onerror=ko;document.head.append(x)});
const charge=async()=>{if(appel++)return;try{await script('js/three.min.js');await script('js/corde.js');corde=Corde(document.createElement('canvas'));avance()}catch{const i=document.querySelector('.secours');if(i)i.src=i.dataset.src;document.body.classList.add('plat')}};
const ETAPES=['bulle','cadre','maison','coche'],lis=[...$('pas').children],dans=i=>{const r=$(i).getBoundingClientRect();return Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0))};
let attente=0;
const avance=()=>{attente=0;const H=innerHeight,e=$('entree'),p=calme.matches?0:borne(scrollY/(e.offsetHeight-$('cadre').offsetHeight)/.86);
$('cadre').style.setProperty('--p',borne((p-.35)/.5));
const c=lis.map(l=>{const r=l.getBoundingClientRect();return(r.top+r.bottom)/2}),vise=innerWidth>700?H*.5:H*.76;let q=0;for(let i=0;i<3;i++)q+=borne((vise-c[i])/(c[i+1]-c[i]));
lis.forEach((l,i)=>l.classList.toggle('on',i===Math.round(q)));
if(!corde)return;
if((PAGE||$('v-accueil').hidden)&&!dans('s-fin'))return;
const[s]=['s-haut','s-pas','s-fin'].map(i=>[i,dans(i)]).sort((a,b)=>b[1]-a[1])[0];
if(s==='s-haut'){corde.forme('noeud','spirale',p);corde.ancre($(s),{zoom:1.1})}
else if(s==='s-pas'){const i=Math.min(2,q|0),f=borne((q-i-.22)/.56);corde.forme(ETAPES[i],ETAPES[i+1],f);corde.ancre($(s),{zoom:.95})}
else{corde.forme('noeud','spirale',borne(($('msg').value.length+pris.size*18)/130));corde.ancre($(s),{couleur:'#ffffff',ombre:.36})}};
const demande=()=>{attente||=requestAnimationFrame(avance)};
addEventListener('scroll',demande,{passive:true});addEventListener('resize',demande);$('msg').addEventListener('input',demande);avance();vueDe();
if(PAGE){const o=new IntersectionObserver(x=>{if(x[0].isIntersecting){o.disconnect();charge()}},{rootMargin:'900px'});o.observe($('s-fin'))}else document.readyState==='complete'?charge():addEventListener('load',charge);

if(EMAIL){const a=document.createElement('a');a.href='mailto:'+EMAIL;a.textContent=EMAIL;const b=document.createElement('button');b.type='button';b.className='cop';b.textContent='Copier l’adresse';b.onclick=async()=>{$('etat').textContent=await copie(EMAIL)?'Adresse copiée.':'La copie est bloquée ici. Gardez l’appui sur l’adresse pour la copier.'};$('adr').append(a,b);$('go').textContent='Envoyer mon message';$('cop').hidden=false}
else $('adr').textContent='L’adresse de contact sera ajoutée ici avant la mise en ligne.';
// Copie, avec un second moyen quand le navigateur ou l'appli qui affiche la page refuse le premier.
const copie=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{const z=document.createElement('textarea'),f=document.activeElement;z.value=t;z.readOnly=true;z.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';document.body.append(z);z.select();z.setSelectionRange(0,t.length);let o=false;try{o=document.execCommand('copy')}catch{}z.remove();f?.focus({preventScroll:true});return o}};
const texte=()=>{const v=i=>$(i).value.trim();return['Bonjour,',pris.size&&'Ces services m’intéressent :\n'+[...pris].map(x=>'- '+x).join('\n'),v('msg'),v('nom')+(v('act')?', '+v('act'):''),v('mel')].filter(Boolean).join('\n\n')};
const copier=async()=>{$('etat').textContent=await copie(texte())?'Message copié. '+(EMAIL?'Collez-le dans un e-mail à '+EMAIL+'.':'Rien n’a été envoyé.'):'La copie est bloquée ici. Sélectionnez votre texte pour le copier.'};
$('cop').onclick=()=>{if($('f').reportValidity())copier()};
const messagerie=()=>{$('etat').textContent='L’envoi direct ne répond pas. Votre messagerie s’ouvre avec le message prêt à partir. Rien ne s’ouvre ? Touchez « Copier mon message », puis collez-le dans un e-mail à '+EMAIL+'.';
location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Un problème à résoudre')}&body=${encodeURIComponent(texte().replace(/\n/g,'\r\n'))}`};
// Envoi direct par envoi.php. S'il échoue, la messagerie du visiteur prend le relais : aucun message perdu.
$('f').onsubmit=async e=>{e.preventDefault();if(!EMAIL)return copier();const b=$('go');if(b.disabled)return;b.disabled=true;$('etat').textContent='Envoi en cours…';
const d=new FormData;['nom','act','mel','msg','site'].forEach(i=>d.append(i,$(i).value));d.append('pris',[...pris].map(x=>'- '+x).join('\n'));
let ok=false;try{const r=await fetch('envoi.php',{method:'POST',body:d,signal:AbortSignal.timeout?.(15000)});ok=r.ok&&(await r.json()).ok===true}catch{}
b.disabled=false;if(!ok)return messagerie();const m=$('mel').value.trim();$('f').reset();pris.clear();panier();demande();$('etat').textContent='Message envoyé, merci. Je vous réponds à '+m+'.'};
const h=window.claude?.hot,start=d=>{filtre(PROFILS.some(x=>x[0]===d?.profil)?d.profil:'');pris=new Set((d?.pris||[]).filter(x=>NOMS.includes(x)||SERVICES.some(g=>g[1].some(s=>s[0]===x))));panier();F.forEach(i=>{if(d?.v?.[i])$(i).value=d.v[i]})};
h?.snapshot?.(()=>({profil,pris:[...pris],v:Object.fromEntries(F.map(i=>[i,$(i).value]))}));
h?.ready?h.ready(start):start(h?.data);
}
