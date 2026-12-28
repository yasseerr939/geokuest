(()=>{
"use strict";
const flags=(window.GEO_HISTORICAL_FLAGS||[]).filter(f=>f.classic);
const passport=document.querySelector("main .passport-section");
if(!passport||!flags.length||passport.querySelector("#codice"))return;
const storeKey="geokuest.historical-flags.v1";
let known=new Set(),page=0,mode="all";
function readKnown(){
  try{
    const ids=JSON.parse(localStorage.getItem(storeKey)||"{}").known;
    known=new Set(Array.isArray(ids)?ids:[]);
  }catch{known=new Set()}
}
readKnown();
const total=()=>flags.filter(f=>known.has(f.id)).length;
const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const serial=i=>String(i+1).padStart(3,"0");
const palettes=[
  ["#76512a","#e9ce8d","#f8eaca"],
  ["#315c4d","#b8c6a3","#f3edce"],
  ["#854837","#d5a48a","#f9ebce"],
  ["#455779","#b5bfd1","#f5e8ca"]
];
const shapes=["50% / 44%","12px","36% 36% 12px 12px","12px 36% 12px 36%","32% 12px 32% 12px"];
const patterns=[
  "repeating-conic-gradient(from 7deg,transparent 0deg 8deg,var(--foil) 8deg 10deg,transparent 10deg 18deg)",
  "repeating-linear-gradient(45deg,transparent 0 5px,var(--foil) 5px 6px,transparent 6px 11px)",
  "radial-gradient(circle,var(--foil) 1px,transparent 1.8px)",
  "repeating-conic-gradient(from 45deg,var(--foil) 0deg 5deg,transparent 5deg 30deg)",
  "repeating-linear-gradient(0deg,transparent 0 4px,var(--foil) 4px 5px,transparent 5px 10px)"
];
const numbered=flags.map((f,i)=>({f,i}));
passport.classList.add("passport-unified");
const heading=passport.querySelector(".passport-heading");
const cover=passport.querySelector(".passport-cover");
const book=passport.querySelector(".passport-open");
// Open the actual passport once, using its original rendering and saved progress.
if(cover&&book){cover.click();cover.hidden=true;book.hidden=false;book.id="sellos-geograficos";book.querySelector(".close-book")?.remove();}
const national=book?.querySelector(".passport-controls");
if(national){
  const title=document.createElement("h2");title.className="passport-national-title";title.textContent="Sellos geográficos";
  national.prepend(title);
}
const nav=document.createElement("nav");
nav.className="passport-collection-nav";nav.setAttribute("aria-label","Colecciones del pasaporte");
nav.innerHTML='<a href="#sellos-geograficos">Países actuales</a><a href="#codice" class="passport-gold-link">Sellos históricos <span class="passport-historic-count"></span></a>';
heading?.append(nav);

const panel=document.createElement("section");panel.id="codice";panel.className="codice-section";
panel.setAttribute("aria-labelledby","codice-title");
panel.innerHTML='<div class="codice-heading"><div><p class="codice-kicker">Edición dorada · Códice del Explorador</p><h2 id="codice-title">Sellos históricos</h2></div><div class="codice-count"><strong></strong><small>/ '+flags.length+'</small></div></div>'+
'<div class="codice-track" role="progressbar" aria-valuemin="0" aria-valuemax="'+flags.length+'" aria-valuenow="0" aria-label="Sellos históricos conseguidos"><i></i></div>'+
'<div class="codice-toolbar"><label for="codice-filter" class="codice-sr">Filtrar sellos históricos</label><select id="codice-filter"><option value="all">Todos los sellos</option><option value="known">Conseguidos</option><option value="pending">Por descubrir</option></select><a class="codice-play" href="/banderas-historicas/#practica">Conseguir sellos <span aria-hidden="true">→</span></a></div>'+
'<div class="codice-grid" aria-live="polite"></div>'+
'<div class="codice-pagination"><button type="button" class="codice-prev">← Anterior</button><span class="codice-page" aria-live="polite"></span><button type="button" class="codice-next">Siguiente →</button></div>';
passport.append(panel);
const q=s=>panel.querySelector(s),grid=q(".codice-grid"),size=8;
function stamp({f,i}){
  const done=known.has(f.id),p=palettes[Math.floor(i/25)%4],shape=shapes[i%5],patternIndex=Math.floor(i/5)%5;
  const pattern=patterns[patternIndex];
  // Five silhouettes × five engravings × four inks, with an individual accession number.
  const style="--ink:"+p[0]+";--foil:"+p[1]+";--paper:"+p[2]+";--seal-shape:"+shape+";--engraving:"+pattern+";--engraving-size:"+(patternIndex===2?"6px 6px":"auto")+";";
  return '<article class="codice-stamp '+(done?"earned":"pending")+'" style="'+style+'">'+
    '<div class="codice-engraving" aria-hidden="true"><span></span><i></i></div>'+
    '<div class="codice-stamp-meta"><span>N.º '+serial(i)+'</span><span class="codice-stamp-status">'+(done?"Conseguido":"Pendiente")+'</span></div>'+
    '<div class="codice-medallion"><div class="codice-medallion-inner">'+
    (done?'<canvas role="img" aria-label="'+escape(f.name)+'" data-id="'+escape(f.id)+'"></canvas>':'<span class="codice-lock" aria-label="Sello por descubrir"><span></span></span>')+
    '</div></div><strong>'+escape(f.name)+'</strong><small>'+escape(f.period)+'</small>'+
    '<span class="codice-region">'+escape(f.region)+'</span></article>';
}
function draw(){
  const count=total();
  q(".codice-count strong").textContent=count;
  q(".codice-track").setAttribute("aria-valuenow",count);
  q(".codice-track i").style.width=(count/flags.length*100)+"%";
  nav.querySelector(".passport-historic-count").textContent=count+"/"+flags.length;
  const list=numbered.filter(({f})=>mode==="all"||(mode==="known"?known.has(f.id):!known.has(f.id)));
  if(mode==="all")list.sort((a,b)=>Number(known.has(b.f.id))-Number(known.has(a.f.id))||a.i-b.i);
  const pages=Math.max(1,Math.ceil(list.length/size));page=Math.max(0,Math.min(pages-1,page));
  grid.innerHTML=list.slice(page*size,(page+1)*size).map(stamp).join("")||'<p class="codice-empty">'+(mode==="known"?"Aún no has conseguido sellos históricos. Descubre tu primera bandera clásica.":"¡Has completado la colección histórica!")+'</p>';
  grid.querySelectorAll("canvas").forEach(c=>{
    const f=flags.find(f=>f.id===c.dataset.id);
    if(f&&typeof window.GEO_PAINT_HISTORICAL_FLAG==="function")window.GEO_PAINT_HISTORICAL_FLAG(c,f);
  });
  q(".codice-page").textContent=(page+1)+" / "+pages;
  q(".codice-prev").disabled=page===0;
  q(".codice-next").disabled=page===pages-1;
}
function turn(delta){page+=delta;draw();grid.scrollIntoView({block:"start",behavior:"auto"})}
q("select").onchange=e=>{mode=e.target.value;page=0;draw()};
q(".codice-prev").onclick=()=>turn(-1);
q(".codice-next").onclick=()=>turn(1);
window.addEventListener("storage",e=>{if(e.key===storeKey||e.key===null){readKnown();draw()}});
window.addEventListener("pageshow",()=>{readKnown();draw()});
draw();
if(location.hash==="#codice"||location.hash==="#sellos-geograficos"){
  requestAnimationFrame(()=>document.querySelector(location.hash)?.scrollIntoView({block:"start"}));
}
})();
