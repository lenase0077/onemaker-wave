import {expect,test} from "vitest";
import {clip,mix,stereo,type Project} from "../gallery/mix.ts";

const session:Project={name:"test",volume:100,normal:false,clips:[{...clip("coin",100),pan:-100}]};
test("stereo WAV preserves a delayed hard-left cue at each export rate",()=>{
  for(const sr of [22050,44100,48000]){
    const m=mix(session,sr);
    expect(m.left.slice(0,sr/10).every(x=>x===0)).toBe(true);
    expect(m.left.some(x=>Math.abs(x)>.01)).toBe(true);
    const bytes=stereo(m),view=new DataView(bytes.buffer);
    expect(view.getUint16(22,true)).toBe(2);
    expect(view.getUint32(24,true)).toBe(sr);
    expect(view.getUint32(40,true)).toBe(m.left.length*4);
    expect(new Int16Array(bytes.buffer,44).every((x,i)=>i%2===0||!x)).toBe(true);
  }
});
test("solo excludes other layers, mute wins and normalization keeps headroom",()=>{
  const voice={...clip("laser"),solo:true,pan:100};
  const q={...session,normal:true,clips:[...session.clips,voice]};
  const m=mix(q);
  expect(m.peak).toBeCloseTo(.94);
  expect(m.left.every(x=>Math.abs(x)<1e-6)).toBe(true);
  voice.mute=true;
  expect(mix(q).peak).toBe(0);
});
test("console sound and envelope are repeatable and leave the original intact",()=>{
  const a=mix(session);
  const derived={...session,clips:[{...session.clips[0],profile:"PS1" as const,attack:22,reverse:true,drive:50}]};
  const samples=mix(derived).left;
  expect(samples.every(Number.isFinite)).toBe(true);
  expect(samples.some((x,i)=>x!==a.left[i])).toBe(true);
  expect(mix(session).left.every((x,i)=>x===a.left[i])).toBe(true);
});
