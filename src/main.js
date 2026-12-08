// Ember Orbit: a small, complete game to start from. Tap, click or press
// space to jump between the inner and outer orbit, catch the sparks and
// dodge the rocks. Everything is plain JavaScript with no build step; split
// it into more files beside this one and import them with "./other.js".
const canvas = document.getElementById("screen");
const ctx = canvas.getContext("2d");

const COLORS = { sky: "#0b0d14", ember: "#ff7e3e", glow: "#ffb37a", spark: "#ffd152", rock: "#8a8fa8", ring: "#ffffff14", text: "#f4f1ec" };
const BEST_KEY = "ember-orbit-best";

let width = 0;
let height = 0;
let state = "title"; // title → playing → over
let score = 0;
let best = Number(localStorage.getItem(BEST_KEY)) || 0;
let time = 0;
let shake = 0;
const player = { angle: -Math.PI / 2, ring: 1, radius: 0 };
let things = []; // sparks and rocks, each on an orbit
let bursts = []; // particles
let stars = []; // the backdrop, made again at each size

const rings = () => {
  const size = Math.min(width, height);
  return [size * 0.2, size * 0.34];
};

function resize() {
  const scale = window.devicePixelRatio || 1;
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  stars = Array.from({ length: Math.round((width * height) / 5000) }, () => ({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.4 + 0.3, twinkle: Math.random() * 6 }));
}

function start() {
  state = "playing";
  score = 0;
  time = 0;
  things = [];
  player.angle = -Math.PI / 2;
  player.ring = 1;
  player.radius = rings()[1];
}

function press() {
  if (state === "playing") player.ring = 1 - player.ring;
  else start();
}

canvas.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  press();
});
window.addEventListener("keydown", (event) => {
  if (event.code === "Space" || event.code === "Enter" || event.code === "ArrowUp" || event.code === "ArrowDown") {
    event.preventDefault();
    if (!event.repeat) press();
  }
});
window.addEventListener("resize", resize);

function spawn() {
  // Things appear ahead of the player, on either orbit; more rocks as the score grows.
  const rockChance = Math.min(0.25 + score * 0.012, 0.55);
  things.push({
    angle: player.angle + Math.PI * (0.7 + Math.random() * 0.6),
    ring: Math.random() < 0.5 ? 0 : 1,
    kind: Math.random() < rockChance ? "rock" : "spark",
    life: 6,
  });
}

function burst(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 60 + Math.random() * 180;
    bursts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, color });
  }
}

const at = (angle, radius) => [width / 2 + Math.cos(angle) * radius, height / 2 + Math.sin(angle) * radius];

function update(dt) {
  time += dt;
  shake = Math.max(0, shake - dt * 30);
  for (const p of bursts) {
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.96;
    p.vy *= 0.96;
  }
  bursts = bursts.filter((p) => p.age < 0.8);
  if (state !== "playing") return;

  const [inner, outer] = rings();
  const speed = 1.6 + Math.min(score * 0.03, 1.6); // radians a second
  player.angle += speed * dt;
  player.radius += ((player.ring ? outer : inner) - player.radius) * Math.min(dt * 14, 1);
  if (Math.random() < dt * (1.1 + score * 0.02)) spawn();

  const [px, py] = at(player.angle, player.radius);
  for (const thing of things) {
    thing.life -= dt;
    const [x, y] = at(thing.angle, rings()[thing.ring]);
    if (Math.hypot(x - px, y - py) > 22) continue;
    thing.life = 0;
    if (thing.kind === "spark") {
      score += 1;
      burst(x, y, COLORS.spark, 14);
    } else {
      burst(px, py, COLORS.ember, 40);
      shake = 12;
      state = "over";
      if (score > best) {
        best = score;
        localStorage.setItem(BEST_KEY, String(best));
      }
    }
  }
  things = things.filter((t) => t.life > 0);
}

function text(value, x, y, size, alpha = 1) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = COLORS.text;
  ctx.font = `700 ${size}px system-ui, -apple-system, Segoe UI, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(value, x, y);
  ctx.globalAlpha = 1;
}

function draw() {
  ctx.save();
  ctx.fillStyle = COLORS.sky;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  for (const s of stars) {
    ctx.globalAlpha = 0.25 + Math.sin(time * 1.5 + s.twinkle) * 0.15;
    ctx.fillRect(s.x, s.y, s.r, s.r);
  }
  ctx.globalAlpha = 1;
  if (shake) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
  const cx = width / 2;
  const cy = height / 2;
  const [inner, outer] = rings();

  // A warm core and the two orbits.
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, inner * 0.8);
  core.addColorStop(0, "#ff7e3e55");
  core.addColorStop(1, "#ff7e3e00");
  ctx.fillStyle = core;
  ctx.fillRect(cx - inner, cy - inner, inner * 2, inner * 2);
  ctx.strokeStyle = COLORS.ring;
  ctx.lineWidth = 2;
  for (const r of [inner, outer]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (const thing of things) {
    const [x, y] = at(thing.angle, rings()[thing.ring]);
    const fade = Math.min(thing.life, 1);
    ctx.globalAlpha = fade;
    if (thing.kind === "spark") {
      ctx.fillStyle = COLORS.spark;
      ctx.shadowColor = COLORS.spark;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(x, y, 6 + Math.sin(time * 8 + thing.angle) * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    } else {
      ctx.fillStyle = COLORS.rock;
      ctx.beginPath();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + thing.angle * 3;
        const r = 11 + ((i * 37) % 5);
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  for (const p of bursts) {
    ctx.globalAlpha = 1 - p.age / 0.8;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
  }
  ctx.globalAlpha = 1;

  if (state === "playing") {
    const [px, py] = at(player.angle, player.radius);
    ctx.fillStyle = COLORS.ember;
    ctx.shadowColor = COLORS.glow;
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(px, py, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    text(String(score), cx, cy, Math.min(width, height) * 0.09);
  } else if (state === "title") {
    text("EMBER ORBIT", cx, cy - 18, Math.min(width * 0.09, 44));
    text("Tap or press space", cx, cy + 22, 16, 0.6 + Math.sin(time * 3) * 0.3);
  } else {
    text(String(score), cx, cy - 22, Math.min(width, height) * 0.09);
    text(`Best ${best} · tap to play again`, cx, cy + 26, 16, 0.75);
  }
  ctx.restore();
}

let last = performance.now();
function frame(now) {
  update(Math.min((now - last) / 1000, 0.05));
  last = now;
  draw();
  requestAnimationFrame(frame);
}

resize();
requestAnimationFrame(frame);
