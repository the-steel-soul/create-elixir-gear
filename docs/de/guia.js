window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='../assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'Kupferblech',chapa_ferro:'Eisenblech',chapa_latao:'Messingblech',frasco:'Glasflasche',pistao:'Kolben',cano:'Flüssigkeitsrohr',couro:'Leder',mecanismo:'Präzisionsgetriebe',pocoes:'Braustand',porta:'Eisentür',carcaca:'Messingrahmen',liga:'Andesitlegierung',eixo:'Welle',canhao:'Kartoffelkanone',oculos:'Ingenieursbrille',tocha:'Redstone-Fackel',balde:'Wassereimer',barra:'Netheritbarren',molde:'Schmiedevorlage: Netheritaufrüstung',lixa:'Schmirgelpapier',engineering_cabin:'Ingenieurskabine'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','Ganzer Anzug','Der Kupfertank auf dem Rücken stammt aus Create.'],['injecao','Injektion','Der Kolben drückt, Dampf tritt aus und das Zahnrad am Gürtel dreht schneller.'],['tiro','Schuss','Das Rohr springt zurück, Feuer und Rauch an der Mündung. In halber Geschwindigkeit.'],['recarga','Nachladen','Der Verschluss öffnet, eine Patrone gleitet hinein, die Trommel dreht sich und alles schließt. In halber Geschwindigkeit.'],['vapor','Dampf','Solange Druck da ist, stoßen die Auspuffrohre Dampf aus.'],['sem-pressao','Keine Luft','Die Werfer sinken ab, die Linse erlischt und der Anzug stottert.'],['cabine','Kabine','Tür, Kolben und Dampf beim Ein- und Aussteigen.'],['canhao','Kartoffelkanone','Die Kanone aus Create feuert von der Schulter.'],['batata','Kartoffelwolke','Von der Schulter hinterlässt die Giftige Kartoffel eine Giftwolke.']].map(card).join('');
$('#v2').innerHTML=[['fogos','Feuerwerk','Eine Rakete mit Feuerwerksstern explodiert und verursacht Schaden.'],['mira','Zielhilfe und Anzeige','Drei Punkte zeigen den Einschlag samt Entfernung. Rechts: Ampullen, Druck und Munition.']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','Kupfer'],['oxidized','Oxidiert'],['bronze','Bronze'],['netherite','Netherit']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','Der Kern. Ohne ihn funktionieren die Ampullen nicht, und sein Metall bestimmt, wie viele sich öffnen.',{'Slot':'Brust','Ampullen':'2, Tasten H und J','Bewegt sich':'Manometer, zwei Stempel und ein Kolben an jedem Arm'}],
['cinto','hydraulic_belt','Hydraulikgürtel','Zwei liegende Ampullen, eine auf jeder Seite der Schnalle.',{'Slot':'Taille','Ampullen':'2, Tasten K und U','Bewegt sich':'Zahnrad der Schnalle und zwei Stempel'}],
['perna','hydraulic_leg','Hydraulikbein','Trage eins an jedem Bein.',{'Slot':'Beine, zwei Plätze','Ampullen':'Je 1, Tasten I und O','Bewegt sich':'Wadenkolben und Stempel'}],
['lancador','shoulder_launcher','Schulterwerfer','Bis zu zwei, einer auf jeder Schulter. Er folgt deinem Blick und beginnt in Bronze.',{'Slot':'Schulter, zwei Plätze','Schüsse':'8 in Bronze, 16 in Netherit','Tasten':'Y rechts, N links','Bewegt sich':'Rohr, Trommel, Verschluss und Patrone'}],
['visor','targeting_visor','Zielvisier','Zeigt, wo jeder Werfer trifft, samt Entfernung. Dient auch als Ingenieursbrille aus Create.',{'Slot':'Kopf','Bewegt sich':'Rote Linsen, die ohne Luft erlöschen'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('Im Spiel: {0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'Kupfer'+')':n.endsWith('_oxidized')?' ('+'Oxidiert'+')':n.endsWith('_netherite')?' ('+'Netherit'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="Rezeptmuster" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='Am Schmiedetisch: Vorlage, Bronzeteil und Netheritbarren.';
const mostra=id=>{const R=EG.rec,dim=k=>F('Mechanische Handwerkseinheit, {0} breit und {1} hoch.',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'Ingenieurskabine',dim(id)):id=='shoulder_launcher'?grade(id,'Bronze',dim(id)+' '+'Kommt direkt in Bronze heraus.')+forja(['molde',id,'barra'],id+'_netherite','Netherit',NET)
 :grade(id,'Kupfer',dim(id))+grade(id+'_bronze','Bronze',dim(id+'_bronze')+' '+'Nimmt das Kupferteil sauber oder oxidiert an.')+forja(['molde',id,'barra'],id+'_netherite','Netherit',NET)+forja([id+'_copper','balde'],id+'_oxidized','Kupfer oxidieren','Nebeneinander in der mechanischen Handwerkseinheit. Der Eimer kommt zurück.')+forja([id+'_oxidized','lixa'],id+'_copper','Kupfer reinigen','Nebeneinander in der mechanischen Handwerkseinheit, mit jedem Schmirgelpapier aus Create.')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'Kabine']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'Brustteil, Gürtel, zwei Beine und Visier. Ohne Werfer: Mit Kupfer feuern sie nicht.':'Brustteil, Gürtel, zwei Beine, Visier und zwei Werfer, von Kupfer bis zum gewählten Metall.';
 $('#tn').textContent='Kabine und Rückentank aus Create sind nicht mitgezählt.'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['Brust','H','#33ebff'],['Brust','J','#f82423'],['Gürtel','K','#cd5cab'],['Gürtel','U','#ff9900'],['Rechtes Bein','I','#c8ff84'],['Linkes Bein','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('Taste {0}',k):'gesperrt'}</div>`).join('');
 $('#num').innerHTML=[[n,'offene Ampullen'],[c?0:N?16:8,'Schüsse je Schulterwerfer'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'Wirkung pro Injektion'],[N?45:30,'Injektionen pro Tank']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'Mit Kupfer feuert auf der Schulter nur die Kartoffelkanone aus Create.':N?'Sechs Ampullen gibt es nur mit Netherit und Übermenschlicher Kapazität.':'Mit Bronze funktioniert der Werfer.'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['Luft pro Injektion','30','Ein kupferner Rückentank fasst 900.'],['Luft pro Schuss','15','Null macht Schüsse kostenlos.'],['Luftverbrauch von Netherit','67%','Der normalen Kosten.'],['Trankdauer mit Netherit','150%','Der normalen Zeit.'],['Dosen pro Ampulle','8','Von 1 bis 64.'],['Abklingzeit der Injektion','10 ticks','Eine halbe Sekunde.'],['Magazin des Bronzewerfers','8','Netherit fasst doppelt so viele.'],['Abklingzeit des Schusses','20 ticks','Eine Sekunde pro Werfer.'],['Geschossgeschwindigkeit','2,0','Ein von Hand geworfener Trank hat 0,5, eine Perle 1,5.'],['Explosionsstärke der Feuerkugel','1','Wie beim Ghast. Null legt nur Feuer.'],['Luftreserve der Kabine','1.800','Wird bei leerer Kabine gespeichert.'],['U/min pro Lufteinheit','4','Kleiner füllt schneller.'],['Belastung durch die Kabine','4 SU pro U/min','Bei 64 U/min sind das 256 SU.']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','Bauen','Kupfernes Brustteil und Kabine in der mechanischen Handwerkseinheit. Die anderen Teile kommen später.'],['elixir_gear','Anlegen','Rechtsklick mit dem Teil in der Hand, über das Curios-Inventar oder in der Kabine.'],['cano','Luft auffüllen','Trage einen Rückentank aus Create, als Brustrüstung oder im Rückenslot. Schließ hinten an der Kabine eine Welle an, um ihn zu füllen.'],['frasco','Laden','Leg in der Kabine Tränke in die Ampullen und Munition in die Werfer.'],['shoulder_launcher','Einsetzen','Eine Taste pro Ampulle, eine pro Schulter. Die Anzeige rechts zeigt Dosen, Schüsse und Druck.']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('Ampulle {0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'Feuern'}<br><span class="soft">${'Rechte Schulter'}</span>`],['N',`${'Feuern'}<br><span class="soft">${'Linke Schulter'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','Schuss und Nachladen'],['cena_cabine','Besuch in der Kabine'],['cena_ar','Luft weg und wieder da'],['cena_passos','Gehen']].map(bt).join('');
$('#sons').innerHTML=[['Ganzer Anzug',[['suit_equip','Teil anlegen',2],['suit_unequip','Teil ablegen',2],['visor_equip','Visier geht an'],['suit_step','Hydraulischer Schritt',4],['suit_breathe','Dampfstoß',3],['suit_sputter','Anzug stottert',2],['suit_power_down','Druck fällt'],['suit_power_up','Druck kehrt zurück']]],
['Injektion',[['inject','Trank injizieren',3],['inject_empty','Leere Ampulle'],['inject_locked','Gesperrtes Ventil']]],
['Schultern und Visier',[['launcher_fire','Werferschuss',3],['launcher_breech_open','Verschluss öffnet',2],['launcher_drum','Trommel dreht',2],['launcher_breech_close','Verschluss schließt',2],['launcher_empty','Leerer Werfer'],['launcher_refused','Zu schwacher Kern'],['cannon_fire','Schuss der Kartoffelkanone',3],['potato_cloud','Kartoffelwolke',2],['visor_lock','Ziel gefunden']]],
['Kabine',[['cabin_door_open','Tür öffnet',2],['cabin_door_close','Tür schließt',2],['cabin_seal','Abdichtung'],['cabin_release','Dampf ablassen'],['cabin_fill','Tank füllt sich',2],['cabin_full','Tank voll'],['cabin_supply','Automatisches Nachfüllen',2],['cabin_pump','Pumpe arbeitet',3],['cabin_busy','Kabine besetzt'],['cabin_place','Kabine aufstellen',2],['cabin_break','Kabine abbauen',2]]],
['Kabinenbildschirm',[['ui_key','Tastenschild anklicken'],['ui_key_set','Neue Taste gesetzt'],['ui_potion_in','Trank einsetzen',2],['ui_potion_out','Trank entnehmen',2],['ui_ammo','Munition laden',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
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
