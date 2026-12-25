window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='../assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'铜板',chapa_ferro:'铁板',chapa_latao:'黄铜板',frasco:'玻璃瓶',pistao:'活塞',cano:'流体管道',couro:'皮革',mecanismo:'精密构件',pocoes:'酿造台',porta:'铁门',carcaca:'黄铜机壳',liga:'安山合金',eixo:'传动杆',canhao:'土豆加农炮',oculos:'工程师护目镜',tocha:'红石火把',balde:'水桶',barra:'下界合金锭',molde:'下界合金升级锻造模板',lixa:'砂纸',engineering_cabin:'工程舱'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','全套外骨骼','背后的铜背罐来自机械动力。'],['injecao','注射','活塞推进，蒸汽喷出，腰带齿轮加速转动。'],['tiro','发射','炮管后坐，炮口喷出火焰与烟雾。视频为半速播放。'],['recarga','装填','炮闩打开，弹药入膛，弹鼓转动后闭合。视频为半速播放。'],['vapor','蒸汽','只要有气压，排气管就会喷出蒸汽。'],['sem-pressao','无气压','发射器下垂，镜片熄灭，外骨骼运转失灵。'],['cabine','工程舱','进出时有舱门、活塞和蒸汽动画。'],['canhao','土豆加农炮','机械动力的土豆加农炮从肩部开火。'],['batata','毒马铃薯云','从肩部发射的毒马铃薯会留下一片毒云。']].map(card).join('');
$('#v2').innerHTML=[['fogos','烟花火箭','带有烟火之星的火箭会爆炸并造成伤害。'],['mira','瞄准与界面','三个光点标出落点并显示距离。右侧为安瓿、气压与弹药。']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','铜'],['oxidized','氧化铜'],['bronze','青铜'],['netherite','下界合金']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','核心部件。没有它安瓿无法工作，它的金属决定开放几支安瓿。',{'槽位':'胸部','安瓿':'2 支，按键 H 和 J','活动部分':'压力表、两支推杆，以及双臂各一个活塞'}],
['cinto','hydraulic_belt','液压腰带','两支横置安瓿，分列带扣两侧。',{'槽位':'腰部','安瓿':'2 支，按键 K 和 U','活动部分':'带扣齿轮和两支推杆'}],
['perna','hydraulic_leg','液压腿甲','双腿各装备一件。',{'槽位':'腿部，两个位置','安瓿':'每件 1 支，按键 I 和 O','活动部分':'小腿活塞和推杆'}],
['lancador','shoulder_launcher','肩部发射器','最多两座，双肩各一。跟随准星转动，初始即为青铜。',{'槽位':'肩部，两个位置','弹量':'青铜 8 发，下界合金 16 发','按键':'右肩 Y，左肩 N','活动部分':'炮管、弹鼓、炮闩和弹药'}],
['visor','targeting_visor','瞄准镜','标出每座发射器的落点和距离，同时具备机械动力工程师护目镜的功能。',{'槽位':'头部','活动部分':'红色镜片，无气压时熄灭'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('游戏内名称：{0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'铜'+')':n.endsWith('_oxidized')?' ('+'氧化铜'+')':n.endsWith('_netherite')?' ('+'下界合金'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="合成配方图" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='在锻造台：锻造模板、青铜部件和下界合金锭。';
const mostra=id=>{const R=EG.rec,dim=k=>F('动力合成器，宽 {0}，高 {1}。',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'工程舱',dim(id)):id=='shoulder_launcher'?grade(id,'青铜',dim(id)+' '+'成品即为青铜。')+forja(['molde',id,'barra'],id+'_netherite','下界合金',NET)
 :grade(id,'铜',dim(id))+grade(id+'_bronze','青铜',dim(id+'_bronze')+' '+'普通或氧化的铜制部件均可使用。')+forja(['molde',id,'barra'],id+'_netherite','下界合金',NET)+forja([id+'_copper','balde'],id+'_oxidized','氧化铜件','在动力合成器中并排放置。水桶会返还空桶。')+forja([id+'_oxidized','lixa'],id+'_copper','清洁铜件','在动力合成器中并排放置，机械动力的任意砂纸均可。')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'工程舱']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'胸甲、腰带、两件腿甲和瞄准镜。不含发射器，因为铜制胸甲无法驱动它们。':'胸甲、腰带、两件腿甲、瞄准镜和两座发射器，从铜升级到所选金属的总量。';
 $('#tn').textContent='不含工程舱和机械动力的背罐。'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['胸部','H','#33ebff'],['胸部','J','#f82423'],['腰带','K','#cd5cab'],['腰带','U','#ff9900'],['右腿','I','#c8ff84'],['左腿','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('按键 {0}',k):'未开放'}</div>`).join('');
 $('#num').innerHTML=[[n,'支安瓿可用'],[c?0:N?16:8,'发，每座肩部发射器'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'每次注射的效果时长'],[N?45:30,'次注射，每罐气']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'使用铜制胸甲时，肩部只能发射机械动力的土豆加农炮。':N?'只有下界合金加上“超人容量”才能开放六支安瓿。':'有了青铜胸甲，发射器即可使用。'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['每次注射耗气','30','铜背罐可存 900。'],['每次发射耗气','15','设为 0 则发射不耗气。'],['下界合金耗气','67%','占正常消耗的比例。'],['下界合金药水时长','150%','占正常时长的比例。'],['每支安瓿容量','8','1 到 64。'],['注射冷却','10 ticks','半秒。'],['青铜发射器弹量','8','下界合金为两倍。'],['发射冷却','20 ticks','每座发射器一秒。'],['发射速度','2.0','徒手投掷药水为 0.5，珍珠为 1.5。'],['火焰弹爆炸威力','1','与恶魂相同。设为 0 则仅点火。'],['工程舱储气量','1,800','工程舱无人时储存。'],['每点空气所需转速','4','数值越小充气越快。'],['工程舱应力影响','每 RPM 4 SU','64 RPM 时为 256 SU。']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','制作','用动力合成器制作铜制胸甲和工程舱，其他部件可以之后再做。'],['elixir_gear','穿戴','手持部件右键，或通过 Curios 饰品栏，或在工程舱内装备。'],['cano','充气','装备机械动力的背罐，放在胸甲栏或背部槽位。在工程舱背后接上传动杆即可充气。'],['frasco','装填','在工程舱内，将药水放入安瓿，将弹药装入发射器。'],['shoulder_launcher','使用','每支安瓿一个按键，每侧肩部一个按键。屏幕右侧面板显示剂量、弹量和气压。']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('安瓿 {0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'发射'}<br><span class="soft">${'右肩'}</span>`],['N',`${'发射'}<br><span class="soft">${'左肩'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','射击与装填'],['cena_cabine','进出舱室'],['cena_ar','气压耗尽与恢复'],['cena_passos','行走']].map(bt).join('');
$('#sons').innerHTML=[['全套外骨骼',[['suit_equip','穿上部件',2],['suit_unequip','脱下部件',2],['visor_equip','瞄准镜启动'],['suit_step','液压步伐',4],['suit_breathe','蒸汽排放',3],['suit_sputter','外骨骼卡顿',2],['suit_power_down','气压下降'],['suit_power_up','气压恢复']]],
['注射',[['inject','注射药水',3],['inject_empty','安瓿已空'],['inject_locked','阀门锁定']]],
['肩部与瞄准镜',[['launcher_fire','发射器射击',3],['launcher_breech_open','炮闩打开',2],['launcher_drum','弹鼓转动',2],['launcher_breech_close','炮闩关闭',2],['launcher_empty','发射器已空'],['launcher_refused','核心不足'],['cannon_fire','土豆加农炮射击',3],['potato_cloud','毒马铃薯云',2],['visor_lock','发现目标']]],
['工程舱',[['cabin_door_open','舱门打开',2],['cabin_door_close','舱门关闭',2],['cabin_seal','密封'],['cabin_release','释放蒸汽'],['cabin_fill','气罐充气',2],['cabin_full','气罐已满'],['cabin_supply','自动补给',2],['cabin_pump','气泵运转',3],['cabin_busy','舱室使用中'],['cabin_place','放置舱室',2],['cabin_break','破坏舱室',2]]],
['舱室界面',[['ui_key','点击按键牌'],['ui_key_set','新按键已设定'],['ui_potion_in','装入药水',2],['ui_potion_out','取出药水',2],['ui_ammo','装入弹药',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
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
