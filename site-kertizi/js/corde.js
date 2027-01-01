// Corde 3D de Kertizi : une ligne souple (ressorts + collisions) habillée de trois torons.
// Usage : const c = Corde(canvas); c.ancre(element, {...}); c.forme([formeA, formeB, avancement]).
function Corde(canvas){
const T=THREE,N=210,M=innerWidth<800?820:1100,K=9,PI=Math.PI,TAU=PI*2;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rendu=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
rendu.shadowMap.enabled=true;rendu.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(24,1,1,40),monde=new T.Group();scene.add(monde);

// ---- Formes : toutes ont N points, répartis régulièrement ----
const reg=(pts,n=N)=>{const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],(pts[i][2]||0)-(pts[i-1][2]||0)));
const L=d[d.length-1],o=new Float32Array(n*3);let j=0;for(let i=0;i<n;i++){const s=L*i/(n-1);while(j<pts.length-2&&d[j+1]<s)j++;const f=(s-d[j])/((d[j+1]-d[j])||1);for(let k=0;k<3;k++)o[i*3+k]=(pts[j][k]||0)*(1-f)+(pts[j+1][k]||0)*f}return o};
const arrondi=(p,n=4)=>{for(let k=0;k<n;k++){const q=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p[p.length-1]);p=q}return p};
// Coins nets mais pas cassés : on resserre la ligne près de chaque angle avant d'arrondir.
const coins=(p,r=.3)=>{const q=[p[0]];for(let i=1;i<p.length-1;i++){const v=p[i];for(const w of[p[i-1],p[i+1]]){const d=Math.hypot(w[0]-v[0],w[1]-v[1]),f=Math.min(.45,r/d);q.push([v[0]+(w[0]-v[0])*f,v[1]+(w[1]-v[1])*f]);if(w===p[i-1])q.push(v)}}q.push(p[p.length-1]);return arrondi(q)};
const R0=.112;
const spirale=()=>{const p=[],t=6.1,pas=R0*2.03;for(let i=0;i<=900;i++){const a=i/900*t*TAU,r=.15+pas*a/TAU;p.push([Math.cos(-a)*r,Math.sin(-a)*r,0])}
const a=t*TAU,r=.15+pas*t,x=Math.cos(-a)*r,y=Math.sin(-a)*r,dx=-Math.sin(a),dy=-Math.cos(a);for(let i=1;i<9;i++)p.push([x+dx*i*.06+Math.cos(-a)*i*i*.004,y+dy*i*.06+Math.sin(-a)*i*i*.004,0]);return reg(p)};
const choc=(P,r,tours,passe,tient)=>{const n=P.length/3,D=2*r;for(let t=0;t<tours;t++){
 let L=0;for(let i=1;i<n;i++)L+=Math.hypot(P[i*3]-P[i*3-3],P[i*3+1]-P[i*3-2],P[i*3+2]-P[i*3-1]);const saut=Math.max(4,Math.ceil(r*4.2/(L/(n-1))));
 for(let i=0;i<n;i++)for(let j=i+saut;j<n;j++){let a=i*3,b=j*3,x=P[a]-P[b];if(x>D||x<-D)continue;let y=P[a+1]-P[b+1];if(y>D||y<-D)continue;let z=P[a+2]-P[b+2],d=x*x+y*y+z*z;if(d>=D*D)continue;d=Math.sqrt(d)||1e-3;if(Math.abs(z)<1e-3)z=(i%2?1:-1)*.01;const f=(D-d)/d*.5*passe;x*=f;y*=f;z*=f*1.5;P[a]+=x;P[a+1]+=y;P[a+2]+=z;P[b]-=x;P[b+1]-=y;P[b+2]-=z}
 tient&&tient(t)}};
const noeud=()=>{const p=[];for(let i=0;i<=1400;i++){const u=i/1400,a=u*TAU;
 let x=1.12*Math.sin(2*a+.5)+.62*Math.sin(5*a+1.2)+.16*Math.cos(7*a),y=1.02*Math.sin(3*a+1.1)+.5*Math.cos(4*a+.2)+.2*Math.sin(7*a+2),z=.3*Math.sin(6*a+.7)+.22*Math.cos(9*a);
 const e=Math.max(0,1-u/.05),g=Math.max(0,(u-.95)/.05);x+=-e*e*.5+g*g*.55;y+=-e*e*.45-g*g*.5;p.push([x,y,z*(1-e)*(1-g)])}
 const P=reg(p);
 choc(P,R0*1.03,190,.55,t=>{for(let i=1;i<N-1;i++)for(let k=0;k<3;k++){const a=i*3+k;P[a]+=((P[a-3]+P[a+3])/2-P[a])*(t<150?.3:.1)}for(let i=0;i<N;i++)P[i*3+2]*=.995});
 let m=9;for(let i=0;i<N;i++)m=Math.min(m,P[i*3+2]);for(let i=0;i<N;i++)P[i*3+2]-=m;for(const k of[0,1]){let a=9,b=-9;for(let i=0;i<N;i++){a=Math.min(a,P[i*3+k]);b=Math.max(b,P[i*3+k])}for(let i=0;i<N;i++)P[i*3+k]-=(a+b)/2}return P};
const F={noeud:{p:noeud(),r:R0},spirale:{p:spirale(),r:R0},
bulle:{p:reg(coins([[-.35,-.82],[-1.45,-.82],[-1.45,1.1],[1.45,1.1],[1.45,-.82],[.28,-.82],[-.62,-1.5],[-.42,-.9]],.42)),r:.135},
cadre:{p:reg(coins([[-.1,1.3],[-1.35,1.3],[-1.35,-1.3],[1.35,-1.3],[1.35,1.3],[.12,1.3]],.3)),r:.135},
maison:{p:reg(coins([[-.42,-1.25],[-1.25,-1.25],[-1.25,.2],[0,1.45],[1.25,.2],[1.25,-1.25],[.42,-1.25],[.42,-.3],[-.42,-.3],[-.42,-.92]],.22)),r:.135},
coche:{p:reg(coins([[-1.5,.1],[-.5,-1],[1.5,1.15]],.25)),r:.17}};

// ---- Maillage ----
const pos=new Float32Array((M*3)*(K+1)*3),nor=new Float32Array(pos.length),col=new Float32Array(pos.length),uv=new Float32Array((M*3)*(K+1)*2),ind=[];
for(let s=0;s<3;s++)for(let i=0;i<M-1;i++)for(let k=0;k<K;k++){const a=(s*M+i)*(K+1)+k,b=a+K+1;ind.push(a,a+1,b,b,a+1,b+1)}
const geo=new T.BufferGeometry(),ap=new T.BufferAttribute(pos,3),an=new T.BufferAttribute(nor,3),ac=new T.BufferAttribute(col,3),au=new T.BufferAttribute(uv,2);
for(const a of[ap,an,ac,au])a.setUsage(T.DynamicDrawUsage);
geo.setAttribute('position',ap);geo.setAttribute('normal',an);geo.setAttribute('color',ac);geo.setAttribute('uv',au);geo.setIndex(ind);
const fibres=(fond,ton)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=fond;g.fillRect(0,0,256,256);let s=7;const h=()=>(s=s*16807%2147483647)/2147483647;
 for(let i=0;i<900;i++){const x=h()*256,y=h()*256,l=40+h()*120,a=.05+h()*.28;g.strokeStyle=h()<.5?`rgba(${ton[0]},${a})`:`rgba(${ton[1]},${a})`;g.lineWidth=.6+h()*1.8;for(const ox of[-256,0,256])for(const oy of[-256,0,256]){g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+l*.34,y+oy+l);g.stroke()}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
const carte=fibres('#dcdcdc',['255,255,255','120,120,120']);carte.colorSpace=T.SRGBColorSpace;
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,map:carte,bumpMap:fibres('#808080',['255,255,255','0,0,0']),bumpScale:3});
const corde=new T.Mesh(geo,mat);corde.castShadow=corde.receiveShadow=true;corde.frustumCulled=false;monde.add(corde);
const bague=new T.CylinderGeometry(1,1,1,28,1,false),mb=new T.MeshStandardMaterial({color:'#ffffff',roughness:.5}),bouts=[0,1].map(()=>{const m=new T.Mesh(bague,mb);m.castShadow=m.receiveShadow=true;monde.add(m);return m});
const ombre=new T.ShadowMaterial({color:'#0a1750',opacity:.2}),sol=new T.Mesh(new T.PlaneGeometry(30,30),ombre);sol.position.z=-.14;sol.receiveShadow=true;monde.add(sol);
const ciel=new T.HemisphereLight('#ffffff','#9fb0ff',1.7);ciel.position.set(0,.3,1);scene.add(ciel);
const jour=new T.DirectionalLight('#ffffff',3.1);jour.position.set(-2.5,3.3,7);jour.castShadow=true;jour.shadow.mapSize.set(2048,2048);jour.shadow.radius=5;jour.shadow.normalBias=.022;jour.shadow.bias=-.0006;
Object.assign(jour.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:2,far:14});scene.add(jour);

// ---- État ----
const P=new Float32Array(F.noeud.p),C=new Float32Array(P),V=new Float32Array(P.length),Q=new Float32Array(M*3),S=new Float32Array(M);
let rayon=R0,A=F.noeud,B=F.spirale,av=0,hote=null,zoom=1,souris=null,incX=0,incY=0,vis=true,repos=0,LW=0,LH=0;
const cible=()=>{const k=.55;for(let i=0;i<N;i++){const u=i/(N-1),t=Math.min(1,Math.max(0,av*(1+k)-u*k)),e=t*t*(3-2*t),l=Math.sin(e*PI)*.5;for(let q=0;q<3;q++)C[i*3+q]=A.p[i*3+q]*(1-e)+B.p[i*3+q]*e;C[i*3+2]+=l}return A.r+(B.r-A.r)*av};
const pas=dt=>{const r=cible();rayon+=(r-rayon)*Math.min(1,dt*9);const k=1-Math.exp(-dt*9);let m=0;
 for(let i=0;i<N*3;i++){const d=(C[i]-P[i])*k;P[i]+=d;m=Math.max(m,Math.abs(d))}
 if(souris){for(let i=0;i<N;i++){const a=i*3,x=P[a]-souris.x,y=P[a+1]-souris.y,d=Math.hypot(x,y),R=.62;if(d<R){const f=(1-d/R)**2*.17*souris.f;P[a]+=x/(d||1)*f;P[a+1]+=y/(d||1)*f;P[a+2]+=f*.6;m=1}}souris.f*=.93;if(souris.f<.02)souris=null}
 if(m>2e-4){choc(P,rayon*.97,2,.42);for(let i=1;i<N-1;i++)for(let q=0;q<3;q++){const a=i*3+q;P[a]+=((P[a-3]+P[a+3])/2-P[a])*.06}}
 return m};
const vt=new T.Vector3(),vy=new T.Vector3(0,1,0);
const maille=()=>{
 for(let i=0;i<M;i++){const f=i/(M-1)*(N-1),j=Math.min(N-2,f|0),t=f-j,a=Math.max(0,j-1)*3,b=j*3,c=b+3,d=Math.min(N-1,j+2)*3,t2=t*t,t3=t2*t;
  for(let q=0;q<3;q++)Q[i*3+q]=.5*(2*P[b+q]+(P[c+q]-P[a+q])*t+(2*P[a+q]-5*P[b+q]+4*P[c+q]-P[d+q])*t2+(3*P[b+q]-P[a+q]-3*P[c+q]+P[d+q])*t3);
  S[i]=i?S[i-1]+Math.hypot(Q[i*3]-Q[i*3-3],Q[i*3+1]-Q[i*3-2],Q[i*3+2]-Q[i*3-1]):0}
 let nx=0,ny=0,nz=1;const r=rayon,g=r*.5,h=r*.56,tw=TAU/(r*6.6);
 for(let i=0;i<M;i++){const a=Math.max(0,i-1)*3,b=Math.min(M-1,i+1)*3;let tx=Q[b]-Q[a],ty=Q[b+1]-Q[a+1],tz=Q[b+2]-Q[a+2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
  let d=nx*tx+ny*ty+nz*tz;nx-=d*tx;ny-=d*ty;nz-=d*tz;l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;
  if(!i||i===M-1){const o=bouts[i?1:0];o.position.set(Q[i*3],Q[i*3+1],Q[i*3+2]).addScaledVector(vt.set(tx,ty,tz),i?-r*.55:r*.55);o.quaternion.setFromUnitVectors(vy,vt);o.scale.set(r*1.1,r*1.7,r*1.1)}
  for(let s=0;s<3;s++){const w=S[i]*tw+s*TAU/3,cw=Math.cos(w),sw=Math.sin(w);
   for(let k=0;k<=K;k++){const e=k/K*TAU+w,ce=Math.cos(e),se=Math.sin(e),o=((s*M+i)*(K+1)+k),v=o*3,x=cw*g+ce*h,y=sw*g+se*h;
    pos[v]=Q[i*3]+nx*x+bx*y;pos[v+1]=Q[i*3+1]+ny*x+by*y;pos[v+2]=Q[i*3+2]+nz*x+bz*y;
    nor[v]=nx*ce+bx*se;nor[v+1]=ny*ce+by*se;nor[v+2]=nz*ce+bz*se;
    const oc=Math.min(1,Math.max(0,(Math.cos(k/K*TAU)+.25)/1.05)),c=.2+.8*oc;col[v]=c*c;col[v+1]=c*c;col[v+2]=c;
    uv[o*2]=k/K;uv[o*2+1]=S[i]/r*.16}}}
 ap.needsUpdate=an.needsUpdate=ac.needsUpdate=au.needsUpdate=true};
const taille=()=>{if(!hote)return;const w=hote.clientWidth,h=hote.clientHeight;if(!w||!h||w===LW&&h===LH)return;LW=w;LH=h;rendu.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<800?1.75:2));rendu.setSize(w,h,false);
 cam.aspect=w/h;const H=4.3/zoom/Math.min(1,w/h);cam.position.set(0,0,H/2/Math.tan(12*PI/180));cam.updateProjectionMatrix();repos=0};
let av0=performance.now();
const image=t=>{requestAnimationFrame(image);const dt=Math.min(.05,(t-av0)/1000);av0=t;if(!hote||!vis)return;taille();
 const m=calme?(cible(),P.set(C),rayon=A.r+(B.r-A.r)*av,1):pas(dt);
 const rx=calme?0:incY*.2,ry=calme?0:incX*.24,dx=rx-monde.rotation.x,dy=ry-monde.rotation.y;monde.rotation.x+=dx*.06;monde.rotation.y+=dy*.06;
 repos=m>2e-4||Math.abs(dx)+Math.abs(dy)>.002?0:repos+1;if(repos>3)return;if(m>2e-4||repos<2)maille();rendu.render(scene,cam)};
requestAnimationFrame(image);
addEventListener('pointermove',e=>{if(!hote)return;const b=hote.getBoundingClientRect(),H=4.3/zoom/Math.min(1,b.width/b.height),x=((e.clientX-b.left)/b.width-.5)*H*b.width/b.height,y=(.5-(e.clientY-b.top)/b.height)*H;
 incX=Math.max(-1,Math.min(1,(e.clientX/innerWidth-.5)*2));incY=Math.max(-1,Math.min(1,(e.clientY/innerHeight-.5)*2));
 const f=Math.min(1,Math.hypot(e.movementX||0,e.movementY||0)/14);if(f>.03)souris={x,y,f:Math.max(f,souris?souris.f:0)}},{passive:true});
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;repos=0}).observe(canvas);
return{formes:F,mesure(){const t=performance.now();for(let i=0;i<20;i++){pas(.016);maille()}return(performance.now()-t)/20},
 ancre(el,o={}){if(hote===el)return;hote=el;zoom=o.zoom||1;el.append(canvas);LW=0;mat.color.set(o.couleur||'#2450ea');ombre.opacity=o.ombre||.16;mb.color.set(o.bague||'#ff6b4a');cible();P.set(C);souris=null;repos=0},
 forme(a,b,v,net){A=F[a];B=F[b];av=v;repos=0;if(net){rayon=cible();P.set(C)}}}}
