// « Ça coince ? » : la fiche de panne dit où on est bloqué, garde la dernière erreur et se copie.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),assert=require('assert');(async()=>{const T={js:'text/javascript',css:'text/css',html:'text/html',json:'application/json',jpg:'image/jpeg'};
const s=http.createServer((q,r)=>{const f='www-v2'+(q.url==='/'?'/index.html':q.url);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[f.split('.').pop()]||'x/x'});r.end(fs.readFileSync(f))}).listen(0),u='http://localhost:'+s.address().port+'/';
const b=await chromium.launch(),c=await b.newContext({viewport:{width:360,height:640}}),p=await c.newPage();
const pose=x=>p.evaluate(x=>localStorage.setItem('kertizi-concarneau-v2',JSON.stringify(x)),x),t=()=>p.locator('#app').innerText();
p.on('pageerror',()=>{});
// Le jeu met des espaces insécables avant les deux-points : on les ramène à des espaces simples.
const f=async()=>(await p.locator('#fiche').inputValue()).replace(/[\u00a0\u202f]/g,' ');
await p.goto(u);await p.getByText('Ça coince ?').click();assert.match(await f(),/version [0-9a-f]{10}\n/);assert.match(await f(),/pas encore choisi[^]*avant le premier lieu/);assert.match(await f(),/Erreur : aucune/);
await p.getByText('Retour',{exact:true}).click();assert.match(await t(),/Retrouve-le/i);
await p.evaluate(()=>setTimeout(()=>{throw new Error('boum <b>')},0));await p.waitForTimeout(100);
await pose({ecran:'jeu',niveau:'petit',lieu:2,pas:1,temps:[1]});await p.reload();await p.getByText('Tout est chargé').waitFor();await p.getByText('Ça coince ?').click();
assert.match(await f(),/Petit guetteur\nBloqué à : lieu 3 sur \d+, écran 2/);assert.match(await f(),/boum <b>/);assert.match(await f(),/Chargement : (\d+) sur \1\n/);
await c.grantPermissions(['clipboard-read','clipboard-write']);await p.getByText('Copier la fiche').click();await p.getByText('Copié.').waitFor();assert.strictEqual(await p.evaluate(()=>navigator.clipboard.readText().then(x=>x.replace(/[\u00a0\u202f]/g,' '))),await f());
await p.evaluate(()=>{navigator.clipboard.writeText=()=>Promise.reject();document.execCommand=()=>false});await p.getByText('Copier la fiche').click();await p.getByText('Appuie longtemps').waitFor();
for(const g of [0,1]){if(g)await p.click('#taille');await p.waitForTimeout(1500);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(process.argv[2])await p.screenshot({path:process.argv[2]+'/souci'+g+'.png',fullPage:true})}
await p.getByText('Retour',{exact:true}).click();await p.getByText('Reprendre au lieu 3').waitFor();await p.waitForTimeout(2500);
for(const g of [0,1]){await p.click('#taille');await p.waitForTimeout(200);assert(await p.evaluate(()=>document.querySelector('.logo').getBoundingClientRect().bottom<=document.querySelector('.film h1').getBoundingClientRect().top),'le logo touche le titre');if(process.argv[2])await p.screenshot({path:process.argv[2]+'/acc'+g+'.png',fullPage:true})}
if(process.argv[2])await p.screenshot({path:process.argv[2]+'/souci2.png'});
console.log('souci OK');await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)})
