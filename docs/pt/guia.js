window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='../assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'Chapa de Cobre',chapa_ferro:'Chapa de Ferro',chapa_latao:'Chapa de Latão',frasco:'Frasco de vidro',pistao:'Pistão',cano:'Tubo de Fluidos',couro:'Couro',mecanismo:'Mecanismo de Precisão',pocoes:'Suporte de poções',porta:'Porta de ferro',carcaca:'Revestimento de Latão',liga:'Liga de Andesito',eixo:'Eixo',canhao:'Canhão de Batatas',oculos:'Óculos de Engenheiro',tocha:'Tocha de redstone',balde:'Balde de água',barra:'Barra de netherite',molde:'Molde de ferraria: aprimoramento de netherite',lixa:'Lixa',engineering_cabin:'Cabine de Engenharia'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','Traje completo','O tanque de cobre nas costas é do Create.'],['injecao','Injeção','O pistão empurra, sai vapor e a engrenagem do cinto acelera.'],['tiro','Tiro','O cano recua, com fogo e fumaça na boca. Vídeo na metade da velocidade.'],['recarga','Recarga','A culatra abre, entra a cápsula, o tambor gira e fecha. Vídeo na metade da velocidade.'],['vapor','Vapor','Os escapes soltam vapor enquanto há pressão.'],['sem-pressao','Sem ar','Os lançadores caem, a lente apaga e o traje engasga.'],['cabine','Cabine','Porta, pistão e vapor na entrada e na saída.'],['canhao','Canhão de Batatas','O canhão do Create disparando do ombro.'],['batata','Nuvem de batata','Do ombro, a batata venenosa deixa uma nuvem de veneno.']].map(card).join('');
$('#v2').innerHTML=[['fogos','Fogos de Artifício','Foguete com estrela explode e causa dano.'],['mira','Mira e painel','Três pontos marcam o impacto, com a distância. À direita: ampolas, pressão e munição.']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','Cobre'],['oxidized','Oxidado'],['bronze','Bronze'],['netherite','Netherite']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','O núcleo. Sem ele as ampolas não funcionam, e o metal dele decide quantas abrem.',{'Slot':'Peito','Ampolas':'2, teclas H e J','Move':'Manômetro, dois êmbolos e um pistão em cada braço'}],
['cinto','hydraulic_belt','Cinto Hidráulico','Duas ampolas deitadas, uma de cada lado da fivela.',{'Slot':'Cintura','Ampolas':'2, teclas K e U','Move':'Engrenagem da fivela e dois êmbolos'}],
['perna','hydraulic_leg','Perna Hidráulica','Use uma em cada perna.',{'Slot':'Pernas, dois lugares','Ampolas':'1 em cada, teclas I e O','Move':'Pistão da panturrilha e êmbolo'}],
['lancador','shoulder_launcher','Lançador de Ombro','Até dois, um em cada ombro. Segue a sua mira. Já nasce em bronze.',{'Slot':'Ombro, dois lugares','Tiros':'8 no bronze, 16 na netherite','Teclas':'Y no direito, N no esquerdo','Move':'Cano, tambor, culatra e cápsula'}],
['visor','targeting_visor','Visor de Mira','Marca onde cada lançador vai acertar, com a distância. Também vale como os óculos do engenheiro do Create.',{'Slot':'Cabeça','Move':'Lentes vermelhas, que apagam sem ar'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('No jogo: {0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'Cobre'+')':n.endsWith('_oxidized')?' ('+'Oxidado'+')':n.endsWith('_netherite')?' ('+'Netherite'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="Desenho da receita" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='Na bancada de ferraria: molde, peça de bronze e barra de netherite.';
const mostra=id=>{const R=EG.rec,dim=k=>F('Fabricador Mecânico, {0} de largura por {1} de altura.',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'Cabine de Engenharia',dim(id)):id=='shoulder_launcher'?grade(id,'Bronze',dim(id)+' '+'Já sai pronto em bronze.')+forja(['molde',id,'barra'],id+'_netherite','Netherite',NET)
 :grade(id,'Cobre',dim(id))+grade(id+'_bronze','Bronze',dim(id+'_bronze')+' '+'Aceita a peça de cobre limpa ou oxidada.')+forja(['molde',id,'barra'],id+'_netherite','Netherite',NET)+forja([id+'_copper','balde'],id+'_oxidized','Oxidar o cobre','Lado a lado no Fabricador Mecânico. O balde volta.')+forja([id+'_oxidized','lixa'],id+'_copper','Limpar o cobre','Lado a lado no Fabricador Mecânico, com qualquer lixa do Create.')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'Cabine']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'Peitoral, cinto, duas pernas e visor. Sem lançadores: o cobre não dispara eles.':'Peitoral, cinto, duas pernas, visor e dois lançadores, do cobre até o metal escolhido.';
 $('#tn').textContent='A cabine e o tanque do Create ficam fora da conta.'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['Peito','H','#33ebff'],['Peito','J','#f82423'],['Cinto','K','#cd5cab'],['Cinto','U','#ff9900'],['Perna direita','I','#c8ff84'],['Perna esquerda','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('tecla {0}',k):'fechada'}</div>`).join('');
 $('#num').innerHTML=[[n,'ampolas abertas'],[c?0:N?16:8,'tiros em cada Lançador de Ombro'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'de efeito por injeção'],[N?45:30,'injeções por tanque']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'No ombro, o cobre só aceita disparar o Canhão de Batatas do Create.':N?'Seis ampolas só com netherite e Capacidade Sobre-humana.':'Com bronze o lançador já funciona.'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['Ar por injeção','30','Uma Mochila-tanque de Cobre guarda 900.'],['Ar por disparo','15','Zero deixa o tiro de graça.'],['Consumo de ar da netherite','67%','Do custo normal.'],['Duração das poções na netherite','150%','Do tempo normal.'],['Doses por ampola','8','De 1 a 64.'],['Recarga da injeção','10 ticks','Meio segundo.'],['Carregador do lançador de bronze','8','A netherite guarda o dobro.'],['Recarga do disparo','20 ticks','Um segundo, por lançador.'],['Velocidade do disparo','2,0','Poção jogada à mão é 0,5 e pérola é 1,5.'],['Força da explosão da Carga de Fogo','1','Igual à do ghast. Zero só põe fogo.'],['Reserva de ar da cabine','1.800','Guardada com a cabine vazia.'],['RPM por unidade de ar','4','Menor enche mais rápido.'],['Impacto de estresse da cabine','4 SU por RPM','A 64 RPM são 256 SU.']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','Fabrique','Peitoral de cobre e cabine no Fabricador Mecânico. As outras peças vêm depois.'],['elixir_gear','Vista','Botão direito com a peça na mão, pelo inventário do Curios ou dentro da cabine.'],['cano','Ponha ar','Vista uma mochila-tanque do Create, no peito ou no slot das costas. Ligue um eixo atrás da cabine para encher.'],['frasco','Carregue','Na cabine, coloque poções nas ampolas e munição nos lançadores.'],['shoulder_launcher','Use','Uma tecla por ampola, uma por ombro. O painel à direita da tela mostra doses, tiros e pressão.']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('Ampola {0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'Atirar'}<br><span class="soft">${'Ombro direito'}</span>`],['N',`${'Atirar'}<br><span class="soft">${'Ombro esquerdo'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','Tiro e recarga'],['cena_cabine','Visita à cabine'],['cena_ar','Sem ar e pressão de volta'],['cena_passos','Caminhada']].map(bt).join('');
$('#sons').innerHTML=[['Traje completo',[['suit_equip','Vestir uma peça',2],['suit_unequip','Tirar uma peça',2],['visor_equip','Visor ligando'],['suit_step','Passo hidráulico',4],['suit_breathe','Respiro de vapor',3],['suit_sputter','Traje engasgando',2],['suit_power_down','Pressão caindo'],['suit_power_up','Pressão voltando']]],
['Injeção',[['inject','Injetar uma poção',3],['inject_empty','Ampola vazia'],['inject_locked','Válvula trancada']]],
['Ombros e visor',[['launcher_fire','Tiro do lançador',3],['launcher_breech_open','Culatra abrindo',2],['launcher_drum','Tambor girando',2],['launcher_breech_close','Culatra fechando',2],['launcher_empty','Lançador vazio'],['launcher_refused','Núcleo fraco'],['cannon_fire','Tiro do Canhão de Batatas',3],['potato_cloud','Nuvem de batata',2],['visor_lock','Alvo encontrado']]],
['Cabine',[['cabin_door_open','Porta abrindo',2],['cabin_door_close','Porta fechando',2],['cabin_seal','Vedação'],['cabin_release','Descarga de vapor'],['cabin_fill','Tanque enchendo',2],['cabin_full','Tanque cheio'],['cabin_supply','Abastecer sozinha',2],['cabin_pump','Bomba trabalhando',3],['cabin_busy','Cabine ocupada'],['cabin_place','Colocar a cabine',2],['cabin_break','Quebrar a cabine',2]]],
['Tela da cabine',[['ui_key','Clicar em uma tecla'],['ui_key_set','Tecla nova definida'],['ui_potion_in','Pôr poção na ampola',2],['ui_potion_out','Tirar poção da ampola',2],['ui_ammo','Pôr munição',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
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
