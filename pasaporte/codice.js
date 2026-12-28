(()=>{
"use strict";
const flags=(window.GEO_HISTORICAL_FLAGS||[]).filter(f=>f.classic);
const root=document.querySelector("main");if(!root||!flags.length)return;
let known=new Set(),page=0,mode="all";try{known=new Set(JSON.parse(localStorage.getItem("geokuest.historical-flags.v1")||"{}").known||[])}catch{}
const total=flags.filter(f=>known.has(f.id)).length,escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const panel=document.createElement("section");panel.id="codice";panel.className="codice-section";
panel.innerHTML='<div class="codice-heading"><div><p class="codice-kicker">Colección histórica</p><h2>Códice del Explorador</h2><p>'+total+' de '+flags.length+' sellos descubiertos</p></div><div class="codice-count">'+total+'<small>/ '+flags.length+'</small></div></div><div class="codice-track" role="progressbar" aria-valuemin="0" aria-valuemax="'+flags.length+'" aria-valuenow="'+total+'" aria-label="Sellos históricos"><i style="width:'+(total/flags.length*100)+'%"></i></div><div class="codice-cover"><div class="codice-compass" aria-hidden="true"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="36" stroke-dasharray="2 5"/><path d="M50 10 60 40 90 50 60 60 50 90 40 60 10 50 40 40Z" stroke-width="2"/><path d="M50 10 50 50 90 50 60 40Z M50 90 50 50 10 50 40 60Z" fill="currentColor"/></svg></div><div><h3>Un viaje por los siglos</h3><p>Descubre antiguas enseñas y conserva su sello al acertarlas en el quiz.</p><button class="codice-open">Abrir códice</button></div></div><div class="codice-book" hidden><div class="codice-controls"><label>Mostrar <select aria-label="Filtrar sellos históricos"><option value="all">Todos</option><option value="known">Descubiertos</option><option value="pending">Por descubrir</option></select></label><button class="codice-close">Cerrar códice</button></div><div class="codice-grid"></div><div class="codice-controls"><button class="codice-prev">Anterior</button><span class="codice-page" aria-live="polite"></span><button class="codice-next">Siguiente</button></div></div><a class="codice-play" href="/banderas-historicas/#practica">Descubrir banderas clásicas</a>';
const country=root.querySelector(".passport-section");if(country)country.before(panel);else root.append(panel);
const q=s=>panel.querySelector(s),cover=q(".codice-cover"),book=q(".codice-book"),grid=q(".codice-grid");
function draw(){
 const list=flags.filter(f=>mode==="all"||(mode==="known"?known.has(f.id):!known.has(f.id))),n=Math.max(1,Math.ceil(list.length/12));page=Math.max(0,Math.min(n-1,page));
 grid.innerHTML=list.slice(page*12,page*12+12).map(f=>{let done=known.has(f.id);return '<article class="codice-stamp '+(done?"earned":"pending")+'"><span class="codice-stamp-label">'+(done?"DESCUBIERTA":"POR DESCUBRIR")+'</span>'+(done?'<canvas role="img" data-id="'+escape(f.id)+'"></canvas>':'<div class="codice-seal" aria-hidden="true">?</div>')+'<strong>'+escape(f.name)+'</strong><small>'+escape(f.period)+'</small></article>'}).join("")||'<p class="codice-empty">Todavía no hay sellos en esta selección.</p>';
 grid.querySelectorAll("canvas").forEach(c=>window.GEO_PAINT_HISTORICAL_FLAG(c,flags.find(f=>f.id===c.dataset.id)));
 q(".codice-page").textContent=(page+1)+" / "+n;q(".codice-prev").disabled=page===0;q(".codice-next").disabled=page===n-1;
}
function open(){cover.hidden=true;book.hidden=false;draw()}
q(".codice-open").onclick=open;q(".codice-close").onclick=()=>{book.hidden=true;cover.hidden=false};q("select").onchange=e=>{mode=e.target.value;page=0;draw()};q(".codice-next").onclick=()=>{page++;draw()};q(".codice-prev").onclick=()=>{page--;draw()};
if(location.hash==="#codice"){open();requestAnimationFrame(()=>panel.scrollIntoView({block:"start"}))}
})();
