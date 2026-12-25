window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='../assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'Lámina de cobre',chapa_ferro:'Lámina de hierro',chapa_latao:'Lámina de latón',frasco:'Frasco de cristal',pistao:'Pistón',cano:'Tubería de fluidos',couro:'Cuero',mecanismo:'Mecanismo de precisión',pocoes:'Soporte para pociones',porta:'Puerta de hierro',carcaca:'Revestimiento de latón',liga:'Aleación de andesita',eixo:'Eje',canhao:'Lanzapatatas',oculos:'Gafas del ingeniero',tocha:'Antorcha de redstone',balde:'Cubo de agua',barra:'Lingote de netherita',molde:'Molde de herrería: mejora de netherita',lixa:'Papel de lija',engineering_cabin:'Cabina de ingeniería'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','Traje completo','El tanque de cobre de la espalda es de Create.'],['injecao','Inyección','El pistón empuja, sale vapor y el engranaje del cinturón acelera.'],['tiro','Disparo','El cañón retrocede, con fuego y humo en la boca. Vídeo a mitad de velocidad.'],['recarga','Recarga','Se abre la recámara, entra la cápsula, gira el tambor y se cierra. Vídeo a mitad de velocidad.'],['vapor','Vapor','Los escapes sueltan vapor mientras hay presión.'],['sem-pressao','Sin aire','Los lanzadores caen, la lente se apaga y el traje se ahoga.'],['cabine','Cabina','Puerta, pistón y vapor al entrar y al salir.'],['canhao','Lanzapatatas','El lanzapatatas de Create disparando desde el hombro.'],['batata','Nube de patata','Desde el hombro, la patata venenosa deja una nube de veneno.']].map(card).join('');
$('#v2').innerHTML=[['fogos','Fuegos artificiales','Un cohete con estrella explota y hace daño.'],['mira','Mira y panel','Tres puntos marcan el impacto, con la distancia. A la derecha: ampollas, presión y munición.']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','Cobre'],['oxidized','Oxidado'],['bronze','Bronce'],['netherite','Netherita']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','El núcleo. Sin él las ampollas no funcionan, y su metal decide cuántas se abren.',{'Ranura':'Pecho','Ampollas':'2, teclas H y J','Mueve':'Manómetro, dos émbolos y un pistón en cada brazo'}],
['cinto','hydraulic_belt','Cinturón hidráulico','Dos ampollas tumbadas, una a cada lado de la hebilla.',{'Ranura':'Cintura','Ampollas':'2, teclas K y U','Mueve':'Engranaje de la hebilla y dos émbolos'}],
['perna','hydraulic_leg','Pierna hidráulica','Lleva una en cada pierna.',{'Ranura':'Piernas, dos espacios','Ampollas':'1 en cada una, teclas I y O','Mueve':'Pistón de la pantorrilla y émbolo'}],
['lancador','shoulder_launcher','Lanzador de hombro','Hasta dos, uno en cada hombro. Sigue tu puntería. Empieza en bronce.',{'Ranura':'Hombro, dos espacios','Disparos':'8 en bronce, 16 en netherita','Teclas':'Y para el derecho, N para el izquierdo','Mueve':'Cañón, tambor, recámara y cápsula'}],
['visor','targeting_visor','Visor de puntería','Marca dónde impactará cada lanzador, con la distancia. También sirve como las gafas del ingeniero de Create.',{'Ranura':'Cabeza','Mueve':'Lentes rojas, que se apagan sin aire'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('En el juego: {0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'Cobre'+')':n.endsWith('_oxidized')?' ('+'Oxidado'+')':n.endsWith('_netherite')?' ('+'Netherita'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="Diseño de la receta" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='En la mesa de herrería: molde, pieza de bronce y lingote de netherita.';
const mostra=id=>{const R=EG.rec,dim=k=>F('Ensamblador mecánico, {0} de ancho por {1} de alto.',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'Cabina de ingeniería',dim(id)):id=='shoulder_launcher'?grade(id,'Bronce',dim(id)+' '+'Sale ya en bronce.')+forja(['molde',id,'barra'],id+'_netherite','Netherita',NET)
 :grade(id,'Cobre',dim(id))+grade(id+'_bronze','Bronce',dim(id+'_bronze')+' '+'Acepta la pieza de cobre limpia u oxidada.')+forja(['molde',id,'barra'],id+'_netherite','Netherita',NET)+forja([id+'_copper','balde'],id+'_oxidized','Oxidar el cobre','Uno al lado del otro en el ensamblador mecánico. El cubo vuelve.')+forja([id+'_oxidized','lixa'],id+'_copper','Limpiar el cobre','Uno al lado del otro en el ensamblador mecánico, con cualquier lija de Create.')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'Cabina']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'Peto, cinturón, dos piernas y visor. Sin lanzadores: el cobre no los dispara.':'Peto, cinturón, dos piernas, visor y dos lanzadores, desde el cobre hasta el metal elegido.';
 $('#tn').textContent='La cabina y el tanque trasero de Create no están incluidos.'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['Pecho','H','#33ebff'],['Pecho','J','#f82423'],['Cinturón','K','#cd5cab'],['Cinturón','U','#ff9900'],['Pierna derecha','I','#c8ff84'],['Pierna izquierda','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('tecla {0}',k):'cerrada'}</div>`).join('');
 $('#num').innerHTML=[[n,'ampollas abiertas'],[c?0:N?16:8,'disparos en cada lanzador de hombro'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'de efecto por inyección'],[N?45:30,'inyecciones por tanque']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'En el hombro, el cobre solo puede disparar el lanzapatatas de Create.':N?'Seis ampollas solo con netherita y Capacidad sobrehumana.':'Con bronce el lanzador ya funciona.'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['Aire por inyección','30','Un tanque trasero de cobre guarda 900.'],['Aire por disparo','15','Cero hace gratis el disparo.'],['Consumo de aire de la netherita','67%','Del coste normal.'],['Duración de las pociones con netherita','150%','Del tiempo normal.'],['Dosis por ampolla','8','De 1 a 64.'],['Recarga de la inyección','10 ticks','Medio segundo.'],['Cargador del lanzador de bronce','8','La netherita guarda el doble.'],['Recarga del disparo','20 ticks','Un segundo, por lanzador.'],['Velocidad del disparo','2,0','Una poción lanzada a mano es 0,5 y una perla, 1,5.'],['Fuerza de la explosión de la carga ígnea','1','Igual que la del ghast. Cero solo prende fuego.'],['Reserva de aire de la cabina','1.800','Se guarda con la cabina vacía.'],['RPM por unidad de aire','4','Menor llena más rápido.'],['Impacto de estrés de la cabina','4 SU por RPM','A 64 RPM son 256 SU.']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','Fabrica','Peto de cobre y cabina en el ensamblador mecánico. Las otras piezas vienen después.'],['elixir_gear','Póntelo','Clic derecho con la pieza en la mano, desde el inventario de Curios o dentro de la cabina.'],['cano','Pon aire','Ponte un tanque trasero de Create, en el pecho o en la ranura de la espalda. Conecta un eje detrás de la cabina para llenarlo.'],['frasco','Carga','En la cabina, pon pociones en las ampollas y munición en los lanzadores.'],['shoulder_launcher','Úsalo','Una tecla por ampolla, una por hombro. El panel a la derecha de la pantalla muestra dosis, disparos y presión.']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('Ampolla {0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'Disparar'}<br><span class="soft">${'Hombro derecho'}</span>`],['N',`${'Disparar'}<br><span class="soft">${'Hombro izquierdo'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','Disparo y recarga'],['cena_cabine','Visita a la cabina'],['cena_ar','Sin aire y de vuelta'],['cena_passos','Caminata']].map(bt).join('');
$('#sons').innerHTML=[['Traje completo',[['suit_equip','Ponerse una pieza',2],['suit_unequip','Quitarse una pieza',2],['visor_equip','Visor encendiéndose'],['suit_step','Paso hidráulico',4],['suit_breathe','Soplo de vapor',3],['suit_sputter','Traje ahogándose',2],['suit_power_down','Presión cayendo'],['suit_power_up','Presión volviendo']]],
['Inyección',[['inject','Inyectar una poción',3],['inject_empty','Ampolla vacía'],['inject_locked','Válvula bloqueada']]],
['Hombros y visor',[['launcher_fire','Disparo del lanzador',3],['launcher_breech_open','Recámara abriéndose',2],['launcher_drum','Tambor girando',2],['launcher_breech_close','Recámara cerrándose',2],['launcher_empty','Lanzador vacío'],['launcher_refused','Núcleo débil'],['cannon_fire','Disparo del lanzapatatas',3],['potato_cloud','Nube de patata',2],['visor_lock','Objetivo encontrado']]],
['Cabina',[['cabin_door_open','Puerta abriéndose',2],['cabin_door_close','Puerta cerrándose',2],['cabin_seal','Sellado'],['cabin_release','Descarga de vapor'],['cabin_fill','Tanque llenándose',2],['cabin_full','Tanque lleno'],['cabin_supply','Recarga automática',2],['cabin_pump','Bomba trabajando',3],['cabin_busy','Cabina ocupada'],['cabin_place','Colocar la cabina',2],['cabin_break','Romper la cabina',2]]],
['Pantalla de la cabina',[['ui_key','Pulsar una tecla'],['ui_key_set','Tecla nueva asignada'],['ui_potion_in','Poner una poción',2],['ui_potion_out','Sacar una poción',2],['ui_ammo','Poner munición',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
$('#sounds').onclick=e=>{const b=e.target.closest('.toca');if(b)b.classList.contains('on')&&b.dataset.n.startsWith('cena')?tocando[b.dataset.n].pause():EGsom(b.dataset.n,+b.dataset.v,b)};
addEventListener('aba',()=>Object.values(tocando).forEach(a=>a.pause()));
// abas
const abas=$$('main>section'),links=$$('nav a');
const abre=()=>{const id=abas.some(s=>s.id==location.hash.slice(1))?location.hash.slice(1):'home';abas.forEach(s=>s.hidden=s.id!=id);links.forEach(a=>{if(a.hash=='#'+id){a.setAttribute('aria-current','page');const p=a.parentNode;p.scrollLeft=a.offsetLeft-p.offsetLeft-p.clientWidth/2+a.offsetWidth/2}else a.removeAttribute('aria-current')});dispatchEvent(new Event('aba'))};
addEventListener('hashchange',()=>{if(location.hash=='#donate')return $('#donate').scrollIntoView();abre();scrollTo(0,0)});links.forEach(a=>a.onclick=()=>{if(a.hash==location.hash)scrollTo(0,0)});abre();
if(location.hash!='#donate'){history.scrollRestoration='manual';addEventListener('load',()=>requestAnimationFrame(()=>scrollTo(0,0)))}
window.EGpick=pick;
const lang=$('#lang');lang.onchange=()=>{location.href=lang.selectedOptions[0].dataset.u+location.hash};

}
