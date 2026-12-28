(() => {
"use strict";
const flags=window.GEO_HISTORICAL_FLAGS, byId=new Map(flags.map(f=>[f.id,f]));
const $=id=>document.getElementById(id);
const esc=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const STORE="geokuest.historical-flags.v1";
let progress={known:[],errors:[]};
try{const p=JSON.parse(localStorage.getItem(STORE)||"{}");for(const key of ["known","errors"]){if(Array.isArray(p?.[key]))progress[key]=[...new Set(p[key].filter(id=>byId.has(id)))];}}catch{}
function save(){try{localStorage.setItem(STORE,JSON.stringify(progress))}catch{}updateProgress()}
function updateProgress(){
 $("known").textContent=progress.known.length+" / "+flags.length;
 $("progress-fill").style.width=(progress.known.length/flags.length*100)+"%";
 const bar=$("progress-fill").parentElement;bar.setAttribute("aria-valuemax",flags.length);bar.setAttribute("aria-valuenow",progress.known.length);
 $("review").disabled=!progress.errors.length;$("retry").disabled=!progress.errors.length;
 $("review-link").textContent=progress.errors.length?"Repasar errores ("+progress.errors.length+")":"Practicar";
}
function paint(canvas,f,quiz=false){
 const h=240,w=Math.round(h*f.ratio);canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext("2d"); if(!ctx)return;
 canvas.setAttribute("aria-label",quiz?f.design:"Bandera histórica: "+f.name+". "+f.design);
 const rect=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(x*w,y*h,a*w,b*h)};
 const poly=(points,c)=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h));ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 const star=(x,y,r,n=5,color="#fff",rotation=-Math.PI/2)=>{ctx.beginPath();for(let i=0;i<2*n;i++){let a=rotation+i*Math.PI/n,d=h*r*(i%2?.4:1);let px=x*w+d*Math.cos(a),py=y*h+d*Math.sin(a);i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fillStyle=color;ctx.fill()};
 const circle=(x,y,r,c)=>{ctx.beginPath();ctx.arc(x*w,y*h,r*h,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()};
 const crescent=(x,y,r,bg)=>{circle(x,y,r,"#fff");circle(x+r*.36/f.ratio,y,r*.79,bg)};
 if(f.bands){const weights=f.weights||f.bands.map(()=>1),total=weights.reduce((a,b)=>a+b,0);let y=0;f.bands.forEach((color,i)=>{const a=weights[i]/total;rect(0,y,1,a+.001,color);y+=a})}
 switch(f.draw){
  case "ottoman":rect(0,0,1,1,"#d52131");crescent(.36,.5,.25,"#d52131");star(.59,.5,.13,5,"#fff",Math.PI);break;
  case "hejaz":poly([[0,0],[.4,.5],[0,1]],"#d22130");break;
  case "iraq":poly([[0,0],[.25,1/3],[.25,2/3],[0,1]],"#d3212e");star(.125,1/3,.105,7);star(.125,2/3,.105,7);break;
  case "egypt":rect(0,0,1,1,"#087c43");crescent(.45,.5,.31,"#087c43");star(.52,.35,.075);star(.625,.5,.075);star(.52,.65,.075);break;
  case "libya":crescent(.48,.5,.17,"#111");star(.585,.5,.088);break;
  case "texas":rect(0,0,1,.5,"#fff");rect(0,.5,1,.5,"#bf142d");rect(0,0,1/3,1,"#082b64");star(1/6,.5,.25);break;
  case "south-yemen":poly([[0,0],[1/3,.5],[0,1]],"#74c7ed");star(1/9,.5,.12,5,"#d21f2a",0);break;
  case "uar":star(.36,.5,.105,5,"#008844");star(.64,.5,.105,5,"#008844");break;
 }
}
const types=[...new Set(flags.map(f=>f.type))],regions=["Europa","Asia","África","América","Oceanía"];
function fillSelect(id,values){const el=$(id);values.forEach(v=>{const opt=document.createElement("option");opt.value=v;opt.textContent=v;el.append(opt)})}
for(const id of ["type","quiz-type"])fillSelect(id,types);
for(const id of ["region","quiz-region"])fillSelect(id,regions);
function matching(type,region){return flags.filter(f=>(!type||f.type===type)&&(!region||f.region.split(" y ").includes(region)))}
function renderAtlas(){
 const query=normalize($("search").value.trim()),items=matching($("type").value,$("region").value).filter(f=>!query||normalize([f.name,f.period,f.region,f.area,f.type,f.design,f.note].join(" ")).includes(query));
 $("count").textContent=items.length+" de "+flags.length;$("empty").hidden=items.length!==0;
 $("cards").innerHTML=items.map(f=>'<article class="flag-card"><div class="flag-frame"><canvas role="img" data-id="'+f.id+'"></canvas></div><div class="flag-body"><span class="flag-meta">'+esc(f.type)+' · '+esc(f.region)+'</span><h3>'+esc(f.name)+'</h3><span class="flag-date">'+esc(f.period)+'</span><span class="flag-area">'+esc(f.area)+'</span>'+(progress.known.includes(f.id)?'<span class="flag-meta is-known">Acertada en práctica</span>':'')+'<details><summary>Contexto y fuente</summary><p>'+esc(f.note)+'</p><p><strong>Diseño:</strong> '+esc(f.design)+'</p><a href="'+esc(f.source)+'" target="_blank" rel="noopener noreferrer">'+esc(f.reference)+' ↗</a></details></div></article>').join("");
 $("cards").querySelectorAll("canvas").forEach(c=>paint(c,byId.get(c.dataset.id)));
}
function tab(view,scroll=true){
 const isAtlas=view==="atlas";
 $("atlas").hidden=!isAtlas;$("practica").hidden=isAtlas;
 $("atlas-tab").setAttribute("aria-pressed",String(isAtlas));$("quiz-tab").setAttribute("aria-pressed",String(!isAtlas));
 if(isAtlas)renderAtlas();else updateAvailability();
 if(scroll)document.querySelector(".view-tabs").scrollIntoView({block:"start",behavior:"auto"});
}
function quizPool(){return matching($("quiz-type").value,$("quiz-region").value)}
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
 run=shuffle(pool).slice(0,length);idx=0;correct=0;misses=[];answered=false;
 viewPractice("quiz");tab("practica",false);renderQuestion();
}
function renderQuestion(){
 const f=run[idx];answered=false;
 $("question").textContent=f.id==="reuss"?"¿Qué principado utilizó este tricolor hasta 1918?":f.id==="libya"?"¿Qué reino utilizó esta bandera entre 1951 y 1969?":"¿A qué entidad histórica pertenecía esta bandera?";
 $("step").textContent="Pregunta "+(idx+1)+" de "+run.length;
 $("score").textContent=correct+(correct===1?" acierto":" aciertos");$("quiz-fill").style.width=(idx/run.length*100)+"%";
 $("feedback").hidden=true;$("feedback").textContent="";$("next").hidden=true;
 paint($("question-flag"),f,true);
 // Las opciones provienen del catálogo, pero no se duplica ninguna entidad.
 const other=flags.filter(candidate=>candidate.id!==f.id);
 const sharesRegion=candidate=>candidate.region.split(" y ").some(region=>f.region.split(" y ").includes(region));
 const distractors=[...shuffle(other.filter(c=>c.type===f.type)),...shuffle(other.filter(c=>c.type!==f.type&&sharesRegion(c))),...shuffle(other.filter(c=>c.type!==f.type&&!sharesRegion(c)))];
 const options=shuffle([f,...distractors.slice(0,3)]);
 $("options").innerHTML=options.map(o=>'<button class="option" data-id="'+o.id+'">'+esc(o.name)+'</button>').join("");
 $("options").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>answer(b.dataset.id)));
 window.scrollTo({top:0,behavior:"auto"});$("question").tabIndex=-1;$("question").focus({preventScroll:true});
}
function answer(id){
 if(answered||!byId.has(id))return;answered=true;
 const f=run[idx],ok=id===f.id;
 if(ok){correct++;if(!progress.known.includes(f.id))progress.known.push(f.id);progress.errors=progress.errors.filter(e=>e!==f.id)}
 else{misses.push(f);if(!progress.errors.includes(f.id))progress.errors.push(f.id)}
 save();$("score").textContent=correct+(correct===1?" acierto":" aciertos");
 $("quiz-fill").style.width=((idx+1)/run.length*100)+"%";
 $("options").querySelectorAll("button").forEach(b=>{b.disabled=true;if(b.dataset.id===f.id){b.classList.add("correct");b.textContent="✓ "+b.textContent}else if(b.dataset.id===id){b.classList.add("wrong");b.textContent="✕ "+b.textContent}});
 $("feedback").innerHTML="<strong>"+(ok?"Correcto.":"La respuesta correcta es:")+" "+esc(f.name)+"</strong><p>"+esc(f.period)+" · "+esc(f.area)+"</p><p>"+esc(f.note)+"</p><a href='"+esc(f.source)+"' target='_blank' rel='noopener noreferrer'>Consultar fuente ↗</a>";
 $("feedback").hidden=false;$("next").textContent=idx+1===run.length?"Ver resultados":"Siguiente pregunta";$("next").hidden=false;
 $("feedback").scrollIntoView({block:"nearest",behavior:"auto"});$("next").focus({preventScroll:true});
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
for(const id of ["search","type","region"])$(id).addEventListener(id==="search"?"input":"change",renderAtlas);
for(const id of ["quiz-type","quiz-region","quiz-length"])$(id).addEventListener("change",updateAvailability);
["egypt","tanganyika","tahiti"].forEach((id,i)=>paint($("hero-flag-"+(i+1)),byId.get(id)));
renderAtlas();updateProgress();updateAvailability();if(location.hash==="#practica")setup();
})();
