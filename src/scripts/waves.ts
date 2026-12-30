// The text and portrait stay still. A pair of fine ribbons bends around the pointer.
export function mountWaves(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  const intro = canvas.parentElement!;
  const portrait = intro.querySelector<HTMLElement>('.portrait')!;
  const control = document.querySelector<HTMLButtonElement>('#motion');
  if (!context || !control) return;
  const ctx = context,
    button = control;

  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 720px)');
  let paused = reduce.matches,
    inView = true,
    frame = 0,
    last = 0,
    time = 0;
  let width = 0,
    height = 0,
    leftSpan = 0,
    rightSpan = 0;
  const pointer = { x: 0, y: 0, active: false, press: false };
  // Damped springs track both the contact point and applied pressure.
  const field = { x: 0, y: 0, force: 0, velocity: 0 };
  const { sin, cos, exp } = Math;
  let seed = 627;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const dust = Array.from({ length: 870 }, (_, i) => ({
    u: rand(),
    path: i % 3,
    strand: rand() * 2 - 1,
    offset: (rand() + rand() - 1) * (i % 5 ? 0.095 : 0.25),
    radius: i % 29 ? 0.4 + rand() ** 3 * 1.1 : 1.7 + rand() * 1.1,
    alpha: 0.22 + rand() * 0.75,
    speed: 0.009 + rand() * 0.018,
    tint: i % 13 === 0 ? 3 : i % 3,
    hollow: i % 3 === 0 || i % 7 === 0,
  }));

  // The third, shorter sweep occupies the empty upper corner on large displays.
  function point(path: number, u: number, s: number, offset = 0) {
    const corner = path === 2;
    const x = corner ? width - rightSpan * (1 - u) : u * leftSpan;
    const phase = time * 0.54 + s * 0.78;
    const a = 6.1 * u + 0.17 * sin(phase);
    let y: number;
    if (corner) {
      y = 0.16 - 0.077 * sin(u * 3.6 - 1.82) + s * (0.04 + 0.028 * cos(4 * u)) + offset * 0.54;
    } else if (mobile.matches) {
      y =
        path === 0
          ? 0.53 - 0.22 * cos(a - 0.77) + s * 0.071 * cos(a * 0.8)
          : 0.48 + 0.175 * cos(a + 0.07) + s * 0.06 * sin(a + 0.92);
      y += offset;
    } else {
      // Long arcs approach from the left, then open above and below the photo.
      y =
        path === 0
          ? 0.51 - 0.31 * cos(u * 4.65 + 0.42) + s * (0.07 + 0.045 * cos(u * 7.5))
          : 0.45 + 0.248 * cos(u * 4.05 + 0.28) + s * (0.055 + 0.05 * sin(u * 8.1 + 0.7));
      y += offset;
    }
    y += 0.022 * sin(phase + u * 6) + 0.012 * cos(phase * 1.4 - u * 9);
    y = height * 0.5 + (y - 0.5) * Math.min(height, leftSpan * 1.06);
    const dx = x - field.x,
      dy = y - field.y;
    const r = Math.min(126, height * 0.32) * 0.55;
    const force = field.force * exp(-(dx * dx + dy * dy) / (r * r));
    return { x: x + dx * force * 0.48, y: y + (dy * 0.94 + r * 0.1) * force };
  }

  function draw() {
    if (!width || !height) return;
    const dark = root.dataset.theme === 'dark';
    const palette = dark
      ? ['#8bb9ff', '#b79bff', '#bceaff', '#ffd39c']
      : ['#7887ea', '#a49aea', '#709fdc', '#9a8bdf'];
    ctx.clearRect(0, 0, width, height);
    for (let path = 0; path < (rightSpan ? 3 : 2); path++) {
      const corner = path === 2;
      const count = corner ? 4 : 7;
      for (let i = 0; i < count; i++) {
        const s = (2 * i) / (count - 1) - 1;
        const strong = i === 1 || i === count - 2;
        const color = palette[i === 1 ? 2 : i === count - 2 && path === 1 ? 3 : path % 2];
        const gradient = ctx.createLinearGradient(
          corner ? width - rightSpan : 0,
          0,
          corner ? width : leftSpan,
          0,
        );
        if (corner) {
          gradient.addColorStop(0, color + '00');
          gradient.addColorStop(0.9, color);
        } else {
          gradient.addColorStop(0, color + 'cc');
          gradient.addColorStop(0.27, color);
          gradient.addColorStop(0.61, color);
          gradient.addColorStop(1, color + '00');
        }
        ctx.strokeStyle = gradient;
        ctx.lineWidth = strong ? 1.15 : 0.72;
        ctx.globalAlpha = (strong ? 0.67 : 0.37) * (corner ? 0.76 : 1) * (dark ? 0.76 : 0.79);
        ctx.beginPath();
        for (let j = 0; j <= 105; j++) {
          const p = point(path, j / 105, s);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
    }
    for (const dot of dust) {
      if (dot.path === 2 && !rightSpan) continue;
      const u = (dot.u + time * dot.speed) % 1;
      const p = point(dot.path, u, dot.strand, dot.offset);
      const fade = dot.path === 2 ? u * 0.92 : Math.min(1, (1 - u) * 3.5);
      const r = dot.radius * (mobile.matches ? 0.73 : 1);
      ctx.fillStyle = palette[dot.tint];
      ctx.globalAlpha = fade * dot.alpha * (dark ? 0.86 : 0.78);
      if (dark && r > 1.55) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = palette[dot.tint];
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      if (dot.hollow && r >= 0.8) {
        ctx.strokeStyle = palette[dot.tint];
        ctx.lineWidth = Math.min(0.85, r * 0.55);
        ctx.stroke();
      } else {
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }

  function animate(now: number) {
    if (now - last < 1000 / (pointer.active || Math.abs(field.velocity) > 0.03 ? 65 : 32)) {
      frame = requestAnimationFrame(animate);
      return;
    }
    const dt = Math.min((now - (last || now)) / 1000, 0.033);
    time += dt;
    last = now;
    const follow = 1 - exp(-dt * 15);
    field.x += (pointer.x - field.x) * follow;
    field.y += (pointer.y - field.y) * follow;
    const target = pointer.active ? (pointer.press ? 1.55 : 0.93) : 0;
    field.velocity += ((target - field.force) * 122 - 12 * field.velocity) * dt;
    field.force += field.velocity * dt;
    draw();
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    if (paused || !inView || document.hidden) release();
    cancelAnimationFrame(frame);
    last = 0;
    intro.dataset.paused = button.dataset.paused = String(paused);
    button.title = paused ? 'Resume animation' : 'Pause animation';
    button.setAttribute('aria-label', button.title);
    if (!paused && inView && !document.hidden) frame = requestAnimationFrame(animate);
  }

  function contact(e: PointerEvent) {
    if (paused || !inView) return;
    const b = canvas.getBoundingClientRect();
    const x = e.clientX - b.left,
      y = e.clientY - b.top;
    if (y < 0 || y > height || (x > leftSpan && x < width - rightSpan)) {
      release();
      return;
    }
    if (!pointer.active && Math.abs(field.force) < 0.03) {
      field.x = x;
      field.y = y;
    }
    Object.assign(pointer, { x, y, active: true, press: e.buttons > 0 });
  }
  function release() {
    pointer.active = pointer.press = false;
  }
  window.addEventListener('pointermove', contact, { passive: true });
  window.addEventListener(
    'pointerdown',
    (event) => {
      contact(event);
      if (pointer.active) field.velocity += 6;
    },
    { passive: true },
  );
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  document.documentElement.addEventListener('pointerleave', release);
  window.addEventListener('blur', release);
  window.addEventListener('scroll', release, { passive: true });
  button.hidden = false;
  button.onclick = () => {
    paused = !paused;
    sync();
  };
  reduce.onchange = () => {
    paused = reduce.matches;
    sync();
  };
  document.addEventListener('visibilitychange', sync);
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  new IntersectionObserver(([item]) => {
    inView = item.isIntersecting;
    sync();
  }).observe(canvas);
  new ResizeObserver(() => {
    const rect = canvas.getBoundingClientRect();
    const photo = portrait.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    leftSpan = mobile.matches ? width : photo.right - rect.left + photo.width * 0.25;
    rightSpan = width >= 1050 ? width * 0.255 : 0;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }).observe(canvas);
  sync();
}
