const districtInfo=[
["新宿","SHINJUKU","A neon canyon of towering signs, hidden rooms and rival crews. The empire's pulse beats loudest here.",["NEON NIGHTLIFE","FACTION TERRITORY","URBAN EXPLORATION"]],
["渋谷","SHIBUYA","The city's restless heartbeat: crowded crossings, street culture, late-night meetups and rival crews.",["STREET CULTURE","NIGHTLIFE","CITY CROSSING"]],
["銀座","GINZA","Polished avenues, private power and luxury storefronts conceal a district where influence is currency.",["LUXURY","ELITE FACTIONS","HIGH SOCIETY"]],
["浅草","ASAKUSA","Lantern-lit streets and historic temple grounds carry the old spirit of Tokyo into a changing age.",["HERITAGE","TEMPLES","HIDDEN HISTORY"]],
["お台場","ODAIBA","A waterfront frontier of futuristic architecture, broad promenades and industrial secrets.",["WATERFRONT","FUTURE FRONTIER","COASTAL ROUTES"]],
["上野","UENO","Museum avenues, green spaces and quiet neighborhoods offer a different rhythm beneath the city lights.",["PARKLAND","CULTURE","WILDLIFE"]],
["秋葉原","AKIHABARA","Electric signs, arcades and specialist alleys form a maze of technology, commerce and underground deals.",["TECHNOLOGY","ARCADES","UNDERGROUND NETWORK"]],
["六本木","ROPPONGI","Glass towers, galleries and after-hours rooms form a playground for the city's most powerful factions.",["SKYLINE","NIGHTLIFE","ELITE DISTRICT"]],
["東京湾","TOKYO BAY","Container terminals, shipyards and open water mark the edge of the metropolis — and the next frontier.",["PORT INDUSTRY","OPEN WATER","FINAL FRONTIER"]]
];
const nav=[...document.querySelectorAll(".district")];
function selectDistrict(i){const d=districtInfo[i];if(!d)return;nav.forEach((b,n)=>b.classList.toggle("active",n===i));document.querySelector("#district-jp").textContent=d[0];document.querySelector("#district-title").textContent=d[1];document.querySelector("#district-description").textContent=d[2];document.querySelector("#district-count").textContent=String(i+1).padStart(2,"0")+" / 09";document.querySelector("#district-tags").innerHTML=d[3].map(t=>"<span>"+t+"</span>").join("");}
nav.forEach(b=>b.addEventListener("click",()=>selectDistrict(Number(b.dataset.index))));
const menu=document.querySelector(".menu");menu.addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("open"));
document.querySelectorAll(".topbar nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".topbar nav").classList.remove("open")));
fetch("content/districts.json").then(r=>r.ok?r.json():Promise.reject()).then(data=>{if(Array.isArray(data)&&data.length===9){const names=data.map(x=>String(x.name||x.district||"").toUpperCase());nav.forEach((b,i)=>{if(names[i])b.querySelector("b").textContent=names[i]});}}).catch(()=>{});
