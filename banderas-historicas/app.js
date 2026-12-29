(() => {
"use strict";
const flags=window.GEO_HISTORICAL_FLAGS, byId=new Map(flags.map(f=>[f.id,f]));
const classics=flags.filter(f=>f.classic);
const $=id=>document.getElementById(id);
const esc=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sourceLinks=f=>(f.sources||[f.source]).map((url,i)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+(i===0?'Consultar fuente ↗':'Referencia adicional '+i+' ↗')+'</a>').join(" ");
const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const STORE="geokuest.historical-flags.v1";
let progress={known:[],errors:[]};
try{const p=JSON.parse(localStorage.getItem(STORE)||"{}");for(const key of ["known","errors"]){if(Array.isArray(p?.[key]))progress[key]=[...new Set(p[key].filter(id=>byId.has(id)))];}}catch{}
function save(){try{localStorage.setItem(STORE,JSON.stringify(progress))}catch{}updateProgress()}
function updateProgress(){
 $("known").textContent=classics.filter(f=>progress.known.includes(f.id)).length+" / "+classics.length;
 $("progress-fill").style.width=(classics.filter(f=>progress.known.includes(f.id)).length/classics.length*100)+"%";
 const bar=$("progress-fill").parentElement;bar.setAttribute("aria-valuemax",classics.length);bar.setAttribute("aria-valuenow",classics.filter(f=>progress.known.includes(f.id)).length);
 $("review").disabled=!progress.errors.length;$("retry").disabled=!progress.errors.length;
 $("review-link").textContent=progress.errors.length?"Repasar errores ("+progress.errors.length+")":"Practicar";
}
const paint=window.GEO_PAINT_HISTORICAL_FLAG;
const types=[...new Set(flags.map(f=>f.type))],regions=["Europa","Asia","África","América","Oceanía"];
function fillSelect(id,values){const el=$(id);values.forEach(v=>{const opt=document.createElement("option");opt.value=v;opt.textContent=v;el.append(opt)})}
for(const id of ["type","quiz-type"])fillSelect(id,types);
for(const id of ["region","quiz-region"])fillSelect(id,regions);
function matching(type,region,era){return flags.filter(f=>(era==="all"||(era==="classic"?f.classic:!f.classic))&&(!type||f.type===type)&&(!region||f.region.split(" y ").includes(region)))}
let atlasLimit=18;
function renderAtlas(){
 const query=normalize($("search").value.trim()),items=matching($("type").value,$("region").value,$("era").value).filter(f=>!query||normalize([f.name,f.period,f.region,f.area,f.type,f.design,f.note].join(" ")).includes(query));
 $("count").textContent=Math.min(items.length,atlasLimit)+" de "+items.length;$("more").hidden=items.length<=atlasLimit;$("empty").hidden=items.length!==0;
 $("cards").innerHTML=items.slice(0,atlasLimit).map(f=>'<article class="flag-card"><div class="flag-frame"><canvas role="img" data-id="'+f.id+'"></canvas></div><div class="flag-body"><span class="flag-meta">'+esc(f.type)+' · '+esc(f.region)+'</span><h3>'+esc(f.name)+'</h3><span class="flag-date">'+esc(f.period)+'</span><span class="flag-area">'+esc(f.area)+'</span>'+(progress.known.includes(f.id)?'<span class="flag-meta is-known">Acertada en práctica</span>':'')+'<details><summary>Contexto y fuente</summary><p>'+esc(f.note)+'</p><p><strong>Diseño:</strong> '+esc(f.design)+'</p>'+sourceLinks(f)+'</details></div></article>').join("");
 $("cards").querySelectorAll("canvas").forEach(c=>paint(c,byId.get(c.dataset.id)));
}
function tab(view,scroll=true){
 const isAtlas=view==="atlas";
 $("atlas").hidden=!isAtlas;$("practica").hidden=isAtlas;
 $("atlas-tab").setAttribute("aria-pressed",String(isAtlas));$("quiz-tab").setAttribute("aria-pressed",String(!isAtlas));
 if(isAtlas)renderAtlas();else updateAvailability();
 if(scroll)document.querySelector(".view-tabs").scrollIntoView({block:"start",behavior:"auto"});
}
function quizPool(){return matching($("quiz-type").value,$("quiz-region").value,$("quiz-era").value)}
function updateAvailability(){
 const count=quizPool().length,requested=$("quiz-length").value,n=requested==="all"?count:Math.min(count,Number(requested));
 $("quiz-availability").textContent=count?count+" banderas disponibles · "+n+" preguntas en esta sesión.":"No hay banderas con estos filtros. Selecciona otra combinación.";
 $("start").disabled=!count;
}
let run=[],idx=0,correct=0,answered=false,misses=[];
function viewPractice(part){
 for(const id of ["setup","quiz","results"])$(id).hidden=id!==part;
 document.body.classList.toggle("in-session",part!=="setup");
}
function start(review=false){
 const pool=review?progress.errors.map(id=>byId.get(id)).filter(Boolean):quizPool();
 if(!pool.length)return;
 const length=review||$("quiz-length").value==="all"?pool.length:Math.min(pool.length,Number($("quiz-length").value));
 run=shuffle(pool).sort((a,b)=>Number(progress.known.includes(a.id))-Number(progress.known.includes(b.id))).slice(0,length);idx=0;correct=0;misses=[];answered=false;
 viewPractice("quiz");tab("practica",false);renderQuestion();
}
function renderQuestion(){
 const f=run[idx];answered=false;$("quiz").classList.remove("answered");
 $("question").textContent=f.id==="reuss"?"¿Qué principado utilizó este tricolor hasta 1918?":f.id==="libya"?"¿Qué reino utilizó esta bandera entre 1951 y 1969?":"¿A qué entidad histórica pertenecía esta bandera?";
 $("step").textContent="Pregunta "+(idx+1)+" de "+run.length;
 $("score").textContent=correct+(correct===1?" acierto":" aciertos");$("quiz-fill").style.width=(idx/run.length*100)+"%";
 $("feedback").hidden=true;$("feedback").textContent="";$("next").hidden=true;
 paint($("question-flag"),f,true);
 // Las opciones provienen del catálogo, pero no se duplica ninguna entidad.
 const other=flags.filter(candidate=>candidate.id!==f.id&&candidate.name.split(" · ")[0]!==f.name.split(" · ")[0]&&candidate.classic===f.classic&&candidate.design!==f.design&&(!candidate.artKey||candidate.artKey!==f.artKey));
 const sharesRegion=candidate=>candidate.region.split(" y ").some(region=>f.region.split(" y ").includes(region));
 const distractors=[...shuffle(other.filter(c=>c.type===f.type)),...shuffle(other.filter(c=>c.type!==f.type&&sharesRegion(c))),...shuffle(other.filter(c=>c.type!==f.type&&!sharesRegion(c)))];
 const identities=new Set([f.name.split(" · ")[0]]);
 const picks=distractors.filter(c=>{const key=c.name.split(" · ")[0];if(identities.has(key))return false;identities.add(key);return true});
 const options=shuffle([f,...picks.slice(0,3)]);
 $("options").innerHTML=options.map(o=>'<button class="option" data-id="'+o.id+'">'+esc(o.name)+'</button>').join("");
 $("options").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>answer(b.dataset.id)));
 window.scrollTo({top:0,behavior:"auto"});$("question").tabIndex=-1;$("question").focus({preventScroll:true});
}
function answer(id){
 if(answered||!byId.has(id)||![...$("options").querySelectorAll("button")].some(b=>b.dataset.id===id))return;answered=true;$("quiz").classList.add("answered");
 const f=run[idx],ok=id===f.id;
 if(ok){correct++;if(!progress.known.includes(f.id))progress.known.push(f.id);progress.errors=progress.errors.filter(e=>e!==f.id)}
 else{misses.push(f);if(!progress.errors.includes(f.id))progress.errors.push(f.id)}
 save();$("score").textContent=correct+(correct===1?" acierto":" aciertos");
 $("quiz-fill").style.width=((idx+1)/run.length*100)+"%";
 $("options").querySelectorAll("button").forEach(b=>{b.disabled=true;b.hidden=b.dataset.id!==f.id&&b.dataset.id!==id;if(b.dataset.id===f.id){b.classList.add("correct");b.textContent="✓ "+b.textContent}else if(b.dataset.id===id){b.classList.add("wrong");b.textContent="✕ "+b.textContent}});
 $("feedback").innerHTML="<strong>"+(ok?(f.classic?"¡Correcto! Sello registrado en tu códice.":"¡Correcto!"):"Respuesta correcta: "+esc(f.name)+"")+"</strong><p>"+esc(f.period)+" · "+esc(f.area)+"</p><details><summary>Contexto y fuente</summary><p>"+esc(f.note)+"</p>"+sourceLinks(f)+"</details>";
 $("feedback").setAttribute("role","status");$("feedback").hidden=false;$("next").textContent=idx+1===run.length?"Ver resultados":"Siguiente pregunta";$("next").hidden=false;
 $("next").focus({preventScroll:true});
}
function finish(){
 viewPractice("results");$("result-score").textContent=correct+" / "+run.length;
 $("result-summary").textContent=correct===run.length?"Todas correctas. Puedes ampliar la selección y practicar otras épocas.":"Revisa las banderas que te costaron más y vuelve a practicar.";
 $("result-review").innerHTML=misses.map(f=>'<div class="result-item"><strong>'+esc(f.name)+'</strong><span>'+esc(f.period)+'</span></div>').join("");
 updateProgress();$("results").scrollIntoView({block:"start"});
}
function setup(){viewPractice("setup");tab("practica");updateAvailability()}
function goAtlas(){if(!$("quiz").hidden&&!confirm("¿Salir de esta sesión? Los aciertos y errores ya respondidos se conservan."))return;viewPractice("setup");tab("atlas")}
$("open-atlas").addEventListener("click",goAtlas);$("atlas-tab").addEventListener("click",goAtlas);
$("quiz-tab").addEventListener("click",()=>tab("practica"));
$("quick-quiz").addEventListener("click",()=>{tab("practica");if($("quiz").hidden)setup()});
$("review-link").addEventListener("click",e=>{e.preventDefault();if(!$("quiz").hidden){tab("practica");return}setup();if(progress.errors.length)start(true)});
$("start").addEventListener("click",()=>start());$("review").addEventListener("click",()=>start(true));
$("next").addEventListener("click",()=>{if(!answered)return;idx++;idx<run.length?renderQuestion():finish()});
$("quit").addEventListener("click",()=>{if(confirm("¿Salir de esta sesión? Los aciertos y errores ya respondidos se conservan."))setup()});
$("again").addEventListener("click",setup);$("retry").addEventListener("click",()=>start(true));$("back-atlas").addEventListener("click",goAtlas);
for(const id of ["search","type","region","era"])$(id).addEventListener(id==="search"?"input":"change",()=>{atlasLimit=18;renderAtlas()});
$("more").addEventListener("click",()=>{atlasLimit+=18;renderAtlas()});
for(const id of ["quiz-type","quiz-region","quiz-length","quiz-era"])$(id).addEventListener("change",updateAvailability);
["ottoman","lippe","tahiti"].forEach((id,i)=>paint($("hero-flag-"+(i+1)),byId.get(id)));
renderAtlas();updateProgress();updateAvailability();if(location.hash==="#practica")setup();
})();
