/**
 * Per-sound Open Graph cards (1200x630 PNG) in the brand's pixel style, drawn in pure Node:
 * a palette raster with the pixel font and PNG chunks from src/png.ts. No browser, no image library.
 * Colours and the mark follow brand/make_brand.py.
 */
import { deflateSync } from "node:zlib";
import { chunk, FONT as F, SIGNATURE } from "../src/png.ts";

const INK = "#16130F",
  PAPER = "#F2EDE3",
  MUTED = "#A39A8C", // muted text on the dark card
  PLINK = "#BEFB67",
  LINE = "#3A342C";

// Category colours, dark-theme values from gallery/style.css.
export const CAT_COLORS: Record<string, string> = {
  ui: "#5b7a99", pickup: "#d4a017", jump: "#4f9d69", hit: "#c8553d", explosion: "#b4533f", powerup: "#e07a1f", shoot: "#b23a7b",
  footstep: "#a8987a", magic: "#8a7ee0", alert: "#d63f3f", jingle: "#2f8f8a", mechanic: "#8f8f8f", world: "#3b7ea1",
  creature: "#8a6d3b", nature: "#5f8a3a", card: "#a83a4f", vehicle: "#7a8b9e", horror: "#8e4a5e", farm: "#9c8a2e", scifi: "#2b93a8", puzzle: "#b95fa6",
};

// The brand wordmark glyphs and mark, ported from brand/make_brand.py.
class Canvas {
  px: Uint8Array;
  colors: string[] = [];
  readonly w: number;
  readonly h: number;
  constructor(w: number, h: number, bg: string) {
    this.w = w;
    this.h = h;
    this.px = new Uint8Array(w * h).fill(this.color(bg));
  }
  color(hex: string) {
    let i = this.colors.indexOf(hex.toUpperCase());
    if (i < 0) i = this.colors.push(hex.toUpperCase()) - 1;
    return i;
  }
  rect(x: number, y: number, w: number, h: number, hex: string) {
    const c = this.color(hex);
    const x0 = Math.max(0, Math.round(x)),
      y0 = Math.max(0, Math.round(y)),
      x1 = Math.min(this.w, Math.round(x + w)),
      y1 = Math.min(this.h, Math.round(y + h));
    for (let yy = y0; yy < y1; yy++) this.px.fill(c, yy * this.w + x0, yy * this.w + x1);
  }
  /** Pixel text; returns its width. 1 font pixel = `s` image pixels, 1 column gap between glyphs. */
  text(str: string, x: number, y: number, s: number, hex: string) {
    let cx = x;
    for (const ch of str) {
      const rows = (F[ch] ?? F[ch.toLowerCase()] ?? "").split(" ");
      rows.forEach((row, r) => [...row].forEach((v, c) => v == "X" && this.rect(cx + c * s, y + r * s, s, s, hex)));
      cx += 6 * s;
    }
    return cx - x - s;
  }
  png() {
    const raw = Buffer.alloc((this.w + 1) * this.h);
    for (let y = 0; y < this.h; y++) raw.set(this.px.subarray(y * this.w, (y + 1) * this.w), y * (this.w + 1) + 1);
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(this.w, 0);
    ihdr.writeUInt32BE(this.h, 4);
    ihdr.set([8, 3, 0, 0, 0], 8); // 8-bit, indexed colour
    const plte = Buffer.from(this.colors.flatMap((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))));
    return Buffer.concat([
      SIGNATURE,
      chunk("IHDR", ihdr),
      chunk("PLTE", plte),
      chunk("IDAT", deflateSync(raw, { level: 9 })),
      chunk("IEND", Buffer.alloc(0)),
    ]);
  }
}
export interface CardSound {
  name: string;
  cat: string;
  env: number[];
}

/** The 1200x630 card for one sound: category, name, its real waveform, "plinkfx · CC0". */
export function ogCard(s: CardSound, catTitle: string): Buffer {
  const W = 1200,
    H = 630,
    X = 72,
    c = new Canvas(W, H, INK);
  // top row: category on the left, the plinkfx lockup on the right
  c.rect(X, 64, 24, 24, CAT_COLORS[s.cat] || PLINK);
  c.text(catTitle.toLowerCase(), X + 44, 64, 4, MUTED);
  c.text("onemaker lab", W-X-300,64,4,PAPER);
  [10,26,36,24,12].forEach((h,i)=>c.rect(W-X-370+i*12,78-h/2,7,h,PLINK));
  // the name, as large as fits (17 characters at most in the catalogue today)
  const scale = Math.max(6, Math.min(16, Math.floor((W - 2 * X + 1) / (s.name.length * 6))));
  c.text(s.name, X, 150, scale, PAPER);
  // the waveform: 40 bars on a 6 px grid, centred on a line
  const n = s.env.length,
    step = Math.floor((W - 2 * X) / n),
    bw = Math.round(step * 0.68),
    mid = 150 + 9 * 16 + 120,
    unit = 6,
    maxH = 168;
  c.rect(X, mid - 1, W - 2 * X, 2, LINE);
  s.env.forEach((v, i) => {
    const bh = Math.max(unit, Math.round((Math.max(v, 0.03) * maxH) / unit / 2) * unit * 2);
    c.rect(X + i * step + Math.round((W - 2 * X - step * n) / 2), mid - bh / 2, bw, bh, PLINK);
  });
  // footer
  const fy = H - 64 - 7 * 4;
  c.text("onemaker lab · CC0", X, fy, 4, PAPER);
  const right = "free game sound effect";
  c.text(right, W - X - (right.length * 6 - 1) * 4, fy, 4, MUTED);
  return c.png();
}
