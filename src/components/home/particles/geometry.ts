/** Build per-particle target positions: name text (sampled from a 2D canvas), galaxy, scatter. */
export async function buildParticleData(opts: { count: number; lines: string[]; worldWidth: number }) {
  const { count, lines, worldWidth } = opts;
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-bricolage").trim() || "sans-serif";
  const fontSize = 260;
  const font = `800 ${fontSize}px ${family}`;
  try { await document.fonts.load(font); } catch {}

  // --- rasterise the name ---
  const cv = document.createElement("canvas");
  const ctx = cv.getContext("2d", { willReadFrequently: true })!;
  ctx.font = font;
  const widths = lines.map((l) => ctx.measureText(l).width);
  const lineH = fontSize * 0.92;
  const W = Math.ceil(Math.max(...widths) + 40);
  const H = Math.ceil(lineH * lines.length + 60);
  cv.width = W; cv.height = H;
  ctx.font = font;
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 30 + lineH * (i + 0.5)));
  const img = ctx.getImageData(0, 0, W, H).data;

  const filled: number[] = [];
  const step = 2;
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      if (img[(y * W + x) * 4 + 3] > 140) filled.push(x, y);
    }
  }
  const scale = worldWidth / W;
  const nFilled = filled.length / 2;

  const aText = new Float32Array(count * 3);
  const aGalaxy = new Float32Array(count * 3);
  const aScatter = new Float32Array(count * 3);
  const aRand = new Float32Array(count);

  const ARMS = 3, R = 7.5;
  for (let i = 0; i < count; i++) {
    const k = ((Math.random() * nFilled) | 0) * 2;
    aText[i * 3] = (filled[k] - W / 2 + (Math.random() - 0.5) * step) * scale;
    aText[i * 3 + 1] = -(filled[k + 1] - H / 2 + (Math.random() - 0.5) * step) * scale;
    aText[i * 3 + 2] = (Math.random() - 0.5) * 0.25;

    // spiral galaxy
    const r = Math.pow(Math.random(), 1.6) * R;
    const arm = ((i % ARMS) / ARMS) * Math.PI * 2;
    const spin = r * 0.9;
    const rnd = (s: number) => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * s * (0.25 + r / R);
    aGalaxy[i * 3] = Math.cos(arm + spin) * r + rnd(1.2);
    aGalaxy[i * 3 + 1] = rnd(0.6);
    aGalaxy[i * 3 + 2] = Math.sin(arm + spin) * r + rnd(1.2);

    // scatter in a big shell
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, sr = 14 + Math.random() * 14;
    const s = Math.sqrt(1 - u * u);
    aScatter[i * 3] = s * Math.cos(th) * sr;
    aScatter[i * 3 + 1] = s * Math.sin(th) * sr;
    aScatter[i * 3 + 2] = u * sr - 6;

    aRand[i] = Math.random();
  }
  return { aText, aGalaxy, aScatter, aRand };
}
