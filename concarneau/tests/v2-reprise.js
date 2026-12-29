// À l'ouverture : toujours la première page, avec Reprendre ou Recommencer (deux touches) si une partie est en cours.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),assert=require('assert');(async()=>{const T={js:'text/javascript',css:'text/css',html:'text/html',json:'application/json',jpg:'image/jpeg'};
const s=http.createServer((q,r)=>{const f='www-v2'+(q.url==='/'?'/index.html':q.url);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[f.split('.').pop()]||'x/x'});r.end(fs.readFileSync(f))}).listen(0),u='http://localhost:'+s.address().port+'/';
const b=await chromium.launch(),c=await b.newContext({viewport:{width:360,height:640}}),p=await c.newPage();
const pose=x=>p.evaluate(x=>localStorage.setItem('kertizi-concarneau-v2',JSON.stringify(x)),x),t=()=>p.locator('#app').innerText();
await p.goto(u);await pose({ecran:'film',lieu:0,pas:6});await p.reload();assert.match(await t(),/Retrouve-le/i);
await pose({ecran:'jeu',lieu:4,pas:2,temps:[1]});await p.reload();await p.getByText('Tout est chargé').waitFor();assert.match(await t(),/Reprendre au lieu 5/i);
await p.getByText('Recommencer du début').click();assert.match(await t(),/Sûr/);assert.match(await t(),/Tout est chargé/);assert.match(await p.evaluate(()=>localStorage['kertizi-concarneau-v2']),/"lieu":4/);
await p.getByText('Sûr ?').click();assert.match(await t(),/Retrouve-le/i);await p.reload();assert.match(await t(),/Retrouve-le/i);console.log('reprise OK');await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)})
