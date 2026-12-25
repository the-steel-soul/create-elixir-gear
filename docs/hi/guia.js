window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='../assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'तांबे की शीट',chapa_ferro:'लोहे की शीट',chapa_latao:'पीतल की शीट',frasco:'कांच की बोतल',pistao:'पिस्टन',cano:'फ़्लूइड पाइप',couro:'चमड़ा',mecanismo:'प्रिसिज़न मैकेनिज़्म',pocoes:'ब्रूइंग स्टैंड',porta:'लोहे का दरवाज़ा',carcaca:'पीतल की केसिंग',liga:'एंडेसाइट अलॉय',eixo:'शाफ़्ट',canhao:'आलू तोप',oculos:'इंजीनियर का चश्मा',tocha:'रेडस्टोन टॉर्च',balde:'पानी की बाल्टी',barra:'नेदराइट इनगट',molde:'नेदराइट अपग्रेड स्मिथिंग टेम्पलेट',lixa:'सैंडपेपर',engineering_cabin:'इंजीनियरिंग केबिन'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','पूरा सूट','पीठ पर लगा तांबे का टैंक Create का है।'],['injecao','इंजेक्शन','पिस्टन दबाता है, भाप निकलती है और बेल्ट का गियर तेज़ हो जाता है।'],['tiro','शॉट','नली पीछे हटती है, मुहाने पर आग और धुआँ दिखता है। वीडियो आधी रफ़्तार पर है।'],['recarga','रीलोड','ब्रीच खुलता है, गोला अंदर जाता है, ड्रम घूमता है और ब्रीच बंद हो जाता है। वीडियो आधी रफ़्तार पर है।'],['vapor','भाप','दबाव रहने तक निकास से भाप निकलती है।'],['sem-pressao','हवा नहीं','लॉन्चर झुक जाते हैं, लेंस बुझ जाता है और सूट अटकने लगता है।'],['cabine','केबिन','अंदर जाते और बाहर आते समय दरवाज़ा, पिस्टन और भाप।'],['canhao','आलू तोप','Create की तोप कंधे से दागती हुई।'],['batata','आलू का बादल','कंधे से दागा ज़हरीला आलू ज़हर का बादल छोड़ता है।']].map(card).join('');
$('#v2').innerHTML=[['fogos','आतिशबाज़ी','फ़ायरवर्क स्टार वाला रॉकेट फटता है और नुकसान पहुँचाता है।'],['mira','निशाना और HUD','तीन बिंदु गिरने की जगह और दूरी दिखाते हैं। दाईं ओर: ऐम्पूल, दबाव और गोला-बारूद।']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','तांबा'],['oxidized','ऑक्सीकृत'],['bronze','कांसा'],['netherite','नेदराइट']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','सूट का मुख्य हिस्सा। इसके बिना ऐम्पूल काम नहीं करते, और इसकी धातु तय करती है कि कितने खुलेंगे।',{'स्लॉट':'छाती','ऐम्पूल':'2, कुंजियाँ H और J','हिलने वाले हिस्से':'प्रेशर गेज, दो प्लंजर और हर बाँह पर एक पिस्टन'}],
['cinto','hydraulic_belt','हाइड्रोलिक बेल्ट','बकल के दोनों ओर एक-एक लेटा हुआ ऐम्पूल।',{'स्लॉट':'कमर','ऐम्पूल':'2, कुंजियाँ K और U','हिलने वाले हिस्से':'बकल का गियर और दो प्लंजर'}],
['perna','hydraulic_leg','हाइड्रोलिक लेग','हर पैर पर एक पहनें।',{'स्लॉट':'पैर, दो जगह','ऐम्पूल':'हर एक में 1, कुंजियाँ I और O','हिलने वाले हिस्से':'पिंडली का पिस्टन और प्लंजर'}],
['lancador','shoulder_launcher','शोल्डर लॉन्चर','दो तक, हर कंधे पर एक। यह आपके निशाने के साथ घूमता है। इसकी शुरुआत कांसे से होती है।',{'स्लॉट':'कंधा, दो जगह','शॉट':'कांसे में 8, नेदराइट में 16','कुंजियाँ':'दाएँ के लिए Y, बाएँ के लिए N','हिलने वाले हिस्से':'नली, ड्रम, ब्रीच और गोला'}],
['visor','targeting_visor','टार्गेटिंग वाइज़र','दिखाता है कि हर लॉन्चर का निशाना कहाँ और कितनी दूर लगेगा। यह Create के इंजीनियर चश्मे का काम भी करता है।',{'स्लॉट':'सिर','हिलने वाले हिस्से':'लाल लेंस, जो हवा खत्म होने पर बुझ जाते हैं'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('गेम में: {0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'तांबा'+')':n.endsWith('_oxidized')?' ('+'ऑक्सीकृत'+')':n.endsWith('_netherite')?' ('+'नेदराइट'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="रेसिपी का नक्शा" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='स्मिथिंग टेबल पर: टेम्पलेट, कांसे का पुर्ज़ा और नेदराइट इनगट।';
const mostra=id=>{const R=EG.rec,dim=k=>F('मैकेनिकल क्राफ़्टर, {0} चौड़ा और {1} ऊँचा।',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'इंजीनियरिंग केबिन',dim(id)):id=='shoulder_launcher'?grade(id,'कांसा',dim(id)+' '+'यह सीधे कांसे में बनता है।')+forja(['molde',id,'barra'],id+'_netherite','नेदराइट',NET)
 :grade(id,'तांबा',dim(id))+grade(id+'_bronze','कांसा',dim(id+'_bronze')+' '+'तांबे का पुर्ज़ा साफ़ हो या ऑक्सीकृत, दोनों चलते हैं।')+forja(['molde',id,'barra'],id+'_netherite','नेदराइट',NET)+forja([id+'_copper','balde'],id+'_oxidized','तांबे को ऑक्सीकृत करें','मैकेनिकल क्राफ़्टर में अगल-बगल रखें। बाल्टी वापस मिल जाती है।')+forja([id+'_oxidized','lixa'],id+'_copper','तांबा साफ़ करें','Create के किसी भी सैंडपेपर के साथ मैकेनिकल क्राफ़्टर में अगल-बगल रखें।')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'केबिन']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'चेस्ट पीस, बेल्ट, दो पैर और वाइज़र। लॉन्चर नहीं: तांबा उन्हें नहीं दाग सकता।':'चेस्ट पीस, बेल्ट, दो पैर, वाइज़र और दो लॉन्चर, तांबे से लेकर चुनी हुई धातु तक।';
 $('#tn').textContent='केबिन और Create का बैकटैंक इसमें शामिल नहीं हैं।'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['छाती','H','#33ebff'],['छाती','J','#f82423'],['बेल्ट','K','#cd5cab'],['बेल्ट','U','#ff9900'],['दायाँ पैर','I','#c8ff84'],['बायाँ पैर','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('कुंजी {0}',k):'बंद'}</div>`).join('');
 $('#num').innerHTML=[[n,'खुले ऐम्पूल'],[c?0:N?16:8,'हर शोल्डर लॉन्चर में शॉट'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'हर इंजेक्शन का असर'],[N?45:30,'हर टैंक में इंजेक्शन']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'तांबे के साथ कंधे से सिर्फ़ Create की आलू तोप चलती है।':N?'छह ऐम्पूल के लिए नेदराइट और सुपरह्यूमन कैपेसिटी चाहिए।':'कांसे के साथ लॉन्चर चलता है।'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['हर इंजेक्शन की हवा','30','तांबे के बैकटैंक में 900 हवा आती है।'],['हर शॉट की हवा','15','शून्य रखने पर शॉट मुफ़्त हो जाते हैं।'],['नेदराइट में हवा की खपत','67%','सामान्य खर्च की तुलना में।'],['नेदराइट के साथ पोशन की अवधि','150%','सामान्य समय की तुलना में।'],['हर ऐम्पूल की खुराक','8','1 से 64 तक।'],['इंजेक्शन का अंतराल','10 ticks','आधा सेकंड।'],['कांसे के लॉन्चर की मैगज़ीन','8','नेदराइट में इससे दोगुने आते हैं।'],['शॉट का अंतराल','20 ticks','एक सेकंड, हर लॉन्चर के लिए।'],['शॉट की रफ़्तार','2.0','हाथ से फेंका पोशन 0.5 और पर्ल 1.5 होता है।'],['फ़ायर चार्ज के धमाके की ताकत','1','घास्ट के बराबर। शून्य पर सिर्फ़ आग लगती है।'],['केबिन का हवा भंडार','1,800','केबिन खाली रहने पर जमा होती है।'],['हवा की हर इकाई के लिए RPM','4','कम मान पर जल्दी भरता है।'],['केबिन का स्ट्रेस इम्पैक्ट','4 SU प्रति RPM','64 RPM पर यह 256 SU होता है।']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','बनाएँ','मैकेनिकल क्राफ़्टर में तांबे का चेस्ट पीस और केबिन बनाएँ। बाकी पुर्ज़े बाद में।'],['elixir_gear','पहनें','पुर्ज़ा हाथ में लेकर राइट-क्लिक करें, या Curios इन्वेंटरी से, या केबिन के अंदर पहनें।'],['cano','हवा भरें','Create का कोई बैकटैंक छाती के आर्मर या पीठ के स्लॉट में पहनें। उसे भरने के लिए केबिन के पीछे शाफ़्ट जोड़ें।'],['frasco','लोड करें','केबिन में ऐम्पूल में पोशन और लॉन्चर में गोला-बारूद डालें।'],['shoulder_launcher','इस्तेमाल करें','हर ऐम्पूल की एक कुंजी, हर कंधे की एक। स्क्रीन के दाईं ओर का पैनल खुराक, शॉट और दबाव दिखाता है।']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('ऐम्पूल {0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'दागें'}<br><span class="soft">${'दायाँ कंधा'}</span>`],['N',`${'दागें'}<br><span class="soft">${'बायाँ कंधा'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','शॉट और रीलोड'],['cena_cabine','केबिन का चक्कर'],['cena_ar','हवा खत्म और वापसी'],['cena_passos','चलना']].map(bt).join('');
$('#sons').innerHTML=[['पूरा सूट',[['suit_equip','पुर्ज़ा पहनना',2],['suit_unequip','पुर्ज़ा उतारना',2],['visor_equip','वाइज़र चालू होना'],['suit_step','हाइड्रोलिक कदम',4],['suit_breathe','भाप की साँस',3],['suit_sputter','सूट का अटकना',2],['suit_power_down','दबाव गिरना'],['suit_power_up','दबाव लौटना']]],
['इंजेक्शन',[['inject','पोशन इंजेक्ट करना',3],['inject_empty','खाली ऐम्पूल'],['inject_locked','बंद वाल्व']]],
['कंधे और वाइज़र',[['launcher_fire','लॉन्चर का शॉट',3],['launcher_breech_open','ब्रीच खुलना',2],['launcher_drum','ड्रम घूमना',2],['launcher_breech_close','ब्रीच बंद होना',2],['launcher_empty','खाली लॉन्चर'],['launcher_refused','कमज़ोर कोर'],['cannon_fire','आलू तोप का शॉट',3],['potato_cloud','आलू का बादल',2],['visor_lock','निशाना मिला']]],
['केबिन',[['cabin_door_open','दरवाज़ा खुलना',2],['cabin_door_close','दरवाज़ा बंद होना',2],['cabin_seal','सील होना'],['cabin_release','भाप छूटना'],['cabin_fill','टैंक भरना',2],['cabin_full','टैंक भर गया'],['cabin_supply','अपने आप भराई',2],['cabin_pump','पंप चलना',3],['cabin_busy','केबिन में कोई है'],['cabin_place','केबिन रखना',2],['cabin_break','केबिन तोड़ना',2]]],
['केबिन की स्क्रीन',[['ui_key','कुंजी पर क्लिक'],['ui_key_set','नई कुंजी तय'],['ui_potion_in','पोशन डालना',2],['ui_potion_out','पोशन निकालना',2],['ui_ammo','गोला-बारूद डालना',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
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
