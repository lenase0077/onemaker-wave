import { def } from "./def.ts";

export const extras = def("shoot", {
  "sword-swing": ["Sword swing: a fast blade whoosh", { layers: [{ wave: "noise", bp: 900, bpTo: 4200, q: 1, a: 0.015, d: 0.2, shape: -3 }, { wave: "sine", freq: 850, to: 300, a: 0.01, d: 0.14, gain: 0.2 }] }],
  "blade-parry": ["Sword parry: bright metallic impact", { verb: [0.25, 0.15], layers: [{ wave: "metal", freq: 1400, hp: 1000, a: 0.001, d: 0.3, shape: -4 }, { wave: "noise", bp: 3500, a: 0.001, d: 0.025, gain: 0.5 }] }],
  "sniper-shot": ["Sniper shot: sharp crack and deep tail", { verb: [0.4, 0.2], layers: [{ wave: "noise", hp: 1800, a: 0.001, d: 0.035, drive: 2 }, { wave: "brown", lp: 700, a: 0.001, d: 0.4, gain: 0.8 }, { wave: "sine", freq: 160, to: 45, a: 0.001, d: 0.18, gain: 0.6 }] }],
  "pistol-compact": ["Compact pistol crack", { varyF: 1.5, varyG: 1, verb: [0.13, 0.15], layers: [
    { wave: "noise", bp: 2300, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1380, lpTo: 250, a: 0.002, d: 0.12, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 155, to: 62, a: 0.001, d: 0.12, shape: -4, gain: 0.55 }
  ] }],
  "pistol-heavy": ["Heavy handgun blast", { varyF: 1.5, varyG: 1, verb: [0.2, 0.15], layers: [
    { wave: "noise", bp: 1400, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 840, lpTo: 250, a: 0.002, d: 0.23, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 115, to: 46, a: 0.001, d: 0.23, shape: -4, gain: 0.55 }
  ] }],
  "revolver-shot": ["Revolver report with metallic snap", { varyF: 1.5, varyG: 1, verb: [0.19, 0.15], layers: [
    { wave: "noise", bp: 1900, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1140, lpTo: 250, a: 0.002, d: 0.18, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 135, to: 54, a: 0.001, d: 0.18, shape: -4, gain: 0.55 }
  ] }],
  "rifle-shot": ["Rifle shot with a sharp crack", { varyF: 1.5, varyG: 1, verb: [0.2, 0.15], layers: [
    { wave: "noise", bp: 3000, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1800, lpTo: 250, a: 0.002, d: 0.22, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 130, to: 52, a: 0.001, d: 0.22, shape: -4, gain: 0.55 }
  ] }],
  "rifle-distant": ["Distant rifle report", { varyF: 1.5, varyG: 1, verb: [0.3, 0.15], layers: [
    { wave: "noise", bp: 700, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 420, lpTo: 250, a: 0.002, d: 0.4, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 95, to: 38, a: 0.001, d: 0.25, shape: -4, gain: 0.55 }
  ] }],
  "smg-shot": ["Short submachine gun shot", { varyF: 1.5, varyG: 1, verb: [0.1, 0.15], layers: [
    { wave: "noise", bp: 2500, q: 0.8, a: 0.001, d: 0.09, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1500, lpTo: 250, a: 0.002, d: 0.09, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 180, to: 72, a: 0.001, d: 0.09, shape: -4, gain: 0.55 }
  ] }],
  "shotgun-short": ["Short close shotgun blast", { varyF: 1.5, varyG: 1, verb: [0.19, 0.15], layers: [
    { wave: "noise", bp: 1250, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 750, lpTo: 250, a: 0.002, d: 0.24, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 95, to: 38, a: 0.001, d: 0.24, shape: -4, gain: 0.55 }
  ] }],
  "shotgun-distant": ["Distant shotgun boom", { varyF: 1.5, varyG: 1, verb: [0.3, 0.15], layers: [
    { wave: "noise", bp: 550, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 330, lpTo: 250, a: 0.002, d: 0.42, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 75, to: 30, a: 0.001, d: 0.25, shape: -4, gain: 0.55 }
  ] }],
  "suppressed-pistol": ["Suppressed pistol pop", { varyF: 1.5, varyG: 1, verb: [0.06, 0.15], layers: [
    { wave: "noise", bp: 1100, q: 0.8, a: 0.001, d: 0.09, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 660, lpTo: 250, a: 0.002, d: 0.09, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 240, to: 96, a: 0.001, d: 0.09, shape: -4, gain: 0.55 }
  ] }],
  "suppressed-rifle": ["Suppressed rifle snap", { varyF: 1.5, varyG: 1, verb: [0.08, 0.15], layers: [
    { wave: "noise", bp: 1700, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1020, lpTo: 250, a: 0.002, d: 0.12, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 175, to: 70, a: 0.001, d: 0.12, shape: -4, gain: 0.55 }
  ] }],
  "anti-materiel-shot": ["Heavy anti-materiel rifle report", { varyF: 1.5, varyG: 1, verb: [0.35, 0.15], layers: [
    { wave: "noise", bp: 2100, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1260, lpTo: 250, a: 0.002, d: 0.5, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 75, to: 30, a: 0.001, d: 0.25, shape: -4, gain: 0.55 }
  ] }],
  "turret-shot": ["Mechanical turret shot", { varyF: 1.5, varyG: 1, verb: [0.12, 0.15], layers: [
    { wave: "noise", bp: 2100, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1260, lpTo: 250, a: 0.002, d: 0.16, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 160, to: 64, a: 0.001, d: 0.16, shape: -4, gain: 0.55 }
  ] }],
  "musket-shot": ["Black powder musket blast", { varyF: 1.5, varyG: 1, verb: [0.3, 0.15], layers: [
    { wave: "noise", bp: 1100, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 660, lpTo: 250, a: 0.002, d: 0.4, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 100, to: 40, a: 0.001, d: 0.25, shape: -4, gain: 0.55 }
  ] }],
  "energy-pistol": ["Energy pistol pulse", { varyF: 1.5, varyG: 1, verb: [0.08, 0.15], layers: [
    { wave: "noise", bp: 4000, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 2400, lpTo: 250, a: 0.002, d: 0.14, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 400, to: 160, a: 0.001, d: 0.14, shape: -4, gain: 0.55 }
  ] }],
  "plasma-rifle-shot": ["Plasma rifle pulse", { varyF: 1.5, varyG: 1, verb: [0.15, 0.15], layers: [
    { wave: "noise", bp: 2600, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 1560, lpTo: 250, a: 0.002, d: 0.22, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 200, to: 80, a: 0.001, d: 0.22, shape: -4, gain: 0.55 }
  ] }],
  "shotgun-double": ["Double-barrel shotgun blast", { varyF: 1.5, varyG: 1, verb: [0.25, 0.15], layers: [
    { wave: "noise", bp: 1600, q: 0.8, a: 0.001, d: 0.1, shape: -5, drive: 1.5 },
    { wave: "brown", lp: 960, lpTo: 250, a: 0.002, d: 0.35, shape: -4, gain: 0.7 },
    { wave: "sine", freq: 90, to: 36, a: 0.001, d: 0.25, shape: -4, gain: 0.55 }
  ] }],
  "magazine-drop": ["Magazine dropped on floor", { varyF: 1, layers: [
    { wave: "metal", freq: 750, bp: 1500, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 750, at: 0, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 563, at: 0, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
  "magazine-insert": ["Magazine inserted into weapon", { varyF: 1, layers: [
    { wave: "metal", freq: 1050, bp: 2100, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 1050, at: 0.12, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 788, at: 0.12, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
  "bolt-action": ["Bolt action cycled", { varyF: 1, layers: [
    { wave: "metal", freq: 1300, bp: 2600, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 1300, at: 0.18, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 975, at: 0.18, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
  "pump-action": ["Shotgun pump action", { varyF: 1, layers: [
    { wave: "metal", freq: 850, bp: 1700, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 850, at: 0.22, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 638, at: 0.22, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
  "weapon-equip": ["Weapon equipped and readied", { varyF: 1, layers: [
    { wave: "metal", freq: 1200, bp: 2400, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 1200, at: 0.1, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 900, at: 0.1, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
  "grenade-pin": ["Grenade pin pulled", { varyF: 1, layers: [
    { wave: "metal", freq: 1800, bp: 3600, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 1800, at: 0.14, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 1350, at: 0.14, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
  "bullet-impact-metal": ["Bullet impact on metal", { varyF: 1, layers: [
    { wave: "metal", freq: 2800, bp: 5600, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 2800, at: 0.04, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 2100, at: 0.04, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
  "bullet-impact-stone": ["Bullet impact on stone", { varyF: 1, layers: [
    { wave: "metal", freq: 1500, bp: 3000, q: 1.5, a: 0.001, d: 0.08, shape: -4 },
    { wave: "noise", bp: 1500, at: 0.035, a: 0.001, d: 0.05, gain: 0.4 },
    { wave: "metal", freq: 1125, at: 0.035, a: 0.001, d: 0.07, gain: 0.5 }
  ] }],
}, "extras");

export default def("shoot", {
  laser: ["Classic laser: fast square sweep down", {
    vary: 0.8, varyF: 2, varyG: 1.5,
    layers: [
      { wave: "square", duty: 0.5, freq: 1500, to: 220, curve: 3, a: 0.001, d: 0.2, shape: 1.8, lp: 7500, kt: 1 },
      { wave: "saw", freq: 750, to: 110, curve: 3, a: 0.001, d: 0.17, lp: 3500, kt: 1, gain: 0.4 },
    ],
  }],
  "laser-soft": ["Rounder laser for cute shooters", {
    layers: [{ wave: "sine", freq: 1400, to: 300, curve: 3, a: 0.001, d: 0.16, shape: 2, fm: [0.5, 1.5, 0.08] }],
  }],
  "laser-heavy": ["Thick laser cannon", {
    verb: [0.25, 0.12],
    echo: [0.07, 0.3, 0.18],
    layers: [
      { wave: "saw", freq: 900, to: 70, curve: 2.5, a: 0.001, d: 0.4, shape: 1.8, lp: 4000, lpTo: 500, drive: 1.5 },
      { wave: "square", duty: 0.3, freq: 450, to: 35, curve: 2.5, a: 0.001, d: 0.35, lp: 1500, gain: 0.6 },
      { wave: "noise", hp: 2500, a: 0.001, d: 0.05, gain: 0.3 },
    ],
  }],
  blaster: ["Sci-fi blaster bolt", {
    echo: [0.07, 0.3, 0.18],
    layers: [
      { wave: "square", duty: 0.25, freq: 950, to: 160, curve: 2.5, a: 0.001, d: 0.14, shape: 2, lp: 5000, kt: 1 },
      { wave: "noise", bp: 3000, q: 0.8, a: 0.001, d: 0.05, shape: 3, gain: 0.6 },
      { wave: "sine", freq: 180, to: 60, a: 0.001, d: 0.08, gain: 0.6 },
    ],
  }],
  zap: ["Electric zap", {
    vary: 1, varyF: 2, varyG: 1.5,
    layers: [
      { wave: "crunch", freq: 6000, to: 1500, hp: 1200, lp: 9000, a: 0.001, d: 0.15, shape: -3, drive: 3, gain: 0.8 },
      { wave: "saw", freq: 2600, to: 500, vib: [60, 3], hp: 400, lp: 6000, kt: 1, a: 0.001, d: 0.1, shape: -4, gain: 0.5 },
      { wave: "square", duty: 0.1, freq: 120, bp: 1500, q: 2, a: 0.001, d: 0.12, shape: -4, gain: 0.5 },
    ],
  }],
  pew: ["Tiny pew for bullet-hell spam", {
    vary: 1, varyF: 2, varyG: 1.5,
    layers: [{ wave: "square", duty: 0.25, freq: 2100, to: 600, curve: 4, a: 0.001, d: 0.08, shape: 2, hp: 150, lp: 7000, kt: 1 }],
  }],
  gunshot: ["Pistol shot with room tail", {
    varyF: 2, varyG: 1.5,
    verb: [0.25, 0.2],
    layers: [
      { wave: "noise", bp: 2500, q: 0.7, a: 0.001, d: 0.02, shape: -6, drive: 3, gain: 0.6 },
      { wave: "noise", bp: 1100, q: 1, a: 0.001, d: 0.1, shape: -4, drive: 3 },
      { wave: "noise", hp: 150, lp: 7000, lpTo: 1200, a: 0.001, d: 0.18, shape: -5, drive: 2 },
      { wave: "sine", freq: 180, to: 80, curve: 3, a: 0.001, d: 0.1, shape: -5, drive: 2, gain: 0.5 },
      { wave: "pink", bp: 1400, q: 1, a: 0.001, d: 0.22, shape: -4, gain: 0.3 },
    ],
  }],
  shotgun: ["Shotgun blast, wide and heavy", {
    verb: [0.45, 0.22],
    layers: [
      { wave: "noise", hp: 300, lp: 8000, lpTo: 1500, a: 0.001, d: 0.4, shape: 3.5, drive: 2.5, gain: 1.2 },
      { wave: "sine", freq: 120, to: 40, curve: 3, a: 0.001, d: 0.22, drive: 2 },
      { wave: "brown", lp: 600, a: 0.001, d: 0.35, gain: 0.7 },
    ],
  }],
  "shoot-retro": ["8-bit shot", {
    rate: 16000,
    layers: [
      { wave: "crunch", freq: 3000, to: 600, a: 0.001, d: 0.14, shape: 2, drive: 1 },
      { wave: "square", freq: 600, to: 150, a: 0.001, d: 0.1, drive: 1, gain: 0.6 },
    ],
  }],
  railgun: ["Charge whine, then a piercing shot", {
    echo: [0.09, 0.3, 0.15],
    verb: [0.4, 0.2],
    layers: [
      { wave: "sine", freq: 600, to: 3200, a: 0.25, d: 0.02, shape: 1, gain: 0.35 },
      { wave: "saw", freq: 3200, to: 140, curve: 3, at: 0.26, a: 0.001, d: 0.35, shape: 2, lp: 7000, lpTo: 800 },
      { wave: "noise", hp: 2000, at: 0.26, a: 0.001, d: 0.2, gain: 0.5 },
      { wave: "sine", freq: 100, to: 40, at: 0.26, a: 0.001, d: 0.2, drive: 1 },
    ],
  }],
  ray: ["Warbling ray gun", {
    layers: [{ wave: "sine", freq: 900, to: 300, fm: [0.5, 6, 0.3], vib: [11, 1], a: 0.004, h: 0.15, d: 0.25, shape: 2 }],
  }],
  plasma: ["Plasma ball launch", {
    layers: [
      { wave: "saw", freq: 300, to: 120, lp: 3000, lpTo: 600, q: 4, vib: [25, 1], a: 0.003, d: 0.3, shape: 2 },
      { wave: "noise", bp: 2400, bpTo: 800, q: 2, a: 0.003, d: 0.2, gain: 0.4 },
    ],
  }],
  missile: ["Rocket launch whoosh", {
    layers: [
      { wave: "noise", bp: 600, bpTo: 3500, q: 1.2, a: 0.02, h: 0.3, d: 0.4, shape: 2, drive: 0.5 },
      { wave: "brown", lp: 400, a: 0.002, d: 0.5, gain: 0.7 },
      { wave: "sine", freq: 300, to: 900, a: 0.05, h: 0.25, d: 0.3, gain: 0.15 },
    ],
  }],
  ricochet: ["Bullet ricochet: sharp tick and a falling whine", {
    verb: [0.3, 0.15],
    layers: [
      { wave: "noise", bp: 3000, q: 1, a: 0.001, d: 0.012, shape: 3, drive: 2, gain: 0.6 },
      { wave: "metal", freq: 1800, hp: 3000, a: 0.001, d: 0.05, shape: 3, gain: 0.35 },
      { wave: "sine", freq: 3400, to: 1500, curve: 0.8, vib: [28, 0.25], at: 0.008, a: 0.004, d: 0.4, shape: 2 },
      { wave: "triangle", freq: 1700, to: 750, curve: 0.8, vib: [28, 0.25], at: 0.008, a: 0.004, d: 0.3, shape: 2.5, gain: 0.25 },
    ],
  }],
  "dry-fire": ["Empty gun: the hammer clicks, nothing fires", {
    verb: [0.15, 0.1],
    layers: [
      { wave: "metal", freq: 1200, bp: 3500, q: 2, a: 0.001, h: 0.006, d: 0.03, shape: 3, drive: 4 },
      { wave: "sine", freq: 320, to: 200, at: 0.002, a: 0.001, d: 0.04, shape: 3, drive: 1, gain: 0.4 },
      { wave: "metal", freq: 1500, bp: 4000, q: 2, at: 0.06, a: 0.001, d: 0.02, shape: 3, drive: 2, gain: 0.5 },
    ],
  }],
  reload: ["Reload: two metal clicks", {
    layers: [
      { wave: "metal", freq: 1100, bp: 3500, q: 2, a: 0.001, d: 0.06, shape: 3, drive: 2 },
      { wave: "noise", bp: 1500, q: 2, at: 0.005, a: 0.001, d: 0.03, gain: 0.4 },
      { wave: "metal", freq: 800, bp: 2400, q: 2, at: 0.22, a: 0.001, d: 0.09, shape: 3, drive: 2 },
      { wave: "noise", bp: 1100, q: 2, at: 0.225, a: 0.001, d: 0.04, gain: 0.5 },
      { wave: "sine", freq: 200, to: 140, at: 0.22, a: 0.001, d: 0.05, gain: 0.4 },
    ],
  }],
  "bow-twang": ["Bowstring released", {
    vary: 1,
    varyF: 2,
    layers: [
      { wave: "pluck", freq: 98, a: 0.001, d: 0.45, shape: -3, damp: 0.994, blend: 0.46, lp: 2200 },
      { wave: "noise", bp: 1500, a: 0.001, d: 0.012, shape: -5, gain: 0.5 },
      { wave: "noise", bp: 900, bpTo: 2600, q: 2, at: 0.02, a: 0.03, d: 0.12, shape: -3, gain: 0.25 },
    ],
  }],
  "machine-gun": ["Automatic burst, five rounds", {
    vary: 0.3,
    varyF: 1.5,
    verb: [0.3, 0.12],
    layers: [0, 0.075, 0.15, 0.225, 0.3].flatMap((at, i) => [
      { wave: "noise" as const, hp: 300, lp: 6000, lpTo: 1500, at, a: 0.001, d: 0.05, shape: -5, drive: 2, gain: 0.9 - (i % 2) * 0.1 },
      { wave: "sine" as const, freq: 150, to: 60, at, a: 0.001, d: 0.06, shape: -5, drive: 1.5, gain: 0.7 },
      { wave: "brown" as const, lp: 600, at, a: 0.001, d: 0.08, shape: -4, gain: 0.4 },
    ]),
  }],
  "shell-casing": ["Brass shell casings tinkle on the floor", {
    vary: 1,
    varyF: 2,
    varyG: 2,
    layers: [0, 0.08, 0.13].map((at, i) => ({ wave: "modal" as const, freq: 3200 + i * 250, modes: [1, 2.756, 5.404], at, a: 0.001, d: 0.12, shape: -5, gain: 1 - i * 0.3 })),
  }],
  flamethrower: ["Flamethrower burst: roaring hiss", {
    vary: 0.3,
    varyF: 2,
    layers: [
      { wave: "noise", bp: 1200, q: 0.7, a: 0.05, h: 0.5, d: 0.3, shape: -3, drive: 1.5 },
      { wave: "brown", lp: 500, a: 0.05, h: 0.5, d: 0.3, shape: -3, drive: 1, gain: 0.8 },
      ...Array.from({ length: 8 }, (_, i) => ({ wave: "noise" as const, bp: 3000, q: 2, at: 0.06 + i * 0.09, a: 0.001, d: 0.01, shape: -5, gain: 0.3 })),
    ],
  }],
  cannon: ["Cannon: a deep blast and a rolling tail", {
    vary: 0.3,
    varyF: 2,
    varyG: 1,
    verb: [0.45, 0.18],
    layers: [
      { wave: "noise", hp: 700, a: 0.001, d: 0.045, shape: -5, drive: 1.4 },
      { wave: "brown", lp: 380, lpTo: 80, a: 0.008, h: 0.06, d: 0.85, shape: -3, drive: 1.1 },
      { wave: "sine", freq: 68, to: 32, curve: 2, a: 0.002, d: 0.5, shape: -4, drive: 1 },
      { wave: "noise", bp: 550, q: 0.8, a: 0.01, d: 0.35, shape: -3, gain: 0.35 },
    ],
  }],
  "grenade-launch": ["Grenade launcher: hollow thoomp", {
    vary: 0.5,
    varyF: 1.5,
    verb: [0.3, 0.12],
    layers: [
      { wave: "sine", freq: 220, to: 70, curve: 2, a: 0.001, d: 0.2, shape: -4, drive: 1.5 },
      { wave: "noise", bp: 700, q: 2, a: 0.001, d: 0.08, shape: -5, drive: 1 },
      { wave: "noise", bp: 2500, bpTo: 1000, q: 1.5, at: 0.04, a: 0.01, d: 0.25, shape: -3, gain: 0.3 },
    ],
  }],
});
