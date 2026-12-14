import type { Layer, Sound } from "../src/core/types.ts";
import { def } from "./def.ts";

const sounds: Record<string, [string, Sound]> = {};
function voice(id: string, title: string, rate: number, bits: number) {
  return (event: string, desc: string, ...layers: Layer[]) => {
    sounds[id + "-" + event] = [title + " / " + desc, { rate, bits, vary: 0.35, varyF: 1.4, layers }];
  };
}
const pitch = (freq: number, to: number, d: number, wave: Layer["wave"] = "sine", at = 0): Layer =>
  ({ wave, freq, to, d, at, a: 0.002, curve: 2, shape: -4, drive: 1.2, lp: 6800 });
const hiss = (bp: number, bpTo: number, d: number, at = 0): Layer =>
  ({ wave: "noise", bp, bpTo, q: 1.1, a: 0.002, d, at, shape: -3, drive: 2 });
const chime = (freq: number, d: number, at = 0): Layer =>
  ({ wave: "modal", freq, modes: [1, 2.38, 3.91], a: 0.002, d, at, shape: -4, gain: 0.65 });
const swell = (freq: number, to: number, a: number): Layer =>
  ({ wave: "triangle", freq, to, a, d: 0.045, vib: [14, 0.23], lp: 4200 });

const pistol = voice("tactical-pistol", "Tactical Pistol", 22050, 12);
sounds["tactical-pistol-fire"] = ["Tactical Pistol / Dry metallic snap & tight mid-bass punch", {
  rate: 24000, bits: 12, vary: 0.35, varyF: 1.6, varyG: 1,
  layers: [
    { wave: "noise", hp: 2200, lp: 9500, a: 0.001, d: 0.022, shape: -5, drive: 2.6, gain: 1 },
    { wave: "modal", freq: 1450, modes: [1, 2.38, 4.12], a: 0.001, d: 0.055, shape: -5, drive: 1.2, gain: 0.55 },
    { wave: "sine", freq: 240, to: 68, curve: 2.6, a: 0.001, d: 0.145, shape: -4, hp: 35, drive: 1.8, gain: 1 },
    { wave: "pink", bp: 1450, bpTo: 360, q: 0.85, at: 0.002, a: 0.001, d: 0.175, shape: -4, drive: 2.2, gain: 0.85 },
  ],
}];
pistol("equip", "Slide and ready chirp", hiss(800, 3400, 0.092), chime(510, 0.09, 0.08), pitch(870, 1220, 0.082, "triangle", 0.12));
pistol("impact", "Sharp contact", hiss(4900, 1900, 0.07), pitch(760, 165, 0.087, "triangle"));

const shotgun = voice("short-shotgun", "Short Shotgun", 22050, 11);
sounds["short-shotgun-fire"] = ["Short Shotgun / Heavy booming blast with gritty crunch & metal tail", {
  rate: 22050, bits: 11, verb: [0.14, 0.1], vary: 0.35, varyF: 1.5, varyG: 1,
  layers: [
    { wave: "noise", hp: 1600, lp: 8500, a: 0.001, d: 0.028, shape: -5, drive: 3, gain: 1 },
    { wave: "sine", freq: 155, to: 36, curve: 2.8, a: 0.001, d: 0.24, shape: -4, hp: 32, drive: 2.2, gain: 1.1 },
    { wave: "brown", lp: 1350, lpTo: 160, a: 0.001, d: 0.31, shape: -3.5, hp: 35, drive: 2.8, gain: 1 },
    { wave: "crunch", freq: 2200, to: 260, curve: 2, at: 0.003, a: 0.001, d: 0.18, shape: -4, bp: 1100, q: 0.9, drive: 2, gain: 0.65 },
    { wave: "modal", freq: 310, modes: [1, 2.41, 4.18, 6.3], at: 0.01, a: 0.002, d: 0.29, shape: -4, lp: 3400, gain: 0.42 },
  ],
}];
shotgun("cycle", "Rusty double clack", hiss(2700, 620, 0.16), chime(280, 0.12), hiss(740, 3800, 0.12, 0.19), pitch(195, 87, 0.11, "triangle", 0.26));
shotgun("impact", "Scattered debris", ...[0, 0.021, 0.043, 0.09].map((t, i) => hiss(3100 - i * 620, 420, 0.14, t)), pitch(132, 55, 0.19));

const smg = voice("arc-pulse-smg", "Arc Pulse SMG", 24000, 10);
sounds["arc-pulse-smg-fire"] = ["Arc Pulse SMG / Ultra-short dry plasma zap-crack", {
  rate: 24000, bits: 11, vary: 0.4, varyF: 1.6, varyG: 1,
  layers: [
    { wave: "noise", bp: 4200, bpTo: 1600, q: 1.1, a: 0.001, d: 0.022, shape: -5, drive: 2.5, gain: 0.9 },
    { wave: "square", duty: 0.25, freq: 1750, to: 240, curve: 3.2, a: 0.001, d: 0.105, shape: -4, lp: 6500, kt: 0.7, drive: 1.8, gain: 0.95 },
    { wave: "sine", freq: 320, to: 88, curve: 2.4, a: 0.001, d: 0.12, shape: -4, hp: 40, drive: 1.6, gain: 0.9 },
    { wave: "crunch", freq: 5200, to: 1100, curve: 2.2, at: 0.002, a: 0.001, d: 0.085, shape: -5, hp: 1400, gain: 0.45 },
  ],
}];
smg("equip", "Circuit wake", ...[330, 660, 990].map((f, i) => pitch(f, f * 1.02, 0.088, "triangle", i * 0.048)));
smg("impact", "Static splinter", pitch(3900, 760, 0.085, "crunch"), hiss(4400, 1200, 0.094));

const rail = voice("tower-railgun", "Tower Railgun", 22050, 13);
rail("charge", "Twin rails converge", swell(110, 1320, 0.72), swell(224, 1324, 0.72), hiss(330, 3100, 0.69));
sounds["tower-railgun-fire"] = ["Tower Railgun / Electromagnetic crack, thunderous bass & HV whine tail", {
  rate: 24000, bits: 13, verb: [0.18, 0.11], vary: 0.3, varyF: 1.4, varyG: 1,
  layers: [
    { wave: "noise", hp: 2400, a: 0.001, d: 0.028, shape: -5, drive: 3.2, gain: 1 },
    { wave: "sine", freq: 145, to: 34, curve: 3, a: 0.001, d: 0.38, shape: -4, hp: 32, drive: 2.4, gain: 1.1 },
    { wave: "saw", freq: 3400, to: 92, curve: 3.4, a: 0.001, d: 0.28, shape: -4, lp: 7200, kt: 0.6, drive: 1.8, gain: 0.75 },
    { wave: "brown", lp: 950, lpTo: 140, at: 0.003, a: 0.001, d: 0.39, shape: -4, hp: 35, drive: 2.2, gain: 0.8 },
    { wave: "modal", freq: 1180, modes: [1, 2.38, 3.91, 5.75], at: 0.015, a: 0.003, d: 0.41, shape: -3.5, lp: 6500, gain: 0.52 },
    { wave: "sine", freq: 2150, to: 980, curve: 1.6, fm: [1.41, 1.8, 0.2], at: 0.02, a: 0.005, d: 0.37, shape: -3.5, gain: 0.25 },
  ],
}];
rail("pierce", "Piercing overtone", chime(1640, 0.31), pitch(2600, 510, 0.18, "triangle"), hiss(3800, 1250, 0.16));

const coil = voice("arc-tether-coil", "Arc-Tether Coil", 18000, 10);
sounds["arc-tether-coil-fire"] = ["Arc-Tether Coil / Tesla lightning snap & crackling arc whip", {
  rate: 22050, bits: 11, vary: 0.4, varyF: 1.8, varyG: 1.2,
  layers: [
    { wave: "noise", hp: 2800, a: 0.001, d: 0.024, shape: -5, drive: 3, gain: 0.95 },
    { wave: "saw", freq: 2900, to: 210, curve: 2.6, a: 0.001, d: 0.17, shape: -4, bp: 1900, bpTo: 650, q: 1.8, drive: 2, gain: 0.85 },
    { wave: "square", duty: 0.25, freq: 185, to: 72, curve: 2, a: 0.001, d: 0.15, shape: -4, lp: 1800, drive: 1.6, gain: 0.75 },
    { wave: "crunch", freq: 5600, to: 680, curve: 1.8, at: 0.015, a: 0.002, d: 0.26, shape: -3.5, bp: 3100, bpTo: 1200, q: 1.4, drive: 2.2, gain: 0.75 },
    { wave: "crunch", freq: 4400, to: 900, at: 0.085, a: 0.001, d: 0.14, shape: -4, hp: 1800, gain: 0.45 },
  ],
}];
coil("attach", "Electric latch", pitch(460, 1870, 0.13, "saw"), hiss(3100, 780, 0.15), chime(930, 0.19, 0.08));
coil("tick", "Linked current", pitch(4400, 880, 0.103, "crunch"), pitch(119, 108, 0.115, "square"));
coil("release", "Spark decay", ...[0, 0.065, 0.16].map((t, i) => pitch(5200 - i * 1500, 320, 0.12, "crunch", t)), pitch(540, 88, 0.28, "triangle"));

const saw = voice("sawblade-cannon", "Sawblade Cannon", 20000, 11);
saw("spin", "Motor windup", swell(64, 491, 0.42), { ...swell(129, 988, 0.42), wave: "saw" }, hiss(710, 3900, 0.48));
sounds["sawblade-cannon-fire"] = ["Sawblade Cannon / Pneumatic clank & spinning metal zing", {
  rate: 22050, bits: 12, vary: 0.35, varyF: 1.5, varyG: 1,
  layers: [
    { wave: "noise", bp: 2600, bpTo: 900, q: 1.1, a: 0.001, d: 0.045, shape: -4, drive: 2.4, gain: 0.9 },
    { wave: "sine", freq: 195, to: 48, curve: 2.5, a: 0.001, d: 0.16, shape: -4, hp: 35, drive: 2, gain: 1 },
    { wave: "modal", freq: 420, modes: [1, 2.38, 4.12], a: 0.001, d: 0.14, shape: -5, drive: 1.5, gain: 0.75 },
    { wave: "saw", freq: 1050, to: 420, curve: 1.4, vib: [58, 1.2], at: 0.02, a: 0.004, d: 0.35, shape: -3, bp: 2200, bpTo: 1200, q: 2, drive: 1.4, gain: 0.7 },
    { wave: "metal", freq: 1680, at: 0.015, a: 0.002, d: 0.34, shape: -4, hp: 2200, lp: 7800, gain: 0.45 },
  ],
}];
saw("bounce", "Metal skip", chime(1170, 0.27), chime(730, 0.18, 0.033), pitch(960, 490, 0.21, "saw"));

const vortex = voice("vortex-launcher", "Vortex Launcher", 16000, 12);
sounds["vortex-launcher-fire"] = ["Vortex Launcher / Hollow sub-bass whoomp & dark synth pulse", {
  rate: 20000, bits: 12, verb: [0.15, 0.08], vary: 0.3, varyF: 1.4, varyG: 1,
  layers: [
    { wave: "pink", lp: 1200, lpTo: 240, a: 0.002, d: 0.08, shape: -5, drive: 2, gain: 0.75 },
    { wave: "sine", freq: 135, to: 36, curve: 2.2, a: 0.002, d: 0.38, shape: -3, hp: 30, drive: 1.8, gain: 1.2 },
    { wave: "triangle", freq: 78, to: 210, curve: 1.4, at: 0.01, a: 0.02, d: 0.34, shape: -3, bp: 340, bpTo: 130, q: 3.2, drive: 1.5, gain: 0.85 },
    { wave: "saw", freq: 110, to: 52, vib: [16, 0.7], at: 0.015, a: 0.012, d: 0.36, shape: -3, lp: 580, lpTo: 160, q: 2.4, drive: 1.4, gain: 0.7 },
  ],
}];
vortex("pull", "Gravitational swell", swell(420, 55, 0.64), swell(632, 83, 0.64), { ...hiss(3200, 165, 0.19), a: 0.52 });
vortex("collapse", "Singularity implosion", swell(610, 96, 0.16), pitch(108, 31, 0.65, "sine", 0.16), hiss(1900, 90, 0.45, 0.16));

const drone = voice("orbital-drone", "Orbital Drone", 24000, 12);
drone("online", "Orbit startup", chime(1100, 0.18), chime(1650, 0.24, 0.09), swell(160, 340, 0.18));
drone("hover", "Gyro pass", { ...pitch(192, 145, 0.45, "triangle"), a: 0.19, vib: [25, 0.6] }, { ...hiss(1350, 650, 0.37), a: 0.14, gain: 0.25 });
sounds["orbital-drone-fire"] = ["Orbital Drone / Tiny clean robotic laser chirp", {
  rate: 24000, bits: 13, vary: 0.35, varyF: 1.2, varyG: 0.8,
  layers: [
    { wave: "noise", bp: 5200, bpTo: 2400, q: 1.8, a: 0.001, d: 0.014, shape: -5, drive: 1.5, gain: 0.55 },
    { wave: "triangle", freq: 2300, to: 580, curve: 2.8, a: 0.001, d: 0.11, shape: -3.5, lp: 6800, drive: 1.1, gain: 1 },
    { wave: "sine", freq: 1150, to: 310, curve: 2.6, a: 0.001, d: 0.105, shape: -3.5, hp: 80, gain: 0.75 },
  ],
}];

export const hitFeedback = def("hit", {
  hitmarker: ["Hitmarker / Dry crisp tick on hit", {
    vary: 0.25, varyF: 1.2, varyG: 0.8,
    layers: [
      { wave: "noise", bp: 4200, q: 2, a: 0.001, h: 0.005, d: 0.016, shape: -3, drive: 3, gain: 0.9 },
      { wave: "triangle", freq: 1650, to: 520, curve: 2.6, a: 0.001, h: 0.01, d: 0.045, shape: -2.2, drive: 2.4, gain: 1 },
      { wave: "sine", freq: 620, to: 210, curve: 2.2, a: 0.001, h: 0.012, d: 0.048, shape: -2, hp: 100, drive: 2, gain: 0.85 },
    ],
  }],
  "headshot-crit": ["Headshot Crit / Bright metallic ding & crisp hit", {
    vary: 0.2, varyF: 1, varyG: 0.8,
    layers: [
      { wave: "noise", bp: 3800, q: 1.6, a: 0.001, d: 0.018, shape: -3, drive: 2.8, gain: 0.8 },
      { wave: "sine", freq: 420, to: 140, curve: 2.4, a: 0.001, h: 0.01, d: 0.055, shape: -2.5, hp: 60, drive: 2.2, gain: 0.8 },
      { wave: "modal", freq: 2480, modes: [1, 2, 3.01, 4.18], a: 0.001, h: 0.02, d: 0.1, shape: -2, drive: 1.6, gain: 1 },
      { wave: "sine", freq: 3720, fm: [2.76, 1.4, 0.04], a: 0.001, h: 0.018, d: 0.095, shape: -2, gain: 0.6 },
    ],
  }],
}, "arsenal");

export default def("shoot", sounds, "arsenal");
