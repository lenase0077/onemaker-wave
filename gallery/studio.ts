import {t,localize,categories} from "./i18n.ts";
import "./studio.css";
import catalog from "../library/catalog.gen.json" with {type:"json"};
import { context } from "../src/index.ts";
import { clip,clamp,mix,processClip,profiles,stereo,type Clip,type Mix,type Project } from "./mix.ts";
import {zip} from "./zip.ts";

const $=(id:string)=>document.getElementById(id)!;
const input=(id:string)=>$(id) as HTMLInputElement;
const click=(id:string,fn:()=>void)=>$(id).onclick=fn;
const sounds=catalog.sounds;
const colors=["#c0fa66","#a796ff","#58d8db","#ff9967","#f391c8"];
const key="onemaker.wave.1";
const copy=<T>(x:T):T=>structuredClone(x);
const empty=(name:string):Project=>({name,clips:[],normal:false,volume:85});
const demo={...empty("Rift • Plasma"),clips:[clip("tower-railgun-charge"),{...clip("arc-pulse-smg-fire",710),pan:-18},{...clip("vortex-launcher-collapse",600),gain:57,pan:14}]};
const controls={
  start:["Inicio · ms",0,10000,1],gain:["Nivel · %",0,150,1],pan:["Pan",-100,100,1],pitch:["Pitch · st",-48,48,.1],length:["Duración ×",.1,4,.01],tone:["Tono",-2,2,.01],
  attack:["Attack · ms",0,1500,1],decay:["Decay · ms",0,2000,1],sustain:["Sustain %",0,100,1],release:["Release · ms",0,2500,1],
  bass:["Graves · dB",-18,18,.1],high:["Agudos · dB",-18,18,.1],drive:["Distorsión",0,100,1],crush:["Bits",1,16,1],rate:["Hz · 0 auto",0,48000,100],space:["Reverb",0,1,.01],echo:["Eco · %",0,100,1],delay:["Delay · ms",30,600,1]
} as const;
type Param=keyof typeof controls;
const params=Object.keys(controls) as Param[];
function validate(p:Project){
  if(!p || typeof p.name!=="string" || !Array.isArray(p.clips)||p.clips.length>16||!Number.isFinite(p.volume))throw Error();
  const result=empty(p.name.slice(0,48));
  result.volume=clamp(p.volume,0,100);result.normal=!!p.normal;
  result.clips=p.clips.map(c=>{
    if(!sounds.some(s=>s.name===c.name)||!Object.hasOwn(profiles,c.profile)||!Number.isInteger(c.take))throw Error();
    const v=clip(c.name);
    for(const k of params){
      if(!Number.isFinite(c[k]))throw Error();
      v[k]=clamp(c[k],controls[k][1],controls[k][2]);
    }
    return {...v,profile:c.profile,take:clamp(c.take,0,999999),reverse:!!c.reverse,mute:!!c.mute,solo:!!c.solo};
  });
  return result;
}
let projects:Project[]=[demo], index=0,selected=0,stars:string[]=[];
try{
  const saved=JSON.parse(localStorage.getItem(key)||"null");
  if(saved?.projects?.length){projects=saved.projects.map(validate);index=clamp(saved.index,0,projects.length-1);stars=saved.stars||[]}
}catch{$("status").textContent=t("No se pudo restaurar")}
let p=projects[index],bank="all",zoom=270,offset=0,repeat=false,spectrum=false;
let audio:Mix, reference:Mix|undefined, source:AudioBufferSourceNode|undefined,started=0, frame=0;
const past:Project[]=[],future:Project[]=[];
const active=()=>p.clips[selected];
function save(){
  projects[index]=p;
  try{localStorage.setItem(key,JSON.stringify({projects,index,stars}));$("status").textContent="● "+t("Guardado local")}
  catch{$("status").textContent=t("Sin guardar · exportá JSON")}
}
function before(){past.push(copy(p));if(past.length>60)past.shift();future.length=0}
function change(fn:()=>void){before();fn();refresh()}
function historyStep(from:Project[],to:Project[]){
  if(!from.length)return;
  to.push(p);p=from.pop()!;refresh();
}
click("undo",()=>historyStep(past,future));click("redo",()=>historyStep(future,past));
function switchTo(i:number){
  past.length=future.length=0;selected=0;index=i;p=projects[i];reference=undefined;
  input("a").disabled=true;refresh();
}
function addProject(q:Project){projects.push(q);switchTo(projects.length-1)}
$("projects").onchange=()=>switchTo(+input("projects").value);
click("new",()=>{const name=prompt(t("Nombre del proyecto"),t("Proyecto")+" "+(projects.length+1));if(name?.trim())addProject(empty(name.trim().slice(0,48)))});
function add(c:Clip){
  if(p.clips.length>=16)return alert(t("Máximo 16 capas por proyecto."));
  change(()=>{selected=p.clips.push(c)-1});
}
function galleryClip(hash:string){
  const [name,query]=hash.slice(1).split("?");
  const values=new URLSearchParams(query),c=clip(name);
  for(const [k,short] of [["pitch","p"],["length","l"],["tone","t"],["space","s"],["crush","c"],["take","v"]] as const){
    if(values.has(short))c[k]=Number(values.get(short));
  }
  return validate({...empty(""),clips:[c]}).clips[0];
}
function classicPresets(){
  const result: [string,Clip][]=[];
  try{
    for(const [title,hash] of JSON.parse(localStorage.getItem("onemaker.sfx.v1")||"[]")){
      result.push([String(title),galleryClip(hash)]);
    }
  }catch{ /* Ignore malformed data from older installations. */ }
  return result;
}
const presets=classicPresets();
if(presets.length){
  const picker=document.createElement("select");
  picker.add(new Option("＋ "+t("Añadir preset de la galería"),""));
  presets.forEach(([name],i)=>picker.add(new Option(name,String(i))));
  picker.onchange=()=>{if(picker.value)add(copy(presets[+picker.value][1]));picker.value=""};
  $("category").after(picker);
}
function library(){
  const query=input("search").value.trim().toLowerCase(),cat=input("category").value;
  const matches=sounds.filter(s=>(bank==="all"|| (bank==="stars"?stars.includes(s.name):bank==="tower"?!!s.pack:!s.pack))&&(!cat||s.cat===cat||s.pack===cat)&&(s.name+" "+s.desc+" "+categories[s.cat]).toLowerCase().includes(query));
  $("count").textContent=String(matches.length);
  $("sounds").innerHTML=matches.map(s=>`<div draggable="true" data-name="${s.name}"><button class="fav" aria-pressed="${stars.includes(s.name)}">★</button><button class="preview" title="${s.desc}">▶ <span>${s.name}<small>${categories[s.cat]} · ${s.m.duration.toFixed(2)} s</small></span></button><button class="add" title="${t("Añadir")}">＋</button></div>`).join("")||t("Sin resultados");
}
function setBank(v:string){
  bank=v;
  document.querySelectorAll<HTMLElement>("[data-bank]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.bank===v));b.onclick=()=>setBank(b.dataset.bank!)});
  const opts=v==="tower"?{arsenal:"Arsenal",enemies:"Enemigos y jefes",extras:"Extras"}:categories;
  $("category").replaceChildren(new Option(t("Todas las categorías"),""),...Object.entries(opts).map(([k,title])=>new Option(t(title),k)));
  library();
}
$("search").oninput=library;$("category").onchange=library;
$("sounds").ondragstart=e=>e.dataTransfer?.setData("text/plain",(e.target as HTMLElement).closest<HTMLElement>("[data-name]")!.dataset.name!);
$("sounds").onclick=e=>{
  const b=(e.target as HTMLElement).closest("button");if(!b)return;
  const name=b.parentElement!.dataset.name!;
  if(b.className==="add")add(clip(name));
  else if(b.className==="fav"){stars=stars.includes(name)?stars.filter(n=>n!==name):[...stars,name];library();save()}
  else preview(clip(name));
};
function stop(reset=true){
  if(source){source.onended=null;source.stop();source=undefined}
  cancelAnimationFrame(frame);$("play").textContent="▶";
  if(reset)offset=0;
  position(offset);
}
function position(t:number){
  $("clock").textContent=t.toFixed(3);
  $("cursor").style.left=Math.min(100,t/audio.duration*100)+"%";
  $("meter").setAttribute("value",String(source?Math.max(Math.abs(audio.left[Math.floor(t*audio.sr)]||0),Math.abs(audio.right[Math.floor(t*audio.sr)]||0)):0));
  $("needle").style.left=t*zoom+"px";
}
function play(m:Mix=audio){
  const main=m===audio;
  stop(!main);
  if(!m.peak)return;
  const ctx=context();void ctx.resume();
  const buf=ctx.createBuffer(2,m.left.length,m.sr);buf.getChannelData(0).set(m.left);buf.getChannelData(1).set(m.right);
  const src=source=ctx.createBufferSource();src.buffer=buf;src.connect(ctx.destination);src.loop=main&&repeat;
  src.onended=()=>{if(source===src)stop()};
  started=ctx.currentTime-offset;src.start(0,offset);$("play").textContent="Ⅱ";
  const tick=()=>{position((ctx.currentTime-started)%m.duration);frame=requestAnimationFrame(tick)};
  tick();
}
function preview(c:Clip){play(mix({...p,clips:[{...c,start:0,mute:false}]}))}
function toggle(){if(source){offset=(context().currentTime-started)%audio.duration;stop(false)}else play()}
click("play",toggle);click("stop",()=>stop());click("repeat",()=>{repeat=!repeat;$("repeat").setAttribute("aria-pressed",String(repeat));if(source)source.loop=repeat});
click("capture",()=>{reference=audio;input("a").disabled=false;$("status").textContent=t("Referencia A guardada")});
click("a",()=>play(reference));click("b",()=>{stop();play()});

function plot(canvas:HTMLCanvasElement,x:Float32Array,color:string,fft=false){
  const w=canvas.width=canvas.clientWidth*2,h=canvas.height=canvas.clientHeight*2;
  const g=canvas.getContext("2d")!;g.fillStyle=color;
  if(fft){
    const bins=80,step=Math.max(1,Math.floor(x.length/12));
    for(let k=0;k<bins;k++){
      const f=2*Math.PI*35*500**(k/bins)/audio.sr;
      let power=0;
      for(let t=0;t<x.length;t+=step){
        let a=0,b=0;
        for(let j=0;j<1024&&t+j<x.length;j++){const v=x[t+j]*(1-Math.cos(j*Math.PI/512));a+=v*Math.cos(j*f);b+=v*Math.sin(j*f)}
        power=Math.max(power,Math.hypot(a,b)/1024);
      }
      const y=h*clamp(1+Math.log10(power+.0001)/4,0,1);
      g.fillRect(k*w/bins,h-y,w/bins-2,y);
    }
    return;
  }
  for(let j=0;j<w;j+=3){
    let a=0;for(let i=Math.floor(j*x.length/w);i<Math.min(x.length,(j+3)*x.length/w);i++)a=Math.max(a,Math.abs(x[i]));
    g.fillRect(j,h*(.5-a*.49),2,Math.max(1,a*h*.98));
  }
}
function master(){
  const both=audio.left.map((v,i)=>Math.abs(v)>Math.abs(audio.right[i])?v:audio.right[i]);
  plot($("wave") as HTMLCanvasElement,both,"#befb67",spectrum);
  $("duration").textContent="/ "+audio.duration.toFixed(3)+" s";
  $("peak").textContent=audio.peak?(20*Math.log10(audio.peak)).toFixed(1)+" dBFS":"−∞ dBFS";
}
click("view",()=>{spectrum=!spectrum;$("view").textContent=t(spectrum?"Onda":"Espectro");master()});
function seek(t:number){const running=!!source;stop();offset=clamp(t,0,Math.max(0,audio.duration-.001));position(offset);if(running)play()}
$("wave").onclick=e=>seek(e.offsetX/$("wave").clientWidth*audio.duration);
const snap=(ms:number)=>clamp(input("snap").checked?Math.round(ms/10)*10:Math.round(ms),0,10000);
const timeline=$("timeline");
timeline.ondragover=e=>e.preventDefault();
timeline.ondrop=e=>{
  e.preventDefault();const name=e.dataTransfer?.getData("text/plain");
  if(name&&sounds.some(s=>s.name===name))add(clip(name,snap((e.clientX-$("ruler").getBoundingClientRect().left)*1000/zoom)));
};
function tracks(){
  $("layers").textContent=p.clips.length+" / 16";
  const w=Math.max(timeline.clientWidth-124,Math.ceil(Math.max(10.5,audio.duration+.35)*zoom));
  const step=zoom<120?1:zoom<300 ? .5 : .2;
  timeline.innerHTML=`<div class="roll" style="--w:${w}px;--step:${step*zoom}px">
  <div id="ruler">${Array.from({length:Math.floor(w/zoom/step)},(_,i)=>`<span>${(i*step).toFixed(1)}s</span>`).join("")}</div>
  ${p.clips.map((c,i)=>`<div class="track ${i===selected?"active":""}" style="--c:${colors[i%colors.length]}">
  <div class="trackname"><b>${i+1} · ${c.name}</b><button aria-pressed="${c.mute}">M</button><button aria-pressed="${c.solo}">S</button></div>
  <div class="lane"><div class="clip" style="left:${c.start*zoom/1000}px;width:${Math.max(8,processClip(c,audio.sr).length/audio.sr*zoom)}px;opacity:${c.mute||(!c.solo&&p.clips.some(t=>t.solo))?.35:1}"><span>${c.name}</span><canvas></canvas></div></div></div>`).join("")}
  <div id="needle"></div></div>`+(p.clips.length?"":'<p>'+t("Añadí sonidos con + o arrastralos acá.")+'</p>');
  $("ruler").onclick=e=>seek((e.clientX-$("ruler").getBoundingClientRect().left)/zoom);
  timeline.querySelectorAll<HTMLElement>(".track").forEach((row,i)=>{
    const c=p.clips[i],block=row.querySelector<HTMLElement>(".clip")!;
    plot(row.querySelector("canvas")!,processClip(c,audio.sr),colors[i%colors.length]);
    row.onclick=e=>{
      if((e.target as HTMLElement).closest(".clip"))return;
      selected=i;const k=(e.target as HTMLElement).textContent;
      if(k==="M"||k==="S")change(()=>{const f=k==="M"?"mute":"solo";c[f]=!c[f]});
      else {tracks();inspector()}
    };
    block.onpointerdown=e=>{
      block.setPointerCapture(e.pointerId);
      let start=c.start;selected=i;
      const scroll=timeline.scrollLeft;
      block.onpointermove=v=>{
        const bounds=timeline.getBoundingClientRect();
        if(v.clientX>bounds.right-20)timeline.scrollLeft+=12;
        if(v.clientX<bounds.left+125)timeline.scrollLeft-=12;
        start=snap(c.start+(v.clientX-e.clientX+timeline.scrollLeft-scroll)*1000/zoom);
        block.style.left=start*zoom/1000+"px";$("clock").textContent=(start/1000).toFixed(3);
      };
      block.onpointerup=()=>{if(start!==c.start)change(()=>c.start=start);else{tracks();inspector()}};
      block.onpointercancel=tracks;
    };
  });
}
click("in",()=>{zoom=Math.min(800,zoom*1.4);tracks()});click("out",()=>{zoom=Math.max(50,zoom/1.4);tracks()});
function inspector(){
  const c=active(),box=$("edit");
  $("number").textContent=c?t("CAPA")+" "+(selected+1):"";
  if(!c){box.textContent=t("Seleccioná una capa para editarla.");return}
  box.innerHTML=`<h3>${c.name}</h3><div class="row"><button id="listen">▶ Solo</button><button id="clone">Duplicar</button><button id="remove">Quitar</button></div>
  <div class="row"><select id="profile" aria-label="Perfil">${Object.keys(profiles).map(k=>"<option>"+k+"</option>").join("")}</select><button id="reverse" aria-pressed="${c.reverse}">⇄ Invertir</button></div>
  <div class="row">Toma ${[0,1,2,3].map(i=>`<button data-take="${i}" aria-pressed="${i===c.take}">${i+1}</button>`).join("")}</div>
  ${params.map(k=>{
    const [label,min,max,step]=controls[k];
    const title=label.replace(/^[^ ·]+/,v=>t(v));
    const group=k==="start"?"Mezcla":k==="attack"?"Envolvente":k==="bass"?"Efectos":"";
    return (group?"<h4>"+group+"</h4>":"")+`<div class="param">${title}${["range","number"].map(type=>`<input aria-label="${title} ${type}" data-key="${k}" type="${type}" min="${min}" max="${max}" step="${step}" value="${c[k]}">`).join("")}</div>`;
  }).join("")}<button id="reset">Restablecer capa</button>`;
  localize(box);
  input("profile").value=c.profile;
  $("profile").onchange=()=>change(()=>c.profile=input("profile").value as Clip["profile"]);
  click("listen",()=>preview(c));click("clone",()=>add({...c}));click("remove",()=>change(()=>p.clips.splice(selected,1)));
  click("reverse",()=>change(()=>c.reverse=!c.reverse));click("reset",()=>change(()=>p.clips[selected]=clip(c.name,c.start)));
  box.querySelectorAll<HTMLButtonElement>("[data-take]").forEach(b=>b.onclick=()=>{change(()=>c.take=Number(b.dataset.take));preview(c)});
  box.querySelectorAll<HTMLInputElement>("[data-key]").forEach(el=>{
    const k=el.dataset.key as Param;
    if(el.type==="range")el.oninput=()=>{(el.nextElementSibling as HTMLInputElement).value=el.value};
    el.onchange=()=>{
      if(!el.value){el.value=String(c[k]);return}
      const v=clamp(+el.value,+el.min,+el.max);
      change(()=>c[k]=+el.step>=1?Math.round(v):v);preview(c);
    };
  });
}
function refresh(){
  selected=clamp(selected,0,Math.max(0,p.clips.length-1));
  $("projects").replaceChildren(...projects.map((q,i)=>new Option(i===index?p.name:q.name,String(i))));
  input("projects").value=String(index);
  input("volume").value=String(p.volume);input("normal").checked=p.normal;
  input("undo").disabled=!past.length;input("redo").disabled=!future.length;
  input("dna").disabled=!active();input("export").disabled=!active();
  audio=mix(p);tracks();stop();master();inspector();save();
}
$("normal").onchange=()=>change(()=>p.normal=input("normal").checked);
$("volume").onchange=()=>change(()=>p.volume=+input("volume").value);

const dialog=$("dialog") as HTMLDialogElement;
function open(title:string,html:string){$("heading").textContent=title;$("content").innerHTML=html;localize(dialog);dialog.showModal()}
click("close",()=>dialog.close());
function download(name:string,data:Blob){
  const link=document.createElement("a");link.download=name;link.href=URL.createObjectURL(data);link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),10000);
}
const filename=()=>p.name.replace(/[^a-zA-Z0-9_-]+/g,"_").slice(0,48)||"mix";
click("manage",()=>{
  open("Proyecto",'<button id="rename">Renombrar</button><button id="duplicate">Duplicar proyecto</button><button id="json">Guardar JSON</button><button id="load">Importar JSON</button><button id="delete">Eliminar proyecto</button>');
  click("rename",()=>{const n=prompt(t("Nombre"),p.name);if(n?.trim())change(()=>p.name=n.trim().slice(0,48));dialog.close()});
  click("duplicate",()=>{addProject({...copy(p),name:p.name+" copia"});dialog.close()});
  click("json",()=>download(filename()+".json",new Blob([JSON.stringify(p,null,2)],{type:"application/json"})));
  click("load",()=>input("file").click());
  click("delete",()=>{if(confirm(t("Eliminar proyecto")+" · "+p.name+"?")){projects.splice(index,1);if(!projects.length)projects.push(empty(t("Proyecto")+" 1"));switchTo(0);dialog.close()}});
});
$("file").onchange=async()=>{
  const file=input("file").files?.[0];if(!file)return;
  try{if(file.size>100000)throw Error();addProject(validate(JSON.parse(await file.text())));dialog.close()}
  catch{alert(t("Archivo de proyecto inválido."))}finally{input("file").value=""}
};
click("export",()=>{
  open("Exportar mezcla",`<label>PCM estéreo · 16 bits <select id="sr"><option value="48000">48 kHz</option><option value="44100">44.1 kHz</option><option value="22050">22.05 kHz</option></select></label>
    <button id="wav" class="primary">↓ Mezcla WAV</button><button id="takes">↓ Cuatro tomas ZIP</button><button id="stems">↓ Capas separadas ZIP</button><small>Las capas incluyen el desplazamiento y nivel individual. Se ignoran M y S al exportarlas por separado.</small>`);
  const encode=(q:Project)=>stereo(mix(q,+input("sr").value));
  click("wav",()=>download(filename()+".wav",new Blob([encode(p).slice()],{type:"audio/wav"})));
  click("takes",()=>download(filename()+"-takes.zip",zip([0,1,2,3].map(i=>[filename()+"-"+(i+1)+".wav",encode({...p,clips:p.clips.map(c=>({...c,take:(c.take+i)%4}))})]))));
  click("stems",()=>download(filename()+"-layers.zip",zip(p.clips.map((c,i)=>[(i+1)+"-"+c.name+".wav",encode({...p,normal:false,clips:[{...c,mute:false}]})]))));
});
click("dna",()=>{
  const c=active(),fields:Param[]=["pitch","length","tone","space","drive","crush","pan","echo"];
  open("Sound DNA",`<p>${t("Variaciones de")} ${c.name}</p><select id="strength"><option value=".15">Suave</option><option value=".45" selected>Media</option><option value="1">Extrema</option></select>
  <small>Bloqueá los ajustes que querés conservar</small><div class="locks">${fields.map(k=>`<label><input type="checkbox" id="lock-${k}">${t(controls[k][0].split(" ")[0])}</label>`).join("")}</div>
  <button id="generate">✦ Generar 8 variaciones</button><div id="mutants"></div>`);
  function generate(){
    $("mutants").replaceChildren();
    for(let i=1;i<=8;i++){
      const v={...c};
      for(const k of fields){
        const [,lo,hi,step]=controls[k];
        if(!input("lock-"+k).checked)v[k]=Number(clamp(c[k]+(Math.random()-.5)*(hi-lo)*+input("strength").value,lo,hi).toFixed(step>=1?0:2));
      }
      const row=document.createElement("div");row.className="row";
      row.innerHTML=`<button>▶ 0${i}</button><small>${v.pitch} st · ×${v.length} · ${v.crush} bit</small><button>${t("Usar")}</button>`;
      const [listen,use]=row.querySelectorAll("button");
      listen.onclick=()=>preview(v);use.onclick=()=>{change(()=>p.clips[selected]=v);dialog.close();play()};
      $("mutants").append(row);
    }
  }
  click("generate",generate);$("strength").onchange=generate;$("content").querySelectorAll("input").forEach(b=>b.onchange=generate);generate();
});
window.onkeydown=e=>{
  if(dialog.open||(e.target as Element).matches("input,select,textarea"))return;
  if(e.code==="Space"){e.preventDefault();if(!e.repeat)toggle()}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();$(e.shiftKey?"redo":"undo").click()}
};
window.onresize=()=>{master();tracks()};
setBank("all");
if(location.hash.length>1){
  try{
    const c=galleryClip(location.hash);
    projects.push({...empty(c.name),clips:[c]});
    index=projects.length-1;p=projects[index];
    history.replaceState(null,"",location.pathname);
  }catch{$("status").textContent=t("Sonido no disponible")}
}
refresh();
