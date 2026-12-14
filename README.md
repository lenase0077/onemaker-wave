[![OneMaker Wave: game audio studio](docs/media/banner.png)](https://wave.onemakerlab.com/)

# OneMaker Wave

**<!-- count -->390<!-- /count --> procedural CC0 game sound effects and a 16-layer browser audio studio.** Browse, sculpt, layer, mutate, and export stereo WAVs for your game with no account and no external audio files. Built by [Leandro Serrano (OneMaker Lab)](https://github.com/lenase0077) as an expanded fork of [PlinkFX](https://github.com/maximilianfeix/plinkfx).

**[▶ Open Sound Gallery](https://wave.onemakerlab.com/)** · **[✦ Open Wave Studio](https://wave.onemakerlab.com/studio)** · **[Play 30s Demo Game](https://wave.onemakerlab.com/game)** · **[Watch Hero Video with Sound](docs/media/hero-16x9.mp4)**

---

## Sound Gallery

<a href="https://wave.onemakerlab.com/"><img src="docs/media/gallery.gif" alt="OneMaker Wave Sound Gallery: clicking tiles plays classic and Tower PSX sounds with live waveform, meter, and pitch/crush tweaking" width="100%"></a>

- **<!-- count -->390<!-- /count --> CC0 sounds across 22 categories:** all 303 original PlinkFX sounds plus **87 new Tower PSX sounds** (`Arsenal`, `Enemies & bosses`, and `Extras`).
- **Collection & pack filters:** switch between `All`, `Tower PSX` (with sub-pack chips), and `Originals`, or collapse and expand categories freely.
- **Live sound sculpting:** tune pitch (`-48` to `+48` st), length, tone, reverb, and bitcrush (`1` to `16` bit), audition 4 seeded takes, and inspect the waveform and BS.1770 loudness meter in real time.
- **Presets, A/B & export:** save local presets, compare edits against a locked A reference, share exact knob settings via URL, download single WAVs or 4-take ZIP packs (`22.05`, `44.1`, or `48 kHz`), or send any tweaked sound straight into Wave Studio.
- **8 interface languages:** English, Español, 简体中文, हिन्दी, العربية (RTL), Français, বাংলা, and Português.

---

## Wave Studio

<a href="https://wave.onemakerlab.com/studio"><img src="docs/media/studio.gif" alt="Wave Studio: 16-layer timeline, master waveform and FFT spectrum monitor, console profiles, and Sound DNA variations" width="100%"></a>

- **16-layer timeline:** drag and drop sounds onto the timeline with `10 ms` snap, zoom controls, per-track Mute/Solo, and 60-step Undo/Redo.
- **Master monitor:** real-time waveform and FFT spectrum view, dBFS peak readout, master volume, and headroom normalization.
- **Per-layer processing:** 7 audio profiles (`Original`, `PS1`, `PS2`, `Arcade`, `16-bit`, `VHS`, `Dungeon`), ADSR envelope, bass/treble EQ, drive, bitcrush, sample rate override, reverb, echo/delay, reverse, and 4 seeded takes.
- **Sound DNA & A/B compare:** lock the parameters you want to keep and generate 8 randomized mutations (`Gentle`, `Medium`, `Extreme`), and audition changes against an A/B reference.
- **Local projects & stereo export:** save multiple projects in `localStorage`, import/export project JSON, import presets from the gallery, and export 16-bit stereo WAV mixes, 4-take ZIPs, or separated stems ZIPs (`22.05`, `44.1`, `48 kHz`).

---

## What's inside

The library pairs all 303 upstream PlinkFX definitions with **87 new Tower PSX sounds**:

- **Arsenal (27):** `tactical-pistol`, `short-shotgun`, `arc-pulse-smg`, `tower-railgun`, `arc-tether-coil`, `sawblade-cannon`, `vortex-launcher`, and `orbital-drone` cues (`fire`, `equip`, `impact`, `charge`, `pierce`, etc.), plus `hitmarker` and `headshot-crit` feedback cues.
- **Enemies & bosses (33):** 7 enemy types (`tower-slime`, `bone-runner`, `rift-oculus`, `shield-brute`, `explosive-imp`, `iron-monolith`, `frost-weaver`) and 3 bosses (`cylinder-warden`, `forge-colossus`, `abyss-sovereign`).
- **Extras (27):** compact/heavy pistols, revolvers, rifles, suppressed firearms, anti-materiel shots, reloads, bullet impacts, and blade swings/parries.

<!-- catalog -->
| Category | Sounds | Examples |
|---|---:|---|
| UI | 36 | `click` `pause` `unpause` `save` `inventory` `confirm` `error` `plink` |
| Pickups | 19 | `coin` `coin-double` `coin-bag` `gem` `key` `heart` `ka-ching` |
| Jump & land | 12 | `jump` `jump-double` `jump-cartoon` `land` `land-heavy` `spring` |
| Hits | 23 | `hit` `hit-heavy` `punch` `whip` `hurt` `sword-hit` `hitmarker` `headshot-crit` |
| Explosions | 10 | `explosion` `explosion-big` `explosion-retro` `firework` `implosion` |
| Power-ups | 12 | `powerup` `level-up` `extra-life` `shield-on` `heal` `charge-up` |
| Shots & lasers | 74 | `laser` `blaster` `tower-railgun-fire` `arc-pulse-smg-fire` `sniper-shot` `sword-swing` |
| Footsteps | 12 | `step-grass` `step-stone` `step-wood` `step-metal` `step-snow` `step-water` |
| Magic | 13 | `sparkle` `spell-cast` `fireball` `ice` `teleport` `harp` `lightning` |
| Alerts | 13 | `alarm` `warning` `low-health` `heartbeat` `countdown` `radar-ping` |
| Jingles | 11 | `victory` `checkpoint` `level-complete` `game-over` `secret-found` `achievement` |
| Doors & mechanics | 11 | `door-open` `door-heavy` `ladder` `lock-open` `chest-open` `lever` |
| World | 20 | `whoosh` `swim` `splash` `glass-break` `fire-loop` (loop) `engine-idle` (loop) |
| Creatures | 49 | `bat-flap` `owl-hoot` `wolf-howl` `tower-slime-hop` `rift-oculus-beam` `abyss-sovereign-warp` |
| Nature | 13 | `thunder-far` `bird-chirp` `cricket-loop` (loop) `rain-loop` (loop) `wind-loop` (loop) |
| Cards & casino | 9 | `card-flip` `card-shuffle` `chip-stack` `dice-roll` `jackpot` |
| Vehicles | 14 | `engine-start` `gear-shift` `horn-truck` `tire-skid` `car-pass` `boost` |
| Horror | 7 | `jumpscare` `dread-drone` `whisper` `horror-sting` `music-box` |
| Farm & crafting | 12 | `axe-chop` `hammer-hit` `saw-cut` `drill` `harvest` `fish-bite` |
| Sci-fi & tech | 8 | `computer-beep` `scan` `access-granted` `door-slide` `glitch` |
| Puzzle | 6 | `swap` `match` `combo-chain` `line-clear` `merge` |
| Sports | 6 | `whistle` `bounce` `ball-kick` `net-swish` `crowd-cheer` `racquet` |
<!-- /catalog -->

---

## Engine export, CLI & code usage

> **Note:** The upstream `plinkfx` npm package does **not** include OneMaker Wave's 87 extra sounds. To export or play all <!-- count -->390<!-- /count --> sounds from the CLI, MCP server, or TypeScript modules, build from this repository:

```bash
npm ci
npm run build
node dist/cli.js export sfx/ --format both   # 48 kHz mono WAV + OGG (OGG requires ffmpeg)
```

- **Godot:** drop the exported folder into `res://` and turn off *Normalize* on import — levels are already matched.
- **Unity:** import WAVs with *Decompress On Load* for short cues (all exported files are mono).
- **Phaser / Howler:** use `--sprite` to pack sounds into one audio sprite with `.phaser.json` and `.json` (Howler) cue maps.

<details>
<summary>Web Audio player API, audio sprites, and local CLI / MCP commands</summary>

### Web Audio player (from local build)

```js
import { play, preload, stopAll, unlockAudio, volume, muted } from "./dist/index.js";

unlockAudio();
preload(["jump", "coin", "hit", "explosion"]);
play("tower-railgun-fire", { volume: 0.8, pan: -0.2 });
```

For tree-shaking when size matters, import the 3.1 kB core player and individual sound objects:

```js
import { play } from "./dist/core.js";
import { coin, jump } from "./dist/sounds.js";

play(coin);
```

Custom recipes are plain objects — tweak any sound in the gallery, open the **Parameters** tab, and paste the generated object. See [skills/plinkfx/reference.md](skills/plinkfx/reference.md) for all synthesis fields.

### Local CLI & MCP server

```bash
node dist/cli.js list                              # list all 390 sounds with descriptions
node dist/cli.js render tower-railgun-fire -o rail.wav
node dist/cli.js render door-heavy --png door.png  # waveform + spectrogram PNG
node dist/cli.js export public/sfx --sprite --format both
node dist/cli.js check --all                       # loudness, true-peak, and edge checks
node dist/cli.js measure file.wav                  # BS.1770 loudness & true-peak meter
node dist/cli.js mcp                               # start stdio MCP server
```

</details>

---

## Development & deployment

Requires **Node.js 24+**:

```bash
npm ci                 # install dependencies
npm run gallery:dev    # start local Vite dev server for gallery & Wave Studio
npm run gallery:build  # build static site into site/
npm run bake           # re-render catalog, level loudness, and update sounds.gen.ts
npm run typecheck      # run TypeScript type checking
npm test               # run Vitest suite
npx wrangler deploy    # deploy site/ to Cloudflare Workers Assets (wrangler.jsonc)
```

To regenerate the demo videos and GIFs in `docs/media/` (requires `ffmpeg` on `PATH` and Playwright Chromium):

```bash
npm run gallery:build
node scripts/serve.ts site 4173
node scripts/record.ts
```

---

## Credits & licenses

OneMaker Wave builds on **[PlinkFX](https://github.com/maximilianfeix/plinkfx)** by [Maxi](https://github.com/maximilianfeix), preserving its procedural synthesis engine, BS.1770 loudness meter, CLI/MCP tooling, and original 303 sound definitions.

<table><tr><td>

### Sounds: CC0 1.0 (Public Domain)

Use them in any game, app, video, or stream, commercial or not. **No credit needed.**
[LICENSE-SOUNDS](LICENSE-SOUNDS)

</td><td>

### Code: MIT

The engine, CLI, gallery, and Wave Studio.
[LICENSE](LICENSE)

</td></tr></table>
