/// <reference types="vite/client" />
import messages from "./messages.txt?raw";
import "./language.css";

const languages = {es:"Español",en:"English",zh:"简体中文",hi:"हिन्दी",ar:"العربية",fr:"Français",bn:"বাংলা",pt:"Português"};
const codes=Object.keys(languages);
const key="onemaker.language";
let preferred="";
try {preferred=localStorage.getItem(key)||""} catch {}
const detected=(navigator.languages?.length ? navigator.languages : [navigator.language]).map(s=>s.toLowerCase().split(/[-_]/)[0]).find(s=>codes.includes(s));
export const lang=codes.includes(preferred)?preferred:detected||"en";
const column=codes.indexOf(lang);
const dict=new Map<string,string>();
for(const line of messages.trim().split(/\r?\n/)){
  const fields=line.split("|");
  if(fields.length!==codes.length)throw Error("Invalid translation: "+fields[0]);
  dict.set(fields[0],fields[column]);
}
export const t=(s:string)=>dict.get(s)??s;
export function localize(root:Element){
  function translate(text:string){
    const core=text.replace(/^[\s▶↓＋✦●⇄]+|[\s↗▾]+$/g,"");
    return core?text.replace(core,()=>t(core)):text;
  }
  for(const el of [root,...root.querySelectorAll("*")]){
    if(el.closest("script,style,svg,code,[translate=no]"))continue;
    for(const node of el.childNodes){
      if(node.nodeType===Node.TEXT_NODE) node.textContent=translate(node.textContent||"");
    }
    for(const attr of ["aria-label","title","placeholder"]){
      const text=el.getAttribute(attr);
      if(text)el.setAttribute(attr,translate(text));
    }
  }
}
document.documentElement.lang=lang==="zh"?"zh-Hans":lang;
document.documentElement.dir=lang==="ar"?"rtl":"ltr";
localize(document.body);
const picker=document.createElement("select");
picker.id="language";
picker.setAttribute("aria-label",t("Idioma"));
picker.title=t("Idioma")+" · "+languages[lang as keyof typeof languages];
picker.add(new Option(t("Automático")+" · "+lang.toUpperCase(),""));
for(const [id,label] of Object.entries(languages))picker.add(new Option(label,id));
picker.value=codes.includes(preferred)?preferred:"";
window.addEventListener("languagechange",()=>{if(!picker.value) location.reload()});
picker.onchange=()=>{
  try{localStorage.setItem(key,picker.value);location.reload()}
  catch{picker.value=preferred;picker.title="Storage unavailable"}
};
(document.querySelector(".bar nav")||document.querySelector("header"))?.prepend(picker);

export const categories:Record<string,string>=Object.fromEntries(Object.entries({
  "ui": "Interfaz",
  "pickup": "Objetos",
  "jump": "Saltos",
  "hit": "Golpes",
  "explosion": "Explosiones",
  "powerup": "Mejoras",
  "shoot": "Disparos",
  "footstep": "Pasos",
  "magic": "Magia",
  "alert": "Alertas",
  "jingle": "Melodías",
  "mechanic": "Mecanismos",
  "world": "Ambiente",
  "creature": "Criaturas",
  "nature": "Naturaleza",
  "card": "Cartas",
  "vehicle": "Vehículos",
  "horror": "Terror",
  "farm": "Granja",
  "scifi": "Ciencia ficción",
  "puzzle": "Puzles",
  "sports": "Deportes"
}).map(([k,v])=>[k,t(v)]));
