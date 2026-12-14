import type { Layer, Sound } from "../src/core/types.ts";
import { def } from "./def.ts";

const sounds: Record<string, [string, Sound]> = {};
function voice(id: string, title: string, rate: number, bits: number) {
  return (event: string, desc: string, ...layers: Layer[]) => {
    sounds[id + "-" + event] = [title + " / " + desc, { rate, bits, vary: 0.35, varyF: 1.4, layers }];
  };
}
const pitch = (freq:number, to:number, d:number, wave:Layer["wave"]="sine", at=0):Layer =>
  ({wave,freq,to,d,at,a:0.002,curve:2,shape:-4,drive:1.2,lp:6800});
const hiss = (bp:number, bpTo:number, d:number, at=0):Layer =>
  ({wave:"noise",bp,bpTo,q:1.1,a:0.002,d,at,shape:-3,drive:2});
const chime = (freq:number,d:number,at=0):Layer =>
  ({wave:"modal",freq,modes:[1,2.38,3.91],a:0.002,d,at,shape:-4,gain:0.65});
const swell = (freq:number,to:number,a:number):Layer =>
  ({wave:"triangle",freq,to,a,d:0.045,vib:[14,0.23],lp:4200});

const pistol = voice("tactical-pistol","Tactical Pistol",22050,12);
pistol("fire","Tight amber snap",hiss(3800,860,0.076),pitch(285,86,0.115),chime(970,0.052,0.018));
pistol("equip","Slide and ready chirp",hiss(800,3400,0.092),chime(510,0.09,0.08),pitch(870,1220,0.082,"triangle",0.12));
pistol("impact","Sharp contact",hiss(4900,1900,0.07),pitch(760,165,0.087,"triangle"));

const shotgun = voice("short-shotgun","Short Shotgun",22050,11);
shotgun("fire","Wide industrial boom",pitch(162,39,0.38),hiss(2450,210,0.39),hiss(910,120,0.32,0.023),chime(148,0.19));
shotgun("cycle","Rusty double clack",hiss(2700,620,0.16),chime(280,0.12),hiss(740,3800,0.12,0.19),pitch(195,87,0.11,"triangle",0.26));
shotgun("impact","Scattered debris",...[0,0.021,0.043,0.09].map((t,i)=>hiss(3100-i*620,420,0.14,t)),pitch(132,55,0.19));

const smg = voice("arc-pulse-smg","Arc Pulse SMG",24000,10);
smg("fire","Short cyan pulse",pitch(1550,315,0.069,"square"),pitch(311,93,0.078),hiss(5300,2100,0.044));
smg("equip","Circuit wake",...[330,660,990].map((f,i)=>pitch(f,f*1.02,0.088,"triangle",i*0.048)));
smg("impact","Static splinter",pitch(3900,760,0.085,"crunch"),hiss(4400,1200,0.094));

const rail = voice("tower-railgun","Tower Railgun",22050,13);
rail("charge","Twin rails converge",swell(110,1320,0.72),swell(224,1324,0.72),hiss(330,3100,0.69));
rail("fire","Magenta rupture",pitch(3700,105,0.34,"saw"),pitch(125,37,0.59),hiss(5800,370,0.28),chime(670,0.53,0.065));
rail("pierce","Piercing overtone",chime(1640,0.31),pitch(2600,510,0.18,"triangle"),hiss(3800,1250,0.16));

const coil = voice("arc-tether-coil","Arc-Tether Coil",18000,10);
coil("attach","Electric latch",pitch(460,1870,0.13,"saw"),hiss(3100,780,0.15),chime(930,0.19,0.08));
coil("tick","Linked current",pitch(4400,880,0.103,"crunch"),pitch(119,108,0.115,"square"));
coil("release","Spark decay",...[0,0.065,0.16].map((t,i)=>pitch(5200-i*1500,320,0.12,"crunch",t)),pitch(540,88,0.28,"triangle"));

const saw = voice("sawblade-cannon","Sawblade Cannon",20000,11);
saw("spin","Motor windup",swell(64,491,0.42),{...swell(129,988,0.42),wave:"saw"},hiss(710,3900,0.48));
saw("fire","Piston and spinning disc",pitch(187,49,0.21),hiss(660,3300,0.18),{...pitch(810,350,0.52,"saw",0.04),vib:[52,1.1]});
saw("bounce","Metal skip",chime(1170,0.27),chime(730,0.18,0.033),pitch(960,490,0.21,"saw"));

const vortex = voice("vortex-launcher","Vortex Launcher",16000,12);
vortex("fire","Orb release",pitch(85,418,0.38,"triangle"),pitch(225,53,0.39),hiss(580,2500,0.3));
vortex("pull","Gravitational swell",swell(420,55,0.64),swell(632,83,0.64),{...hiss(3200,165,0.19),a:0.52});
vortex("collapse","Singularity implosion",swell(610,96,0.16),pitch(108,31,0.65,"sine",0.16),hiss(1900,90,0.45,0.16));

const drone = voice("orbital-drone","Orbital Drone",24000,12);
drone("online","Orbit startup",chime(1100,0.18),chime(1650,0.24,0.09),swell(160,340,0.18));
drone("hover","Gyro pass", {...pitch(192,145,0.45,"triangle"),a:0.19,vib:[25,0.6]}, {...hiss(1350,650,0.37),a:0.14,gain:0.25});
drone("fire","Light companion chirp",pitch(1860,670,0.098,"triangle"),pitch(930,335,0.073),hiss(4800,2300,0.043));

export default def("shoot",sounds,"arsenal");
