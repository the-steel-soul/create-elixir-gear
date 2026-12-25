window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='../assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'銅の板',chapa_ferro:'鉄の板',chapa_latao:'真鍮の板',frasco:'ガラス瓶',pistao:'ピストン',cano:'液体パイプ',couro:'革',mecanismo:'精密機構',pocoes:'醸造台',porta:'鉄のドア',carcaca:'真鍮ケーシング',liga:'安山岩合金',eixo:'シャフト',canhao:'ポテトキャノン',oculos:'エンジニアのゴーグル',tocha:'レッドストーントーチ',balde:'水入りバケツ',barra:'ネザライトインゴット',molde:'鍛冶型：ネザライト強化',lixa:'紙やすり',engineering_cabin:'エンジニアリングキャビン'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','スーツ一式','背中の銅のタンクはCreateのものです。'],['injecao','注射','ピストンが押し込み、蒸気が噴き出し、ベルトの歯車が加速します。'],['tiro','発射','砲身が後退し、砲口から炎と煙が出ます。動画は半分の速度です。'],['recarga','リロード','閉鎖機が開き、弾が入り、ドラムが回って閉じます。動画は半分の速度です。'],['vapor','蒸気','圧力がある間、排気管から蒸気が出ます。'],['sem-pressao','空気切れ','ランチャーが垂れ、レンズが消え、スーツが息切れします。'],['cabine','キャビン','出入りのたびに扉、ピストン、蒸気が動きます。'],['canhao','ポテトキャノン','Createのキャノンを肩から発射。'],['batata','ジャガイモの毒雲','肩から撃った青くなったジャガイモは毒の雲を残します。']].map(card).join('');
$('#v2').innerHTML=[['fogos','ロケット花火','花火の星入りのロケットは爆発してダメージを与えます。'],['mira','照準とHUD','3つの点が着弾点と距離を示します。右側はアンプル、圧力、弾薬。']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','銅'],['oxidized','酸化'],['bronze','青銅'],['netherite','ネザライト']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','コアです。これがないとアンプルは動かず、その金属で使える本数が決まります。',{'スロット':'胸','アンプル':'2本、HキーとJキー','可動部':'圧力計、プランジャー2本、両腕のピストン'}],
['cinto','hydraulic_belt','油圧ベルト','バックルの左右に横向きのアンプルが1本ずつ。',{'スロット':'腰','アンプル':'2本、KキーとUキー','可動部':'バックルの歯車とプランジャー2本'}],
['perna','hydraulic_leg','油圧レッグ','両脚に1つずつ装備します。',{'スロット':'脚、2か所','アンプル':'各1本、IキーとOキー','可動部':'ふくらはぎのピストンとプランジャー'}],
['lancador','shoulder_launcher','ショルダーランチャー','両肩に1基ずつ、最大2基。視線を追って動きます。最初から青銅製です。',{'スロット':'肩、2か所','装弾数':'青銅8発、ネザライト16発','キー':'右はY、左はN','可動部':'砲身、ドラム、閉鎖機、弾'}],
['visor','targeting_visor','照準バイザー','各ランチャーの着弾点と距離を示します。Createのエンジニアのゴーグルとしても使えます。',{'スロット':'頭','可動部':'赤いレンズ。空気が切れると消えます'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('ゲーム内表記：{0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'銅'+')':n.endsWith('_oxidized')?' ('+'酸化'+')':n.endsWith('_netherite')?' ('+'ネザライト'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="レシピの配置" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='鍛冶台で：鍛冶型、青銅パーツ、ネザライトインゴット。';
const mostra=id=>{const R=EG.rec,dim=k=>F('メカニカルクラフター、幅{0}×高さ{1}。',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'エンジニアリングキャビン',dim(id)):id=='shoulder_launcher'?grade(id,'青銅',dim(id)+' '+'完成品は最初から青銅製です。')+forja(['molde',id,'barra'],id+'_netherite','ネザライト',NET)
 :grade(id,'銅',dim(id))+grade(id+'_bronze','青銅',dim(id+'_bronze')+' '+'銅パーツは酸化していても使えます。')+forja(['molde',id,'barra'],id+'_netherite','ネザライト',NET)+forja([id+'_copper','balde'],id+'_oxidized','銅を酸化させる','メカニカルクラフターに横並びで。バケツは戻ってきます。')+forja([id+'_oxidized','lixa'],id+'_copper','銅を磨く','メカニカルクラフターに横並びで。Createの紙やすりならどれでも使えます。')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'キャビン']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'胸、ベルト、脚2つ、バイザー。銅では発射できないため、ランチャーは含みません。':'胸、ベルト、脚2つ、バイザー、ランチャー2基。銅から選んだ金属までの合計です。';
 $('#tn').textContent='キャビンとCreateのバックタンクは含みません。'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['胸','H','#33ebff'],['胸','J','#f82423'],['ベルト','K','#cd5cab'],['ベルト','U','#ff9900'],['右脚','I','#c8ff84'],['左脚','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('{0}キー',k):'使用不可'}</div>`).join('');
 $('#num').innerHTML=[[n,'使えるアンプル'],[c?0:N?16:8,'各ランチャーの装弾数'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'注射1回の効果時間'],[N?45:30,'タンク1つあたりの注射回数']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'銅の場合、肩で使えるのはCreateのポテトキャノンだけです。':N?'6本使えるのは、ネザライトと「超人的容量」がそろったときだけです。':'青銅ならランチャーが使えます。'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['注射1回の空気','30','銅のバックタンクは900入ります。'],['1発の空気','15','0にすると消費なしで撃てます。'],['ネザライトの空気消費','67%','通常の消費に対する割合。'],['ネザライトのポーション時間','150%','通常の時間に対する割合。'],['アンプル1本の回数','8','1～64。'],['注射のクールダウン','10 ticks','0.5秒。'],['青銅ランチャーの装弾数','8','ネザライトは2倍入ります。'],['発射のクールダウン','20 ticks','ランチャーごとに1秒。'],['弾の速度','2.0','手で投げるポーションは0.5、パールは1.5です。'],['ファイヤーチャージの爆発力','1','ガストと同じ。0なら着火のみ。'],['キャビンの空気貯蔵量','1,800','無人のときに貯まります。'],['空気1あたりのRPM','4','小さいほど速く満ちます。'],['キャビンの応力負荷','1RPMあたり4SU','64RPMで256SUです。']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','作る','メカニカルクラフターで銅の胸パーツとキャビンを作ります。ほかのパーツは後からで大丈夫です。'],['elixir_gear','装備する','手に持って右クリック、Curiosのインベントリ、またはキャビン内で装備します。'],['cano','空気を入れる','Createのバックタンクを胴防具か背中スロットに装備します。キャビンの背面にシャフトをつなぐと充填できます。'],['frasco','装填する','キャビンでアンプルにポーション、ランチャーに弾薬を入れます。'],['shoulder_launcher','使う','アンプルごと、肩ごとに1キー。画面右のパネルに残り回数、弾数、圧力が出ます。']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('アンプル{0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'発射'}<br><span class="soft">${'右肩'}</span>`],['N',`${'発射'}<br><span class="soft">${'左肩'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','発射とリロード'],['cena_cabine','キャビンの出入り'],['cena_ar','空気切れと復帰'],['cena_passos','歩行']].map(bt).join('');
$('#sons').innerHTML=[['スーツ一式',[['suit_equip','パーツを装着',2],['suit_unequip','パーツを外す',2],['visor_equip','バイザー起動'],['suit_step','油圧の足音',4],['suit_breathe','蒸気の吐息',3],['suit_sputter','スーツの息切れ',2],['suit_power_down','圧力低下'],['suit_power_up','圧力回復']]],
['注射',[['inject','ポーションを注入',3],['inject_empty','空のアンプル'],['inject_locked','ロックされたバルブ']]],
['肩とバイザー',[['launcher_fire','ランチャー発射',3],['launcher_breech_open','砲尾が開く',2],['launcher_drum','ドラム回転',2],['launcher_breech_close','砲尾が閉じる',2],['launcher_empty','空のランチャー'],['launcher_refused','コアの力不足'],['cannon_fire','ポテトキャノン発射',3],['potato_cloud','ジャガイモの毒雲',2],['visor_lock','目標を発見']]],
['キャビン',[['cabin_door_open','ドアが開く',2],['cabin_door_close','ドアが閉じる',2],['cabin_seal','密閉'],['cabin_release','蒸気の放出'],['cabin_fill','タンク充填',2],['cabin_full','タンク満タン'],['cabin_supply','自動補給',2],['cabin_pump','ポンプ作動',3],['cabin_busy','キャビン使用中'],['cabin_place','キャビンを設置',2],['cabin_break','キャビンを破壊',2]]],
['キャビン画面',[['ui_key','キープレートを押す'],['ui_key_set','新しいキーを設定'],['ui_potion_in','ポーションを装填',2],['ui_potion_out','ポーションを取り出す',2],['ui_ammo','弾を装填',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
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
