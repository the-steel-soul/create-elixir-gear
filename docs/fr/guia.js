window.F=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]);
{
const A='../assets/',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const k=EG.icons.indexOf(n);return `<span class="i" style="background-position:${k%8/7*100}% ${(k>>3)/4*100}%"></span>`};
const vid=(n,l)=>`<video src="${A}${n}.mp4" poster="${A}${n}.jpg" muted loop playsinline preload="none" aria-label="${l}"></video>`;
const pick=(el,opts,cur,fn)=>{const d=v=>{el.innerHTML=opts.map(([k,h])=>`<button data-k="${k}" aria-pressed="${k==v}">${h}</button>`).join('')};d(cur);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;d(k);el.querySelector(`[data-k="${k}"]`).focus();fn(k)}};

EG.names={chapa_cobre:'Plaque de cuivre',chapa_ferro:'Plaque de fer',chapa_latao:'Plaque de laiton',frasco:'Fiole',pistao:'Piston',cano:'Tuyau à fluide',couro:'Cuir',mecanismo:'Mécanisme de précision',pocoes:'Alambic',porta:'Porte en fer',carcaca:'Boitier de laiton',liga:'Alliage d’andésite',eixo:'Rotor',canhao:'Canon à pomme de terre',oculos:'Lunettes d’ingénieur',tocha:'Torche de redstone',balde:'Seau d’eau',barra:'Lingot de netherite',molde:'Modèle de forge : amélioration en netherite',lixa:'Papier de verre',engineering_cabin:'Cabine d’ingénierie'};
// animações
const card=([v,n,t])=>`<div>${vid(v,n)}<h3>${n}</h3><p>${t}</p></div>`;
$('#v1').innerHTML=[['completo','Armure complète','Le réservoir en cuivre dans le dos vient de Create.'],['injecao','Injection','Le piston pousse, la vapeur sort et l’engrenage de la ceinture accélère.'],['tiro','Tir','Le canon recule, avec feu et fumée à la bouche. Vidéo à mi-vitesse.'],['recarga','Rechargement','La culasse s’ouvre, la cartouche entre, le barillet tourne et tout se referme. Vidéo à mi-vitesse.'],['vapor','Vapeur','Les échappements crachent de la vapeur tant qu’il y a de la pression.'],['sem-pressao','Sans air','Les lanceurs s’affaissent, la lentille s’éteint et l’armure s’étouffe.'],['cabine','Cabine','Porte, piston et vapeur à l’entrée et à la sortie.'],['canhao','Canon à pomme de terre','Le canon de Create tire depuis l’épaule.'],['batata','Nuage de pomme de terre','Depuis l’épaule, la pomme de terre empoisonnée laisse un nuage de poison.']].map(card).join('');
$('#v2').innerHTML=[['fogos','Feux d’artifice','Une fusée avec étoile explose et inflige des dégâts.'],['mira','Visée et affichage','Trois points marquent l’impact, avec la distance. À droite : ampoules, pression et munitions.']].map(card).join('');

// peças: nome em inglês onde o mod não tem o idioma
const EN=/^(en|pt|es)/.test(document.documentElement.lang)?{}:{hydraulic_belt:'Hydraulic Belt',hydraulic_leg:'Hydraulic Leg',shoulder_launcher:'Shoulder Launcher',targeting_visor:'Targeting Visor'};
const M=[['copper','Cuivre'],['oxidized','Oxydé'],['bronze','Bronze'],['netherite','Netherite']],suf=k=>k=='bronze'?'':'_'+k;
const P=[
['peito','elixir_gear','Elixir Gear','Le noyau. Sans lui, les ampoules ne marchent pas, et son métal décide combien s’ouvrent.',{'Emplacement':'Torse','Ampoules':'2, touches H et J','En mouvement':'Manomètre, deux poussoirs et un piston à chaque bras'}],
['cinto','hydraulic_belt','Ceinture hydraulique','Deux ampoules couchées, une de chaque côté de la boucle.',{'Emplacement':'Taille','Ampoules':'2, touches K et U','En mouvement':'Engrenage de la boucle et deux poussoirs'}],
['perna','hydraulic_leg','Jambe hydraulique','Portez-en une à chaque jambe.',{'Emplacement':'Jambes, deux places','Ampoules':'1 chacune, touches I et O','En mouvement':'Piston du mollet et poussoir'}],
['lancador','shoulder_launcher','Lanceur d’épaule','Jusqu’à deux, un par épaule. Il suit votre visée. Il commence en bronze.',{'Emplacement':'Épaules, deux places','Tirs':'8 en bronze, 16 en netherite','Touches':'Y à droite, N à gauche','En mouvement':'Canon, barillet, culasse et cartouche'}],
['visor','targeting_visor','Visière de visée','Indique où chaque lanceur va toucher, avec la distance. Sert aussi de lunettes d’ingénieur de Create.',{'Emplacement':'Tête','En mouvement':'Lentilles rouges, éteintes sans air'}]];
$('#pl').innerHTML=P.map(([v,i,n,t,d],k)=>`<div class="band ${k%2?'deep':''}"><div class="in peca">${vid(v,n)}<div><h2>${n}</h2>${EN[i]&&EN[i]!=n?`<p class="soft">${F('En jeu : {0}',EN[i])}</p>`:''}<p>${t}</p><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="slots">${M.filter(([m])=>EG.icons.includes(i+suf(m))).map(([m,l])=>`<figure><span class="sl">${ic(i+suf(m))}</span>${l}</figure>`).join('')}</div></div></div></div>`).join('');

// crafting
const nome=n=>EG.names[n]||P.find(p=>n.startsWith(p[1]))[2]+(n.endsWith('_copper')?' ('+'Cuivre'+')':n.endsWith('_oxidized')?' ('+'Oxydé'+')':n.endsWith('_netherite')?' ('+'Netherite'+')':'');
const conta=g=>{const c={};g.flat().forEach(x=>{if(x)c[x]=(c[x]||0)+1});return c};
const lista=c=>Object.entries(c).map(([n,q])=>`<li>${ic(n)}<span><strong>${q}</strong> ${nome(n)}</span></li>`).join('');
const grade=(id,t,sub)=>{const g=EG.rec[id];return `<div class="gui et"><div class="gr" role="img" aria-label="Schéma de la recette" style="grid-template-columns:repeat(${g[0].length},auto)">${g.flat().map(x=>x?`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`:'<span class="ce"></span>').join('')}</div><div><h3>${t}</h3><p>${sub}</p><ul class="mat">${lista(conta(g))}</ul></div></div>`};
const forja=(a,b,t,sub)=>`<div class="gui et"><div class="forja">${a.map(x=>`<span class="ce on" title="${nome(x)}">${ic(x)}</span>`).join('<span>+</span>')}<span>=</span><span class="ce on" title="${nome(b)}">${ic(b)}</span></div><div><h3>${t}</h3><p>${sub}</p></div></div>`;
const NET='À la table de forgeron : modèle, pièce en bronze et lingot de netherite.';
const mostra=id=>{const R=EG.rec,dim=k=>F('Établi mécanique, {0} de large sur {1} de haut.',R[k][0].length,R[k].length);
 $('#rc').innerHTML=id=='engineering_cabin'?grade(id,'Cabine d’ingénierie',dim(id)):id=='shoulder_launcher'?grade(id,'Bronze',dim(id)+' '+'Il sort directement en bronze.')+forja(['molde',id,'barra'],id+'_netherite','Netherite',NET)
 :grade(id,'Cuivre',dim(id))+grade(id+'_bronze','Bronze',dim(id+'_bronze')+' '+'Accepte la pièce en cuivre propre ou oxydée.')+forja(['molde',id,'barra'],id+'_netherite','Netherite',NET)+forja([id+'_copper','balde'],id+'_oxidized','Oxyder le cuivre','Côte à côte dans l’établi mécanique. Le seau est rendu.')+forja([id+'_oxidized','lixa'],id+'_copper','Nettoyer le cuivre','Côte à côte dans l’établi mécanique, avec n’importe quel papier de verre de Create.')};
pick($('#rs'),[...P.map(p=>[p[1],ic(p[1])+p[2]]),['engineering_cabin',ic('engineering_cabin')+'Cabine']],'elixir_gear',mostra);mostra('elixir_gear');
const Q={elixir_gear:1,hydraulic_belt:1,hydraulic_leg:2,targeting_visor:1};
const total=m=>{const c={},add=(id,q)=>Object.entries(conta(EG.rec[id])).forEach(([n,k])=>{if(!n.endsWith('_copper'))c[n]=(c[n]||0)+k*q});
 for(const[id,q]of Object.entries(Q)){add(id,q);if(m!='copper')add(id+'_bronze',q)}
 if(m!='copper')add('shoulder_launcher',2);if(m=='netherite'){c.molde=7;c.barra=7}
 $('#tot').innerHTML=lista(Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1])));
 $('#tq').textContent=m=='copper'?'Plastron, ceinture, deux jambes et visière. Sans lanceurs : le cuivre ne peut pas les faire tirer.':'Plastron, ceinture, deux jambes, visière et deux lanceurs, du cuivre jusqu’au métal choisi.';
 $('#tn').textContent='La cabine et le réservoir dorsal de Create ne sont pas comptés.'};
pick($('#tm'),M.filter(m=>m[0]!='oxidized'),'bronze',total);total('bronze');

// regras
const L={copper:[1,2],bronze:[3,4],netherite:[4,6]},AM=[['Torse','H','#33ebff'],['Torse','J','#f82423'],['Ceinture','K','#cd5cab'],['Ceinture','U','#ff9900'],['Jambe droite','I','#c8ff84'],['Jambe gauche','O','#9fe85a']];let sm='bronze';
const sim=()=>{const n=L[sm][+$('#sup').checked],N=sm=='netherite',c=sm=='copper',m=+$('#min').value,s=m*60*(N?1.5:1);
 $('#mt').textContent=m+' min';$('#amp').innerHTML=AM.map(([p,k,cor],i)=>`<div class="${i<n?'on':''}" style="--c:${cor}"><i></i>${p}<br>${i<n?F('touche {0}',k):'fermée'}</div>`).join('');
 $('#num').innerHTML=[[n,'ampoules ouvertes'],[c?0:N?16:8,'tirs par lanceur d’épaule'],[`${s/60|0}:${String(s%60).padStart(2,'0')}`,'d’effet par injection'],[N?45:30,'injections par réservoir']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
 $('#sn').textContent=c?'À l’épaule, le cuivre ne peut tirer qu’avec le canon à pomme de terre de Create.':N?'Six ampoules : il faut la netherite et Capacité surhumaine.':'Avec le bronze, le lanceur fonctionne.'};
pick($('#sm'),M.filter(m=>m[0]!='oxidized'),sm,k=>{sm=k;sim()});$('#sup').onchange=$('#min').oninput=sim;sim();
$('#cfg tbody').innerHTML=[['Air par injection','30','Un réservoir dorsal en cuivre contient 900.'],['Air par tir','15','Zéro rend les tirs gratuits.'],['Consommation d’air de la netherite','67%','Du coût normal.'],['Durée des potions avec la netherite','150%','Du temps normal.'],['Doses par ampoule','8','De 1 à 64.'],['Délai entre injections','10 ticks','Une demi-seconde.'],['Chargeur du lanceur en bronze','8','La netherite en contient le double.'],['Délai entre tirs','20 ticks','Une seconde, par lanceur.'],['Vitesse du tir','2,0','Une potion lancée à la main est à 0,5 et une perle à 1,5.'],['Puissance d’explosion de la boule de feu','1','Comme le ghast. Zéro met seulement le feu.'],['Réserve d’air de la cabine','1 800','Stockée quand la cabine est vide.'],['Tr/min par unité d’air','4','Plus bas remplit plus vite.'],['Impact de stress de la cabine','4 SU par tr/min','À 64 tr/min, cela fait 256 SU.']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

// como funciona
$('#ps').innerHTML=[['elixir_gear_copper','Fabriquez','Plastron en cuivre et cabine dans l’établi mécanique. Les autres pièces viendront ensuite.'],['elixir_gear','Équipez','Clic droit avec la pièce en main, via l’inventaire Curios ou dans la cabine.'],['cano','Mettez de l’air','Portez un réservoir dorsal de Create, en plastron ou dans l’emplacement du dos. Branchez un rotor derrière la cabine pour le remplir.'],['frasco','Chargez','Dans la cabine, mettez des potions dans les ampoules et des munitions dans les lanceurs.'],['shoulder_launcher','Utilisez','Une touche par ampoule, une par épaule. Le panneau à droite de l’écran montre doses, tirs et pression.']].map(([i,a,b])=>`<li><span class="sl">${ic(i)}</span><h3>${a}</h3><p>${b}</p></li>`).join('');
$('#tk').innerHTML=[...AM.map((a,i)=>[a[1],`${F('Ampoule {0}',i+1)}<br><span class="soft">${a[0]}</span>`]),['Y',`${'Tirer'}<br><span class="soft">${'Épaule droite'}</span>`],['N',`${'Tirer'}<br><span class="soft">${'Épaule gauche'}</span>`]].map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('');

// vídeos: tocam só quando aparecem
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!still&&!v.dataset.stop)v.play().catch(()=>{})}),{rootMargin:'60px'});
$$('video').forEach(v=>{io.observe(v);v.onclick=()=>{v.dataset.stop=v.paused?'':'1';v.paused?v.play().catch(()=>{}):v.pause()}});
// sons: um arquivo por variação, e a cada toque vem a próxima
const vez={},tocando={};
window.EGsom=(n,v=1,b)=>{const i=vez[n]=(vez[n]||0)%v+1,k=v>1?n+i:n,a=new Audio(A+'snd/'+k+'.mp3');if(b){Object.values(tocando).forEach(o=>o.pause());const fim=()=>{if(tocando[n]==a){delete tocando[n];b.classList.remove('on')}};b.classList.add('on');tocando[n]=a;a.onended=a.onpause=a.onerror=fim}a.play().catch(()=>b&&a.onerror());return a};
const bt=([n,t,v=1])=>`<button class="toca" data-n="${n}" data-v="${v}">${t}</button>`;
$('#cenas').innerHTML=[['cena_tiro','Tir et rechargement'],['cena_cabine','Passage en cabine'],['cena_ar','Plus d’air, puis retour'],['cena_passos','Marche']].map(bt).join('');
$('#sons').innerHTML=[['Armure complète',[['suit_equip','Mettre une pièce',2],['suit_unequip','Retirer une pièce',2],['visor_equip','Visière qui s’allume'],['suit_step','Pas hydraulique',4],['suit_breathe','Souffle de vapeur',3],['suit_sputter','Combinaison qui tousse',2],['suit_power_down','Pression qui chute'],['suit_power_up','Pression qui revient']]],
['Injection',[['inject','Injecter une potion',3],['inject_empty','Ampoule vide'],['inject_locked','Valve verrouillée']]],
['Épaules et visière',[['launcher_fire','Tir du lanceur',3],['launcher_breech_open','Culasse qui s’ouvre',2],['launcher_drum','Barillet qui tourne',2],['launcher_breech_close','Culasse qui se ferme',2],['launcher_empty','Lanceur vide'],['launcher_refused','Cœur trop faible'],['cannon_fire','Tir du canon à patates',3],['potato_cloud','Nuage de pomme de terre',2],['visor_lock','Cible trouvée']]],
['Cabine',[['cabin_door_open','Porte qui s’ouvre',2],['cabin_door_close','Porte qui se ferme',2],['cabin_seal','Mise sous pression'],['cabin_release','Décharge de vapeur'],['cabin_fill','Réservoir qui se remplit',2],['cabin_full','Réservoir plein'],['cabin_supply','Ravitaillement automatique',2],['cabin_pump','Pompe en marche',3],['cabin_busy','Cabine occupée'],['cabin_place','Poser la cabine',2],['cabin_break','Casser la cabine',2]]],
['Écran de la cabine',[['ui_key','Cliquer sur une touche'],['ui_key_set','Nouvelle touche définie'],['ui_potion_in','Charger une potion',2],['ui_potion_out','Retirer une potion',2],['ui_ammo','Charger des munitions',2]]]].map(([h,l])=>`<div><h3>${h}</h3>${l.map(bt).join('')}</div>`).join('');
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
