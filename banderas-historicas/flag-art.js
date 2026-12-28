window.GEO_PAINT_HISTORICAL_FLAG=function(canvas,f,quiz=false){
 const h=240,w=Math.round(h*f.ratio);canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext("2d"); if(!ctx)return;
 canvas.setAttribute("aria-label",quiz?f.design:"Bandera histórica: "+f.name+". "+f.design);
 canvas.dataset.paintId=f.id;
 if(f.svg){const img=new Image();img.onload=()=>{if(canvas.dataset.paintId===f.id)ctx.drawImage(img,0,0,w,h)};img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(f.svg);return}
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
};
