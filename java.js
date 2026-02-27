// ======================
// Birthday Website JS (FULL FIXED)
// ======================

// ====== EDITABLE SETTINGS ======
const SETTINGS = {
  girlName: "My Love",
  makerName: "Bbstar",
  birthdayDate: "28 Feb",
  heroMessage:
    "I built this small website just to make you smile today. No stress. Just vibes. Just love. Just us. ❤️",

  funnyPopups: [
    "You know you are stubborn… but I still love you 😂❤️",
    "If you see food, you forget to be angry 😭🍲",
    "You’re my favorite distraction 😌✨",
    "Happy birthday, fine girl 💖. Come and collect your hug 🤭"
  ],

  revealTitle: "My Message For You 💌",
  revealBody:
    "Happy birthday, my love. ❤️ Thank you for being you. Thank you for loving me even when I’m not perfect. That alone means more than you know. You make my life softer, happier, and more peaceful. Your smile changes my mood instantly. Being with you feels right. It feels safe. Today I just want to remind you that you are special. Not just to the world but to me.",
  promise:
    "I promise to love you with actions, not just words. I promise to respect you, even in difficult moments. I promise to choose peace over pride. And most importantly, I promise to choose you every single day. ❤️ Now come here… I want a proper birthday hug. 🤭💙",

  // Set to your mp3 file name if you want, e.g. "music.mp3"
  musicFile: ""
};

// ====== HELPERS ======
const $ = (id) => document.getElementById(id);

// ====== SAFE SET TEXT ======
function safeText(id, value) {
  const el = $(id);
  if (el) el.textContent = value;
}

safeText("girlName", SETTINGS.girlName);
safeText("makerName", SETTINGS.makerName);
safeText("datePill", SETTINGS.birthdayDate);
safeText("heroText", SETTINGS.heroMessage);

// ====== MUSIC ======
const music = $("music");
if (music && SETTINGS.musicFile && SETTINGS.musicFile.trim() !== "") {
  music.src = SETTINGS.musicFile.trim();
}

// ====== TOAST ======
let toastTimer = null;
function toast(msg) {
  const t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1500);
}

// ====== MODAL ======
const modal = $("modal");

function openModal(title, body, showRevealBox = false) {
  safeText("modalTitle", title);
  safeText("modalBody", body);

  const revealBox = $("revealBox");
  if (revealBox) revealBox.style.display = showRevealBox ? "block" : "none";

  if (showRevealBox) safeText("promiseText", SETTINGS.promise);

  if (modal) modal.classList.add("show");
}

function closeModal() {
  if (modal) modal.classList.remove("show");
}

const closeBtn = $("closeModal");
if (closeBtn) closeBtn.addEventListener("click", closeModal);

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// ====== BUTTONS ======
const btnConfetti = $("btnConfetti");
if (btnConfetti) {
  btnConfetti.addEventListener("click", () => {
    burstConfetti();
    toast("Confetti!!! 🎉");
  });
}

const btnMemory = $("btnMemory");
if (btnMemory) {
  btnMemory.addEventListener("click", () => {
    const msg =
      SETTINGS.funnyPopups[Math.floor(Math.random() * SETTINGS.funnyPopups.length)];
    openModal("😂 Small Memory", msg, false);
    burstConfetti(0.55);
  });
}

const btnReveal = $("btnReveal");
if (btnReveal) {
  btnReveal.addEventListener("click", () => {
    openModal(SETTINGS.revealTitle, SETTINGS.revealBody, true);
    megaConfetti();
  });
}

const btnMoreConfetti = $("btnMoreConfetti");
if (btnMoreConfetti) {
  btnMoreConfetti.addEventListener("click", () => {
    megaConfetti();
  });
}

const btnSweet = $("btnSweet");
if (btnSweet) {
  btnSweet.addEventListener("click", () => {
    const lines = [
      "Come closer… I want whisper something 😘",
      "You’re my safe place 🥹❤️",
      "I choose you. Every time. 💖",
      "Today na your day. I’m proud of you. ✨"
    ];
    toast(lines[Math.floor(Math.random() * lines.length)]);
    burstConfetti(0.6);
  });
}

const btnMusic = $("btnMusic");
if (btnMusic && music) {
  btnMusic.addEventListener("click", () => {
    if (!music.src) {
      toast("Add a song file (mp3) and set SETTINGS.musicFile 🎵");
      return;
    }

    if (music.paused) {
      music.play()
        .then(() => toast("Music ON 🎵"))
        .catch(() => toast("Tap again to allow sound 🔊"));
    } else {
      music.pause();
      toast("Music OFF ⏸️");
    }
  });
}

// ====== Funny memory cards ======
document.querySelectorAll(".mem").forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card.dataset.title || "Memory", card.dataset.body || "", false);
    burstConfetti(0.5);
  });
});

// ====== CONFETTI (NO LIBRARY) ======
const canvas = $("confetti");
const ctx = canvas ? canvas.getContext("2d") : null;

let W = 0, H = 0;
let rafId = null;
const pieces = [];

function resize() {
  if (!canvas) return;
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function addPieces(count, power = 1) {
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: rand(0, W),
      y: rand(-20, H * 0.3),
      w: rand(6, 12),
      h: rand(8, 18),
      vx: rand(-3, 3) * power,
      vy: rand(2, 6) * power,
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.18, 0.18) * power,
      life: rand(70, 130),
      color: `hsl(${Math.floor(rand(0, 360))} 90% 60%)`
    });
  }
}

function draw() {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);

  for (let i = pieces.length - 1; i >= 0; i--) {
    const p = pieces[i];
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.vy += 0.05;
    p.life -= 1;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();

    if (p.y > H + 40 || p.life <= 0) pieces.splice(i, 1);
  }

  if (pieces.length > 0) {
    rafId = requestAnimationFrame(draw);
  } else {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function burstConfetti(power = 1) {
  addPieces(120, power);
  if (!rafId) draw();
}

function megaConfetti() {
  addPieces(260, 1.2);
  if (!rafId) draw();
}

setTimeout(() => burstConfetti(0.5), 600);

// ======================
// Floating Balloons BG
// ======================
(function makeBalloons(){
  const wrap = document.querySelector(".balloons");
  if(!wrap) return;

  const colors = ["blue", "pink", "purple"];
  const count = 6;

  for(let i = 0; i < count; i++){
    const b = document.createElement("div");
    b.className = "balloon " + colors[Math.floor(Math.random()*colors.length)];

    const w = Math.floor(55 + Math.random()*55);
    const dur = (14 + Math.random()*12).toFixed(1) + "s";
    const delay = (-Math.random()*20).toFixed(1) + "s";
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

// ======================
// OUR MEMORIES VIDEO PLAYER (FIXED)
// ======================
(function setupMemoryVideos(){
  const cards = document.querySelectorAll(".memoryCard");
  if (!cards.length) return;

  // Pause all videos
  const pauseAll = (except) => {
    document.querySelectorAll(".memoryCard video").forEach(v => {
      if (v !== except) v.pause();
    });
  };

  cards.forEach(card => {
    // ✅ Works if you have class="memVideo" OR not
    const video = card.querySelector("video");
    const btn = card.querySelector(".playBtn");

    if (!video || !btn) return;

    // default mute
    video.muted = true;
    video.playsInline = true;

    let fadeTimer = null;

    const showBtn = () => btn.classList.remove("hide");
    const hideBtnAfter3s = () => {
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => btn.classList.add("hide"), 3000);
    };

    const toggle = async () => {
      try{
        if (video.paused) {
          pauseAll(video);
          await video.play();
          showBtn();
          hideBtnAfter3s();
        } else {
          video.pause();
          showBtn();
          clearTimeout(fadeTimer);
        }
      }catch(err){
        // If browser blocks play
        toast("Video can’t play. Check file path/name.");
        showBtn();
      }
    };

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggle();
    });

    video.addEventListener("click", toggle);

    video.addEventListener("pause", () => {
      showBtn();
      clearTimeout(fadeTimer);
    });

    video.addEventListener("ended", () => {
      showBtn();
      clearTimeout(fadeTimer);
    });
  });
})();

// ======================
// Falling Ribbons
// ======================
(function ribbons(){
  const ribbonContainer = document.querySelector(".ribbons");
  if(!ribbonContainer) return;

  function createRibbon(){
    const ribbon = document.createElement("div");
    ribbon.classList.add("ribbon");

    const colors = ["blue","light","pink"];
    ribbon.classList.add(colors[Math.floor(Math.random()*colors.length)]);

    ribbon.style.left = Math.random() * 100 + "vw";
    ribbon.style.animationDuration = (5 + Math.random() * 5) + "s";
    ribbon.style.opacity = (0.35 + Math.random() * 0.65).toFixed(2);

    ribbonContainer.appendChild(ribbon);

    setTimeout(()=> ribbon.remove(), 10000);
  }

  // keep low to avoid lag
  setInterval(createRibbon, 400);
})();

document.querySelectorAll(".memoryCard video").forEach(v => {
  v.addEventListener("error", () => {
    alert("Video failed to load/play. Check src path or mp4 format.");
    console.log("VIDEO ERROR:", v.currentSrc, v.error);
  });
});