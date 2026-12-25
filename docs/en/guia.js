window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'Copper Sheet',chapa_ferro:'Iron Sheet',chapa_latao:'Brass Sheet',frasco:'Glass Bottle',pistao:'Piston',cano:'Fluid Pipe',couro:'Leather',mecanismo:'Precision Mechanism',pocoes:'Brewing Stand',porta:'Iron Door',carcaca:'Brass Casing',liga:'Andesite Alloy',eixo:'Shaft',canhao:'Potato Cannon',oculos:'Engineer’s Goggles',tocha:'Redstone Torch',balde:'Water Bucket',barra:'Netherite Ingot',molde:'Netherite Upgrade Smithing Template',lixa:'Sand Paper',engineering_cabin:'Engineering Cabin'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','Full suit','The copper tank on the back comes from Create.'],['injecao','Injection','The piston pushes, steam comes out and the belt cog speeds up.'],['tiro','Shot','The barrel recoils, with fire and smoke at the muzzle. Shown at half speed.'],['recarga','Reload','The breech opens, a shell goes in, the drum turns and it shuts. Shown at half speed.'],['vapor','Steam','The exhausts let out steam while there is pressure.'],['sem-pressao','No air','The launchers droop, the lens goes dark and the suit chokes.'],['cabine','Cabin','Door, pistons and steam on the way in and out.'],['canhao','Potato Cannon','Create’s cannon firing from the shoulder.'],['batata','Potato cloud','From the shoulder, a Poisonous Potato leaves a poison cloud.']].map(card).join('');
$('#v2').innerHTML=[['fogos','Fireworks','A rocket with a firework star explodes and deals damage.'],['mira','Aim and HUD','Three dots mark the impact, with the distance. On the right: ampoules, pressure and ammo.']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','Copper'],['oxidized','Oxidized'],['bronze','Bronze'],['netherite','Netherite']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','The core. Ampoules do not work without it, and its metal decides how many open.',{'Slot':'Chest','Ampoules':'2, keys H and J','Moves':'Pressure gauge, two plungers and a piston on each arm'}],
['cinto','hydraulic_belt','Hydraulic Belt','Two ampoules lying flat, one on each side of the buckle.',{'Slot':'Waist','Ampoules':'2, keys K and U','Moves':'Buckle cog and two plungers'}],
['perna','hydraulic_leg','Hydraulic Leg','Wear one on each leg.',{'Slot':'Legs, two places','Ampoules':'1 each, keys I and O','Moves':'Calf piston and plunger'}],
['lancador','shoulder_launcher','Shoulder Launcher','Up to two, one on each shoulder. It follows your aim. It starts in bronze.',{'Slot':'Shoulder, two places','Shots':'8 in bronze, 16 in netherite','Keys':'Y for the right, N for the left','Moves':'Barrel, drum, breech and shell'}],
['visor','targeting_visor','Targeting Visor','Marks where each launcher will hit, with the distance. Also works as Create’s Engineer’s Goggles.',{'Slot':'Head','Moves':'Red lenses, which go dark without air'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('In game: {0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'Copper'+')':n.endsWith('_oxidized')?' ('+'Oxidized'+')':n.endsWith('_netherite')?' ('+'Netherite'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="Recipe layout" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='At the smithing table: template, bronze piece and netherite ingot.';
const mostra=id=>{const R=EG.rec,dim=k=>F('Mechanical Crafters, {0} wide by {1} tall.',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'Engineering Cabin',dim(id)):id=='shoulder_launcher'?grade(id,'Bronze',dim(id)+' '+'It comes out in bronze.')+forja(['molde',id,'barra'],id+'_netherite','Netherite',NET)
 :grade(id,'Copper',dim(id))+grade(id+'_bronze','Bronze',dim(id+'_bronze')+' '+'Takes the copper piece clean or oxidized.')+forja(['molde',id,'barra'],id+'_netherite','Netherite',NET)+forja([id+'_copper','balde'],id+'_oxidized','Oxidize the copper','Side by side in Mechanical Crafters. The bucket comes back.')+forja([id+'_oxidized','lixa'],id+'_copper','Clean the copper','Side by side in Mechanical Crafters, with any of Create’s sandpapers.')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'Cabin']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'Chest piece, belt, two legs and visor. No launchers: copper cannot fire them.':'Chest piece, belt, two legs, visor and two launchers, from copper up to the chosen metal.';
 $('#tn').textContent='The cabin and Create’s backtank are not included.'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['Chest','H','#33ebff'],['Chest','J','#f82423'],['Belt','K','#cd5cab'],['Belt','U','#ff9900'],['Right leg','I','#c8ff84'],['Left leg','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('key {0}',k):'locked'}</div>`).join('');
 $('#num').innerHTML=[[n,'ampoules open'],[c?0:N?16:8,'shots in each Shoulder Launcher'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'of effect per injection'],[N?45:30,'injections per tank']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'On the shoulder, copper can only fire Create’s Potato Cannon.':N?'Six ampoules need netherite and Superhuman Capacity.':'With bronze the launcher works.'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['Air per injection','30','A Copper Backtank holds 900.'],['Air per shot','15','Zero makes shots free.'],['Netherite air use','67%','Of the normal cost.'],['Potion length with netherite','150%','Of the normal time.'],['Doses per ampoule','8','From 1 to 64.'],['Injection cooldown','10 ticks','Half a second.'],['Bronze launcher magazine','8','Netherite holds twice as many.'],['Shot cooldown','20 ticks','One second, per launcher.'],['Shot speed','2.0','A potion thrown by hand is 0.5 and a pearl is 1.5.'],['Fire Charge explosion power','1','Same as a ghast. Zero only sets fire.'],['Cabin air reserve','1,800','Stored while the cabin is empty.'],['RPM per unit of air','4','Lower fills faster.'],['Cabin stress impact','4 SU per RPM','At 64 RPM that is 256 SU.']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','Craft','Copper chest piece and cabin in Mechanical Crafters. The other pieces come later.'],['elixir_gear','Wear','Right-click with the piece in hand, through the Curios inventory or inside the cabin.'],['cano','Add air','Wear one of Create’s backtanks, in the chest armour or the back slot. Connect a shaft behind the cabin to fill it.'],['frasco','Load','In the cabin, put potions in the ampoules and ammo in the launchers.'],['shoulder_launcher','Use','One key per ampoule, one per shoulder. The panel on the right of the screen shows doses, shots and pressure.']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('Ampoule {0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'Fire'}<br><span class="soft">${'Right shoulder'}</span>`],['N',`${'Fire'}<br><span class="soft">${'Left shoulder'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','Shot and reload'],['cena_cabine','A visit to the cabin'],['cena_ar','Out of air and back'],['cena_passos','Walking']].map(bt).join('');
$('#sons').innerHTML=[['Full suit',[['suit_equip','Putting a piece on',2],['suit_unequip','Taking a piece off',2],['visor_equip','Visor powering on'],['suit_step','Hydraulic step',4],['suit_breathe','Steam breath',3],['suit_sputter','Suit sputtering',2],['suit_power_down','Pressure dropping'],['suit_power_up','Pressure returning']]],
['Injection',[['inject','Injecting a potion',3],['inject_empty','Empty ampoule'],['inject_locked','Locked valve']]],
['Shoulders and visor',[['launcher_fire','Launcher shot',3],['launcher_breech_open','Breech opening',2],['launcher_drum','Drum turning',2],['launcher_breech_close','Breech closing',2],['launcher_empty','Empty launcher'],['launcher_refused','Weak core'],['cannon_fire','Potato Cannon shot',3],['potato_cloud','Potato cloud',2],['visor_lock','Target found']]],
['Cabin',[['cabin_door_open','Door opening',2],['cabin_door_close','Door closing',2],['cabin_seal','Sealing'],['cabin_release','Steam release'],['cabin_fill','Tank filling',2],['cabin_full','Tank full'],['cabin_supply','Automatic restock',2],['cabin_pump','Pump working',3],['cabin_busy','Cabin in use'],['cabin_place','Placing the cabin',2],['cabin_break','Breaking the cabin',2]]],
['Cabin screen',[['ui_key','Clicking a key plate'],['ui_key_set','New key set'],['ui_potion_in','Loading a potion',2],['ui_potion_out','Taking a potion out',2],['ui_ammo','Loading ammo',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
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
