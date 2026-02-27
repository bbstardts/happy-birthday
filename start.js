

// ====== CONFETTI ANIMATION ======

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let W, H;
let pieces = [];
let animationId;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

function random(min, max) {
  return Math.random() * (max - min) + min;
}

// Create confetti pieces
function createConfetti(count = 120) {
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: random(0, W),
      y: random(-H, 0),
      size: random(6, 12),
      speed: random(1, 3),
      drift: random(-1, 1),
      color: `hsl(${Math.floor(random(0, 360))}, 90%, 60%)`,
      rotation: random(0, 360),
      rotateSpeed: random(-5, 5)
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, W, H);

  pieces.forEach((p, index) => {
    p.y += p.speed;
    p.x += p.drift;
    p.rotation += p.rotateSpeed;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    ctx.restore();

    // Reset when off screen
    if (p.y > H) {
      p.y = -10;
      p.x = random(0, W);
    }
  });

  animationId = requestAnimationFrame(drawConfetti);
}

createConfetti();
drawConfetti();

// ======================
// Floating Balloons BG
// ======================
(function makeBalloons(){
  const wrap = document.querySelector(".balloons");
  if(!wrap) return;

  const colors = ["blue", "pink", "purple"];
  const count = 6; // increase to 18 if you want more

  for(let i = 0; i < count; i++){
    const b = document.createElement("div");
    b.className = "balloon " + colors[Math.floor(Math.random()*colors.length)];

    // random size, speed, position
    const w = Math.floor(55 + Math.random()*55);       // 55 - 110
    const dur = (14 + Math.random()*12).toFixed(1) + "s";  // 14 - 26s
    const delay = (-Math.random()*20).toFixed(1) + "s";    // negative = already floating
    const left = (Math.random()*100).toFixed(2) + "%";
    const op = (0.25 + Math.random()*0.35).toFixed(2);
    const string = Math.floor(90 + Math.random()*90) + "px";
    const swayDur = (3.5 + Math.random()*2.5).toFixed(1) + "s";

    b.style.setProperty("--w", w + "px");
    b.style.setProperty("--dur", dur);
    b.style.setProperty("--op", op);
    b.style.setProperty("--string", string);
    b.style.setProperty("--swayDur", swayDur);

    b.style.left = left;
    b.style.animationDelay = delay;

    wrap.appendChild(b);
  }
})();
