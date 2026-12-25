// Modelo do mod em three.js: mesmos cubos, texturas e tempos de animação do jogo. Unidade: 1 pixel do modelo, y para baixo.
(()=>{
const $=s=>document.querySelector(s),palco=$('#palco'),pick=window.EGpick;
const falha=()=>{palco.innerHTML='<video src="../assets/completo.mp4" poster="../assets/completo.jpg" autoplay muted loop playsinline style="height:100%;object-fit:contain"></video>'};
if(!window.THREE)return falha();
let ren;try{ren=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return falha()}
palco.prepend(ren.domElement);
const T=THREE,cena=new T.Scene(),cam=new T.PerspectiveCamera(28,1,1,900);
cena.add(new T.AmbientLight(0xffffff,.62));const sol=new T.DirectionalLight(0xffffff,.55);sol.position.set(-40,70,-60);cena.add(sol);const luz2=new T.DirectionalLight(0xffffff,.2);luz2.position.set(60,20,50);cena.add(luz2);
const mapas={},mats={};
for(const k in EG.tex){const t=new T.TextureLoader().load(EG.tex[k],()=>{sujo=true});t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.flipY=false;mapas[k]=t;mats[k]=new T.MeshLambertMaterial({map:t,alphaTest:.1,side:T.DoubleSide})}
let sujo=true;
const lente=new T.MeshBasicMaterial({map:mapas.bronze,alphaTest:.1}),clarao=new T.MeshBasicMaterial({map:mapas.bronze,alphaTest:.1,side:T.DoubleSide});
const cor=c=>new T.MeshLambertMaterial({map:mapas.bronze,color:c,alphaTest:.1});
// um cubo do Minecraft: seis faces com o desenho de caixa do jogo
function geo(list,esp){const p=[],n=[],u=[];
 for(const[ox,y,z,w,h,d,tu,tv,inf]of list){const x=esp?-ox-w:ox;let a=x-inf,b=x+w+inf;if(esp)[a,b]=[b,a];const c=y-inf,e=y+h+inf,f=z-inf,g=z+d+inf,s=esp?-1:1;
  const F=(q,u1,v1,u2,v2,nx,ny,nz)=>{const uv=[[u2,v1],[u1,v1],[u1,v2],[u2,v2]];for(const i of[0,1,2,0,2,3]){p.push(...q[i]);n.push(nx,ny,nz);u.push(uv[i][0]/128,uv[i][1]/128)}};
  const A=tu+d,B=A+w,C=B+w,D=B+d,v=tv+d;
  F([[b,c,g],[a,c,g],[a,c,f],[b,c,f]],A,tv,B,v,0,-1,0);F([[b,e,f],[a,e,f],[a,e,g],[b,e,g]],B,v,C,tv,0,1,0);
  F([[a,c,f],[a,c,g],[a,e,g],[a,e,f]],tu,v,A,v+h,-s,0,0);F([[b,c,f],[a,c,f],[a,e,f],[b,e,f]],A,v,B,v+h,0,0,-1);
  F([[b,c,g],[b,c,f],[b,e,f],[b,e,g]],B,v,D,v+h,s,0,0);F([[a,c,g],[b,c,g],[b,e,g],[a,e,g]],D,v,D+w,v+h,0,0,1)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('normal',new T.Float32BufferAttribute(n,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));return G}
const giro=new T.Group(),raiz=new T.Group();raiz.scale.set(-1,-1,1);giro.add(raiz);cena.add(giro);
const met=[],soltos=[];
const G=(pai,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);pai.add(g);return g};
// parte que se afasta quando o controle "Separar" sobe
const solta=(g,x,y,z)=>{soltos.push([g,g.position.clone(),new T.Vector3(x,y,z)]);return g};
const malha=(pai,n,m,esp)=>{const k=new T.Mesh(geo(EG.parts[n],esp),m||mats.bronze);if(!m)met.push(k);pai.add(k);return k};
const DOSE=['#33ebff','#f82423','#cd5cab','#ff9900','#c8ff84','#9fe85a'],emb=[];
function ampola(g,i){malha(g,'injector');const l=malha(G(g,0,1,0),'injector_liquid',cor(DOSE[i]));malha(g,'injector_glass');const s=solta(G(g),0,-3,0),e=G(s);malha(e,'plunger');emb[i]=e;return g}
// corpo de apoio
const corpo=G(raiz),pele=new T.MeshLambertMaterial({color:0xcfdedd});
for(const[x,y,z,w,h,d]of[[-4,-8,-4,8,8,8],[-4,0,-2,8,12,4],[-8,0,-2,4,12,4],[4,0,-2,4,12,4],[-3.9,12,-2,3.9,12,4],[0,12,-2,3.9,12,4]]){const m=new T.Mesh(new T.BoxGeometry(w-.1,h-.1,d-.1),pele);m.position.set(x+w/2,y+h/2,z+d/2);corpo.add(m)}
const pc={};const peca=(n,id,x,y,z)=>{const g=G(raiz);g.userData={n,fora:new T.Vector3(x,y,z)};(pc[n]=pc[n]||[]).push(g);return g};
// peito
const ch=peca('peito',0,0,0,-7);malha(ch,'chest');const ga=solta(G(ch,0,2.9,-4.1),0,0,-5);malha(ga,'chest_gauge');const ag=G(ga,0,.2,-.75);ag.scale.y=2.2;malha(ag,'needle');
ampola(solta(G(ch,-3.8,1.2,-4.1),-4,0,-5),0);ampola(solta(G(ch,3.8,1.2,-4.1),4,0,-5),1);
const hst=[];[-1,1].forEach(s=>{const b=solta(G(ch,5*s,2,0),6*s,0,6);malha(b,'arm',0,s>0);const h=G(solta(G(b),2*s,5,0));malha(h,'arm_rod',0,s>0);hst.push(h)});
// cinto
const ci=peca('cinto',1,0,2,-10);malha(ci,'belt');const co=G(solta(G(ci,0,10.9,-4.1),0,0,-4));malha(co,'belt_cog');
[-1,1].forEach((s,i)=>{const b=solta(G(ci,5.4*s,11,-3.7),5*s,0,-2);b.rotation.z=s*Math.PI/2;b.scale.set(.9,.8,.9);ampola(b,2+i)});
// pernas
const hp=[];[-1,1].forEach((s,i)=>{const b=peca('pernas',2+i,6*s,8,0),q=G(b,1.9*s,12,0);malha(q,'leg',0,s>0);const h=G(solta(G(q),0,0,5));malha(h,'leg_rod',0,s>0);hp.push(h);const a=solta(G(q,3.3*s,.9,0),5*s,0,0);a.scale.setScalar(.9);ampola(a,4+i)});
// lançadores
const lan=[-1,1].map((s,i)=>{const b=peca('lancadores',4+i,9*s,-6,0),q=G(b,6.6*s,-5.4,.5),o={s};malha(solta(G(q),0,4,0),'launcher_mount');o.mira=G(q);o.mira.rotation.order='YXZ';const r=o.rec=G(o.mira);malha(r,'launcher_body');malha(solta(G(r),0,-3,0),'launcher_lens',lente);
 o.tampa=G(solta(G(r,0,1.5,3.5),0,0,5));malha(o.tampa,'launcher_hatch');o.capsula=G(r);malha(o.capsula,'launcher_shell',cor(i?'#ff8a2a':'#2cb59a'));o.cano=G(solta(G(r),0,0,-7));malha(o.cano,'launcher_barrel');o.fogo=malha(o.cano,'launcher_flash',clarao);o.tambor=G(solta(G(r),0,0,-3.5));malha(o.tambor,'launcher_drum');return o});
// visor
const vi=peca('visor',6,0,-8,-4);malha(vi,'visor');malha(solta(G(vi),0,0,-4),'visor_lens',lente);

// partículas: vapor, fumaça e projétil
const cubo=new T.BoxGeometry(1,1,1),pts=[];for(let i=0;i<70;i++){const m=new T.Mesh(cubo,new T.MeshBasicMaterial({transparent:true}));m.visible=false;raiz.add(m);pts.push({m,v:new T.Vector3(),t:0,d:0})}let pi=0;
const solta1=(x,y,z,vx,vy,vz,c,d,z0,op=.9)=>{const p=pts[pi++%pts.length];p.m.position.set(x,y,z);p.v.set(vx,vy,vz);p.m.material.color.set(c);p.t=0;p.d=d;p.z=z0;p.op=op;p.m.visible=true};
const nuvem=(x,y,z,c,n=9)=>{for(let i=0;i<n;i++)solta1(x+Math.random()*2-1,y+Math.random()*2-1,z+Math.random()*2-1,(Math.random()-.5)*.35,-.15-Math.random()*.3,(Math.random()-.5)*.35,c,14+Math.random()*12,.8+Math.random()*1.4)};
const onde=g=>{raiz.updateWorldMatrix(true,true);return raiz.worldToLocal(g.getWorldPosition(new T.Vector3()))};

const TX={todas:['Armure complète','Sept pièces : une sur le torse, une à la taille, deux aux jambes, deux aux épaules et une sur la tête.'],peito:['Elixir Gear','Le noyau, dans l’emplacement du torse. Deux ampoules, un manomètre et un piston à chaque bras. Son métal commande l’armure.'],cinto:['Ceinture hydraulique','Emplacement de la taille. Deux ampoules de plus, une de chaque côté de l’engrenage.'],pernas:['Jambes hydrauliques','Deux emplacements aux jambes. Une ampoule chacune et un piston au mollet.'],lancadores:['Lanceurs d’épaule','Un sur chaque épaule. Canon, barillet, culasse et cartouche bougent vraiment.'],visor:['Visière de visée','Emplacement de la tête. Montre où le tir va tomber.']};
const ALVO={todas:[0,7.5,0,41],peito:[0,4.5,-.5,24],cinto:[0,11,-1,19],pernas:[0,18,0,22],lancadores:[0,-4.5,-1,23],visor:[0,-5,-1,17]},LIN={copper:2,oxidized:2,bronze:4,netherite:6};
let ver='todas',metal='bronze',sep=0,sepA=0,prox=0,semAr=false,pres=1,yaw=.12,tilt=.1,mexeu=false,ini=Array(8).fill(-999),noAr=-999;
const agora=()=>performance.now()/50,diz=(a,b)=>{const d=$('#info');d.innerHTML='<h3></h3><p></p>';d.firstChild.textContent=a;d.lastChild.textContent=b};
const naTela=()=>!$('#suit').hidden;
pick($('#ver'),[['todas','Complet'],['peito','Plastron'],['cinto','Ceinture'],['pernas','Jambes'],['lancadores','Lanceurs'],['visor','Visière']],ver,k=>{ver=k;diz(...TX[k])});
pick($('#metal'),[['copper','Cuivre'],['oxidized','Oxydé'],['bronze','Bronze'],['netherite','Netherite']],metal,k=>{metal=k;prox=0;pinta();diz(...{copper:['Cuivre','1 ampoule, ou 2 avec l’enchantement. Le lanceur ne tire pas. Il reste ici en bronze, car il n’existe pas en cuivre.'],oxidized:['Cuivre oxydé','Seul l’aspect change. Il vaut autant que le cuivre.'],bronze:['Bronze','3 ampoules, ou 4 avec l’enchantement. Lanceur à 8 tirs.'],netherite:['Netherite','4 ampoules, ou 6 avec l’enchantement. Lanceur à 16 tirs. Les potions durent 50 % plus longtemps.']}[k])});
function pinta(){const cobre=metal=='copper'||metal=='oxidized';met.forEach(m=>{let g=m;while(g&&!g.userData.n)g=g.parent;m.material=mats[g&&g.userData.n=='lancadores'&&cobre?'bronze':metal]})}pinta();
const engasga=()=>{noAr=agora();nuvem(0,2,3,'#3c3c3c',7);diz('Le réservoir dorsal manque d’air','L’armure s’étouffe et rien ne se passe. Désactivez le bouton d’air pour revenir.')};
const NP=['peito','peito','cinto','cinto','pernas','pernas'],KP='HJKUIO';
function som(n,v){if($('#som').checked)EGsom(n,v)}
function injeta(i){if(semAr)return som('suit_sputter',2),engasga();if(i>=LIN[metal])return som('inject_locked'),diz('Ampoule fermée',F(i<4?'Ce plastron en ouvre {0} au maximum. L’ampoule {1} demande du bronze.':'Ce plastron en ouvre {0} au maximum. L’ampoule {1} demande de la netherite.',LIN[metal],i+1));ini[i]=agora();som('inject',3);if(ver=='todas'||ver==NP[i]){const p=onde(emb[i]);nuvem(p.x,p.y,p.z,'#ffffff')}diz(F('Injection {0}',i+1),F('Touche {0}. Le poussoir descend, la vapeur sort et la potion agit aussitôt.',KP[i]))}
function atira(i){if(semAr)return som('suit_sputter',2),engasga();if(LIN[metal]<3)return som('launcher_refused'),diz('Pas de tir','Le lanceur a besoin d’un noyau en bronze ou en netherite.');if(agora()-ini[6+i]<20)return;ini[6+i]=agora();som('cena_tiro');if(ver=='todas'||ver=='lancadores'){const o=lan[i],p=onde(o.cano),d=new T.Vector3(0,0,-1).applyEuler(o.mira.rotation);solta1(p.x+d.x*8,p.y+d.y*8,p.z+d.z*8,d.x*3.4,d.y*3.4,d.z*3.4,i?'#ff8a2a':'#2cb59a',16,2.6,1);nuvem(p.x+d.x*8,p.y+d.y*8,p.z+d.z*8,'#2c2c2c',7)}diz(i?'Tir de l’épaule gauche':'Tir de l’épaule droite',F('Touche {0}. Le canon recule, la culasse s’ouvre, une autre cartouche entre et le barillet tourne.',i?'N':'Y'))}
$('#inj').onclick=()=>{let i=prox;const n=LIN[metal],pode=[0,1,2,3,4,5].filter(k=>k<n&&(ver=='todas'||NP[k]==ver));if(!pode.length)pode.push(...[...Array(n).keys()]);i=pode.find(k=>k>=prox);if(i==null)i=pode[0];prox=i+1;injeta(i)};
$('#tir').onclick=()=>atira(0);$('#esq').onclick=()=>atira(1);
$('#ar').onclick=e=>{semAr=!semAr;e.currentTarget.setAttribute('aria-pressed',semAr);semAr?(engasga(),som('suit_power_down')):(som('suit_power_up'),diz('La pression revient','Les lanceurs se relèvent et la lentille s’allume.'))};
$('#sep').oninput=e=>{sep=e.target.value/100};$('#sep').value=0;$('#corpo').onchange=e=>{corpo.userData.off=!e.target.checked};
addEventListener('keydown',e=>{if(!naTela()||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const k=e.key.toUpperCase(),i=KP.indexOf(k);if(k.length==1&&i>=0)injeta(i);else if(k=='Y')atira(0);else if(k=='N')atira(1)});
let pega=null;palco.onpointerdown=e=>{pega=[e.clientX,e.clientY];mexeu=true;palco.setPointerCapture(e.pointerId);$('#dica').hidden=true};palco.onpointermove=e=>{if(!pega)return;yaw+=(e.clientX-pega[0])*.011;tilt=Math.max(-.9,Math.min(.9,tilt-(e.clientY-pega[1])*.007));pega=[e.clientX,e.clientY]};palco.onpointerup=palco.onpointercancel=()=>pega=null;

const curso=(i,a,b)=>{const t=agora()-ini[i];return t<0||t>a+b?0:t<a?t/a:1-(t-a)/b},lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,gr=Math.PI/180;
const parado=matchMedia('(prefers-reduced-motion:reduce)').matches,foco=new T.Vector3(0,7.5,0);let tam=41,w=0,h=0,ult=0;
function quadro(ms){requestAnimationFrame(quadro);if(!naTela()||document.hidden)return;
 const W=palco.clientWidth,H=palco.clientHeight;if(W!=w||H!=h){w=W;h=H;ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
 const dt=Math.min(4,(ms-ult)/50);ult=ms;const t=agora(),k=1-Math.exp(-dt*.28);
 pres+=((semAr?0:1)-pres)*(1-Math.exp(-dt*.2));sepA+=(sep-sepA)*k;if(!mexeu&&!parado)yaw+=dt*.012;
 const so=ver!='todas',[ax,ay,az,at]=ALVO[ver];foco.lerp(new T.Vector3(ax,ay+(so?0:sepA*2),az),k);tam+=(at*(1+sepA*(so?.75:.62))-tam)*k;
 corpo.visible=!so&&!corpo.userData.off;for(const n in pc)for(const g of pc[n]){g.visible=!so||n==ver;g.position.copy(g.userData.fora).multiplyScalar(so?(n=='pernas'||n=='lancadores'?0:0):sepA)}
 for(const[g,b,d]of soltos)g.position.copy(b).addScaledVector(d,sepA);
 // animações do jogo
 const f=t-noAr,eng=f<14?Math.abs(Math.sin(f*2.3))*.45*(1-f/14):0,E=i=>Math.max(eng,curso(i,2,7)),poder=lim(pres*12);
 emb.forEach((e,i)=>e.position.y=E(i)*1.8);const br=Math.max(E(0),E(1))*.9;hst.forEach(q=>q.position.y=br);hp.forEach((q,i)=>q.position.y=E(4+i));
 ag.rotation.z=(-115+230*pres+(pres>.02&&!parado?Math.sin(t*1.7)*2:0))*gr;if(!parado)co.rotation.z+=dt*3*gr*poder*(1+6*Math.max(E(2),E(3)));
 lente.color.set(poder>.5?'#ffffff':'#5a3a36');const cai=1-poder;
 lan.forEach((o,i)=>{const d=t-ini[6+i],r=curso(6+i,1.2,5),c=lim((d-5)/14),tp=lim(Math.min(c,1-c)*5),mv=parado?0:1;
  o.mira.rotation.set((mix(Math.sin(t*.031)*7*mv,38,cai)-r*14+(eng>r?eng*12:0))*gr,mix(Math.sin(t*.023)*18*mv,o.s>0?14:-14,cai)*gr,0);o.rec.position.z=r*2;o.tampa.rotation.x=-100*tp*gr;o.capsula.visible=tp>0;o.capsula.position.z=6.5-6.5*lim((c-.25)*2.2);o.cano.position.z=r*1.6;o.fogo.visible=d<1.6;const s=lim((c-.55)*4);o.tambor.rotation.z=90*s*s*(3-2*s)*gr});
 if(!parado&&!so&&poder>.5&&sepA<.05&&Math.random()<dt*.05)nuvem(Math.random()<.5?-4.5:4.5,-3.5,2.7,'#ffffff',3);
 for(const p of pts)if(p.m.visible){p.t+=dt;if(p.t>p.d){p.m.visible=false;continue}p.m.position.addScaledVector(p.v,dt);const q=1-p.t/p.d;p.m.scale.setScalar(p.z*(.5+q*.5));p.m.material.opacity=p.op*q}
 raiz.position.set(foco.x,foco.y,-foco.z);giro.rotation.set(tilt,yaw,0,'XYZ');
 const dist=tam*Math.max(1,.86/cam.aspect)/(2*Math.tan(14*gr));cam.position.set(0,0,-dist);cam.lookAt(0,0,0);ren.render(cena,cam)}
requestAnimationFrame(quadro);
})();
