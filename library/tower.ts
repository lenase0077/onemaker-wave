import { def } from "./def.ts";
import type { Layer, Sound } from "../src/core/types.ts";

// One-shot cues. Each row keeps the enemy's name searchable in the gallery.
const bank: Record<string, [string, Sound]> = {};
function enemy(id: string, name: string, boss = false) {
  return (event: string, desc: string, ...layers: Layer[]) => {
    bank[id + "-" + event] = [name + " / " + desc, {
      layers, varyF: 1, vary: 0.25, rate: 22050,
      ...(boss ? { verb: [0.36, 0.14] as [number, number] } : {}),
    }];
  };
}
const tone = (freq:number, to:number, d:number, at=0, wave:Layer["wave"]="sine"): Layer =>
  ({wave, freq, to, at, a:0.003, d, shape: -3, lp: 5200});
const air = (bp:number, bpTo:number, d:number, at=0): Layer =>
  ({wave:"noise", bp, bpTo, q:1.8, at, a:0.006, d, gain:0.65});
const ring = (freq:number, d:number, at=0): Layer =>
  ({wave:"modal", modes:[1,2.71,4.16], freq, at, a:0.001, d, shape:-4});
const rise = (freq:number, to:number, a:number): Layer =>
  ({wave:"triangle", freq, to, a, d:0.03, vib:[9,0.35]});

const slime = enemy("tower-slime","Tower Slime");
slime("hop","Elastic bounce",tone(145,520,0.14),tone(360,190,0.09,0.075));
slime("hit","Wet squish",air(1300,320,0.12),tone(480,75,0.13));
slime("pop","Burst into droplets",...[490,285,680,330].map((f,i)=>tone(f,f*1.9,0.075,i*0.054)));

const bone = enemy("bone-runner","Bone Runner");
bone("step","Dry bone clatter",ring(670,0.055),ring(460,0.065,0.036),air(1800,700,0.06));
bone("slash","Contact slash",air(650,5100,0.16),ring(1380,0.12,0.085));
bone("collapse","Scattered bones",...[820,510,680,390,280].map((f,i)=>ring(f,0.12,i*i*0.026)));

const eye = enemy("rift-oculus","Rift Oculus");
eye("focus","Beam warning, 1.15 s",rise(295,1550,1.12),rise(300,1560,1.12));
eye("beam","Beam release",tone(2400,190,0.29,0,"saw"),air(5200,950,0.22));
eye("recoil","Pupil flinch",tone(940,450,0.095,0,"triangle"),tone(530,310,0.08,0.045));

const brute = enemy("shield-brute","Shield Brute");
brute("step","Heavy armored step",tone(125,48,0.19),ring(265,0.1,0.025));
brute("block","Frontal shield block",ring(440,0.35),ring(625,0.18),air(3500,780,0.09));
brute("bash","Shield slam",air(450,2100,0.19),tone(205,58,0.21,0.11),ring(190,0.32,0.12));

const imp = enemy("explosive-imp","Explosive Imp");
imp("sprint","Frantic squeals",tone(610,920,0.08,0,"triangle"),tone(710,1180,0.11,0.09,"triangle"));
imp("warning","Accelerating fuse",rise(220,880,0.56),...[0,0.17,0.3,0.4,0.47,0.52].map(at=>tone(1250,890,0.055,at,"square")));
imp("burst","Volatile burst",air(3900,160,0.49),tone(210,39,0.37),air(670,90,0.58));

const iron = enemy("iron-monolith","Iron Monolith");
iron("march","Grinding stone",air(290,720,0.43),tone(83,54,0.45,0,"saw"));
iron("pulse","Exposed core heartbeat",tone(149,78,0.23),tone(126,62,0.25,0.18),ring(760,0.42,0.19));
iron("break","Plates falling apart",ring(122,0.56),air(1750,180,0.48),ring(212,0.32,0.21));

const frost = enemy("frost-weaver","Frost Weaver");
frost("cast","Twin ice bolts",ring(1240,0.32),air(5100,1700,0.17),ring(1860,0.33,0.13),air(4900,1400,0.16,0.13));
frost("blink","Crystal collapse",rise(1520,360,0.19),ring(2100,0.14,0.19));
frost("shatter","Ice fragments",air(6200,2400,0.32),...[1760,2420,1320,2880].map((f,i)=>ring(f,0.26,i*0.043)));

const warden = enemy("cylinder-warden","Cylinder Warden",true);
warden("warning","Stomp windup",rise(72,244,0.57),ring(198,0.39));
const quake = (at:number) => [tone(132,36,0.53,at),air(760,100,0.5,at),ring(103,0.41,at)];
warden("stomp","Shockwave ring",...quake(0));
warden("fury","Double shockwave",...quake(0),...quake(0.39));
warden("fan","Ricocheting fan",...[790,940,1120].map((f,i)=>tone(f,180,0.2,i*0.045,"triangle")));

const forge = enemy("forge-colossus","Forge Colossus",true);
forge("charge","Rush warning",rise(112,490,0.48),air(410,3100,0.53),ring(143,0.44));
forge("crash","Wall collision",ring(157,0.68),tone(194,43,0.4),air(3200,240,0.47));
forge("stun","Staggered gears",ring(580,0.39),ring(415,0.47,0.19),ring(277,0.56,0.42));
forge("volley","Dense volley",...Array.from({length:7},(_,i)=>tone(215+i*42,81,0.13,i*0.041,"saw")));

const abyss = enemy("abyss-sovereign","Abyss Sovereign",true);
abyss("spiral","Orbiting spiral",...Array.from({length:8},(_,i)=>tone(330*2**(i/7),196,0.21,i*0.075)));
abyss("warp","Void teleport",rise(810,68,0.24),air(2300,180,0.28),tone(84,970,0.35,0.31));
abyss("summon","Twin Oculus summons",rise(148,588,0.45),ring(880,0.6,0.45),ring(1320,0.6,0.62));
abyss("fury","Double spiral awakening",rise(93,372,0.68),rise(558,139,0.68),tone(110,45,0.48,0.68,"saw"));

export default def("creature", bank, "enemies");
