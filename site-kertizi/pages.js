// Fabrique une vraie page par métier (campings.html, hotels.html…), la liste des métiers de l'accueil et sitemap.xml.
// À relancer après toute modification de index.html ou de js/metiers.js : node pages.js
const fs=require('fs'),vm=require('vm');process.chdir(__dirname);
const {METIERS,page,lienM}=vm.runInNewContext(fs.readFileSync('js/metiers.js','utf8')+';({METIERS,page,lienM})');
const S='https://studio-kertizi.fr/',att=x=>x.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const TITRES={campings:'Site internet et fiche Google pour camping',hotels:'Site internet et avis pour hôtel',locations:'Site et livret d’accueil pour maison de vacances',restaurants:'Site internet et menu QR code pour restaurant',commerces:'Site internet et fiche Google pour commerce',artisans:'Site internet et devis pour artisan',associations:'Site internet et outils pour association',particuliers:'Aide numérique et projets pour particuliers'};
const change=(t,a,b)=>{if(!(a instanceof RegExp?a.test(t):t.includes(a)))throw Error('introuvable : '+a);return t.replace(a,()=>b)};
let accueil=change(fs.readFileSync('index.html','utf8'),/<ul class="ml" id="m-liste">[\s\S]*?<\/ul>/,`<ul class="ml" id="m-liste">${METIERS.map(lienM).join('')}</ul>`);
fs.writeFileSync('index.html',accueil);
for(const m of METIERS){
 const titre=`${TITRES[m.id]||m.nom}, Concarneau et alentours | Studio Kertizi`,u=S+m.id+'.html';let t=accueil;
 t=change(t,/<title>.*?<\/title>/,`<title>${titre}</title>`);
 t=change(t,/<meta name="claude:search"[^>]*>/,`<meta name="claude:search" content="${att(`Page du Studio Kertizi pour ${m.pour} : un exemple à essayer, les offres et leurs prix, puis un formulaire de contact.`)}">`);
 t=change(t,/<meta name="description"[^>]*>/,`<meta name="description" content="${att(m.intro+' Studio Kertizi, à Trégunc, près de Concarneau.')}">`);
 t=change(t,/<link rel="canonical"[^>]*>/,`<link rel="canonical" href="${u}">`);
 t=change(t,/<meta property="og:url"[^>]*?>/,`<meta property="og:url" content="${u}">`);
 t=change(t,/<meta property="og:title"[^>]*?>/,`<meta property="og:title" content="${att(titre)}">`);
 t=change(t,/<meta property="og:description"[^>]*?>/,`<meta property="og:description" content="${att(m.intro)}">`);
 t=change(t,/<script type="application\/ld\+json">.*?<\/script>\n/,'');
 t=change(t,/<noscript><style>[\s\S]*?<\/noscript>/,'');
 t=change(t,/<body id="haut">\s*<noscript>[\s\S]*?<\/noscript>/,`<body id="haut" data-page="${m.id}">`);
 t=change(t,/<div id="v-accueil">[\s\S]*<div id="v-metier" hidden><\/div>/,`<div id="v-metier">${page(m)}</div>`);
 t=t.replace(/href="#(?!contact|")([a-z]+)"/g,(_,h)=>h==='haut'?'href="index.html"':`href="index.html#${h}"`).replace(/, retour en haut"/g,', accueil"');
 fs.writeFileSync(m.id+'.html',t)}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['',...METIERS.map(m=>m.id+'.html')].map(x=>`<url><loc>${S+x}</loc></url>`).join('\n')+'\n</urlset>\n');
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${S}sitemap.xml\n`);
console.log(METIERS.length+' pages métiers, sitemap.xml et robots.txt écrits');
