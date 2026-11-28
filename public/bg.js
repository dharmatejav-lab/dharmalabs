/*
  Interactive "live wallpaper" background.
  A field of fine lines and corner marks at different depths. They drift slowly,
  shift with the cursor (parallax: nearer lines move more), and light up in the
  accent colour near the pointer. Respects prefers-reduced-motion.
*/
(function () {
  const canvas = document.getElementById("bg");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 0, H = 0, dpr = 1, items = [];
  let mx = 0, my = 0, tx = 0, ty = 0;           // normalised pointer (-1..1), and its eased value
  let px = -9999, py = -9999;                     // pointer in pixels
  let colors = { line: "#B9A595", accent: "#FE710C" };

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    colors.line = cs.getPropertyValue("--field").trim() || colors.line;
    colors.accent = cs.getPropertyValue("--brand").trim() || colors.accent;
  };

  const rand = (a, b) => a + Math.random() * (b - a);

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((W * H) / 11000);
    items = [];
    for (let i = 0; i < count; i++) {
      const kind = Math.random() < 0.12 ? "corner" : (Math.random() < 0.5 ? "h" : "v");
      items.push({
        kind,
        x: rand(-0.05, 1.05) * W,
        y: rand(-0.05, 1.05) * H,
        len: Math.random() < 0.15 ? rand(120, 260) : rand(16, 90),
        z: rand(0.15, 1),                 // depth: 1 = near, moves most
        a: rand(0.25, 0.7),               // base opacity
        phase: rand(0, Math.PI * 2),
        flip: Math.random() < 0.5 ? 1 : -1,
      });
    }
  }

  function draw(t) {
    tx += (mx - tx) * 0.06; ty += (my - ty) * 0.06;
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (const it of items) {
      const drift = reduce ? 0 : Math.sin(t * 0.00025 + it.phase) * 6 * it.z;
      const x = it.x - tx * 38 * it.z + (it.kind === "v" ? drift : 0);
      const y = it.y - ty * 38 * it.z + (it.kind === "h" ? drift : 0);

      // Glow near the pointer
      const d = Math.hypot(x - px, y - py);
      const near = Math.max(0, 1 - d / 180);
      ctx.strokeStyle = near > 0.05 ? colors.accent : colors.line;
      ctx.globalAlpha = Math.min(1, it.a * (0.45 + 0.55 * it.z) + near * 0.6);

      ctx.beginPath();
      if (it.kind === "h") { ctx.moveTo(x, y); ctx.lineTo(x + it.len, y); }
      else if (it.kind === "v") { ctx.moveTo(x, y); ctx.lineTo(x, y + it.len); }
      else { const s = it.len * 0.5; ctx.moveTo(x + s * it.flip, y); ctx.lineTo(x, y); ctx.lineTo(x, y + s); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  let raf = 0;
  const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };

  window.addEventListener("pointermove", (e) => {
    px = e.clientX; py = e.clientY;
    mx = (e.clientX / W) * 2 - 1; my = (e.clientY / H) * 2 - 1;
    if (reduce) draw(0);
  }, { passive: true });
  window.addEventListener("pointerleave", () => { px = py = -9999; mx = my = 0; });
  // Gentle parallax on phones: follow device tilt if available, otherwise scroll.
  window.addEventListener("scroll", () => { if (px < 0) my = Math.max(-1, Math.min(1, (window.scrollY % 2000) / 1000 - 1)) * 0.4; }, { passive: true });

  let resizeTimer;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { build(); if (reduce) draw(0); }, 150); });
  window.addEventListener("themechange", () => { readColors(); if (reduce) draw(0); });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { readColors(); if (reduce) draw(0); });
  document.addEventListener("visibilitychange", () => {
    if (reduce) return;
    if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop);
  });

  readColors(); build();
  if (reduce) draw(0); else raf = requestAnimationFrame(loop);
})();
