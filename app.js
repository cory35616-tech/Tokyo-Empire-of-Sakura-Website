const $ = (s)=>document.querySelector(s);
const districtList=$('#district-list');
const fallbackDistricts=[
{name:'Shinjuku',jp:'新宿',identity:'Neon canyon of host clubs, karaoke towers and Sakura back rooms.',landmarks:['Sakura Honbu Tower','Kabuki-cho Gate','Omoide Alley'],factions:['Sakura Organization','Shinjuku Breakers']},
{name:'Shibuya',jp:'渋谷',identity:'Street culture, scramble crossings, racing meetups under the tracks.',landmarks:['Scramble Crossing','Center Gai'],factions:['Redline Division','Shibuya Kings']},
{name:'Roppongi',jp:'六本木',identity:'Glass towers, foreign money, champagne rooms and quiet knives.',landmarks:['Roppongi Hills'],factions:['Sakura Organization']},
{name:'Akihabara',jp:'秋葉原',identity:'Electric town: arcades, component alleys, grey-market data brokers.',landmarks:['Electric Town Gate'],factions:['Ghost Division']},
{name:'Ginza',jp:'銀座',identity:'Marble retail, tailored money, showroom supercars idling.',landmarks:['Ginza Crossing'],factions:['Elite Faction']},
{name:'Harajuku',jp:'原宿',identity:'Fashion tribes, backstreet ateliers, youth running the night.',landmarks:['Takeshita Street'],factions:['Street Crews']},
{name:'Tokyo Bay',jp:'東京湾',identity:'Container yards, cold water, cranes that never sleep.',landmarks:['Container Terminal'],factions:['Port Crews']},
{name:'Yokohama',jp:'横浜',identity:'Rival port city: old warehouses, ferris wheel, foreign crews.',landmarks:['Red Brick Warehouse'],factions:['Harbor Syndicate']},
{name:'Hakone Touge',jp:'箱根峠',identity:'Mountain switchbacks, guardrails, engine echo at 2 a.m.',landmarks:['Mountain Pass'],factions:['Touge Racers']}
];
let districts=fallbackDistricts;
function renderDistricts(){districtList.innerHTML='';districts.forEach((d,i)=>{const b=document.createElement('button');b.className='district-button'+(i===0?' active':'');b.innerHTML=`<span class="num">0${i+1}</span><span><strong>${d.name.toUpperCase()}</strong><small>${d.jp||'TOKYO DISTRICT'}</small></span>`;b.addEventListener('click',()=>selectDistrict(i));districtList.appendChild(b)});selectDistrict(0)}
function selectDistrict(i){const d=districts[i];document.querySelectorAll('.district-button').forEach((b,n)=>b.classList.toggle('active',n===i));$('#district-jp').textContent=d.jp||'東京';$('#district-name').textContent=d.name.toUpperCase();$('#district-desc').textContent=d.identity;$('#district-index').textContent=`0${i+1} / 09`;$('#district-tags').innerHTML=(d.landmarks||[]).slice(0,3).map(x=>`<span>${x}</span>`).join('')}
fetch('data/districts.json').then(r=>r.json()).then(x=>{if(Array.isArray(x)&&x.length===9)districts=x;renderDistricts()}).catch(renderDistricts);
fetch('data/characters.json').then(r=>r.json()).then(chars=>{$('#character-strip').innerHTML=chars.slice(0,14).map(c=>`<div class="character-chip"><b>${c.name}</b><span>${c.alias?c.alias+' · ':''}${c.role} / ${(c.faction||'').replaceAll('&','&amp;')}</span></div>`).join('')}).catch(()=>$('#character-strip').textContent='Character roster is available in the project data package.');
const menu=$('.menu');menu.addEventListener('click',()=>document.querySelector('.topbar nav').classList.toggle('open'));
document.querySelectorAll('.topbar nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topbar nav').classList.remove('open')));