import { get, render, wav } from "../src/index.ts";
import { edit, NEUTRAL } from "./edit.ts";

export const profiles = {
  Original: [0,16], PS1: [22050,11], PS2: [32000,14], Arcade: [11025,8], "16-bit": [16000,12], VHS: [15000,10], Dungeon: [24000,13]
};
export function clip(name:string, start=0) {
  return {name,start, ...NEUTRAL, take:0, gain:75, pan:0, bass:0, high:0, drive:0, rate:0,
    attack:0, decay:0, sustain:100, release:0, delay:170, echo:0, reverse:false, mute:false, solo:false,
    profile:"Original" as keyof typeof profiles};
}
export type Clip = ReturnType<typeof clip>;
export type Project = {name:string; clips:Clip[]; volume:number; normal:boolean};
export const clamp = (v:number,a:number,b:number) => Math.max(a,Math.min(b,v));
const cache = new Map<string,Float32Array>();
export function processClip(c:Clip,sr:number) {
  const key = JSON.stringify([sr,{...c,start:0,gain:0,pan:0,mute:false,solo:false}]);
  const cached = cache.get(key);
  if(cached) return cached;
  const s = edit(get(c.name),c);
  const [rate,bits] = profiles[c.profile];
  if (c.rate || rate) s.rate = c.rate || rate;
  if(bits<16) s.bits = Math.min(bits,s.bits??16);
  if(c.echo) s.echo = [c.delay/1000,0.38,c.echo/100];
  if(c.profile==="Dungeon") s.verb = [0.95,Math.max(.52,c.space)];
  const x=render(s,{sampleRate:sr,seed:c.take});
  if(c.reverse) x.reverse();
  let low=0, mid=0;
  const alpha=1-Math.exp(-2*Math.PI*210/sr), beta=1-Math.exp(-2*Math.PI*3800/sr);
  const bass=10**(c.bass/20)-1, high=10**(c.high/20)-1;
  for(let i=0;i<x.length;i++){
    const t=i*1000/sr;
    let y=x[i];
    low+=alpha*(y-low); mid+=beta*(y-mid);
    y+=low*bass+(y-mid)*high;
    if(c.drive) y=Math.tanh(y*(1+c.drive/12));
    if(c.profile==="VHS") y*=.86+.14*Math.sin(t*.036);
    const env=t<c.attack?t/c.attack:1-(1-c.sustain/100)*(c.decay?Math.min(1,(t-c.attack)/c.decay):1);
    x[i]=y*env*(c.release?Math.min(1,(x.length-i-1)*1000/sr/c.release):1);
  }
  if(cache.size>=36)cache.delete(cache.keys().next().value!);
  cache.set(key,x);
  return x;
}
export function mix(p:Project,sr=44100) {
  const solo=p.clips.some(c=>c.solo);
  const tracks=p.clips.map(c=>({c,x:processClip(c,sr),at:Math.round(c.start*sr/1000)}));
  const n=Math.max(1,...tracks.map(t=>t.x.length+t.at));
  const left=new Float32Array(n),right=new Float32Array(n);
  for(const {c,x,at} of tracks){
    if(c.mute || (solo&&!c.solo)) continue;
    const a=(c.pan+100)*Math.PI/400,l=Math.cos(a)*c.gain/100,r=Math.sin(a)*c.gain/100;
    for(let i=0;i<x.length;i++){left[i+at]+=x[i]*l;right[i+at]+=x[i]*r}
  }
  let peak=0;
  for(let i=0;i<n;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
  const scale=Math.min(p.normal && peak ? .94/peak : 1,.98/(peak||1))*p.volume/100;
  for(let i=0;i<n;i++){left[i]*=scale;right[i]*=scale}
  return {left,right,sr,peak:peak*scale,duration:n/sr};
}
export type Mix=ReturnType<typeof mix>;
export function stereo(m:Mix){
  const pcm=new Float32Array(m.left.length*2);
  for(let i=0;i<m.left.length;i++){pcm[i*2]=m.left[i];pcm[i*2+1]=m.right[i]}
  const bytes=wav(pcm,m.sr), h=new DataView(bytes.buffer);
  h.setUint16(22,2,true);h.setUint32(28,m.sr*4,true);h.setUint16(32,4,true);
  return bytes;
}
