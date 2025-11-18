// Animated moving and twinkling stars over a gradient background

const starCount = 60;
const stars = [];
const canvas = document.createElement('canvas');
canvas.id = "stars-bg";
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100vw";
canvas.style.height = "100vh";
canvas.style.zIndex = "0";
canvas.style.pointerEvents = "none";
canvas.style.opacity = "0.23";
document.body.insertBefore(canvas, document.body.firstChild);

let w, h, ctx;

function resizeCanvas() {
  w = window.innerWidth;
  h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;
}
resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  // Optionally, reposition stars when resizing
  for (const s of stars) {
    s.x = Math.random() * w;
    s.y = Math.random() * h;
  }
});

function random(a, b) {
  return a + Math.random() * (b - a);
}

function createStars() {
  stars.length = 0;
  for (let i = 0; i < starCount; i++) {
    let angle = random(0, Math.PI*2);
    let speed = random(0.05, 0.20);
    stars.push({
      x: random(0, w),
      y: random(0, h),
      r: random(0.7, 1.9),
      a: random(0.33, 1),
      twinkle: random(0.007, 0.02) * (Math.random() > 0.5 ? 1 : -1),
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed
    });
  }
}
createStars();

function animateStars() {
  ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${s.a})`;
    ctx.shadowColor = "#fff";
    ctx.shadowBlur = 10 * s.r;
    ctx.fill();
    // Twinkle animation
    s.a += s.twinkle;
    if (s.a > 1 || s.a < 0.22) s.twinkle *= -1;
    // Move star
    s.x += s.dx;
    s.y += s.dy;
    // Bounce at the edges
    if (s.x < 0 || s.x > w) s.dx *= -1;
    if (s.y < 0 || s.y > h) s.dy *= -1;
  }
  requestAnimationFrame(animateStars);
}
animateStars();
