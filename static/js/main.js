/* ── Petals ─────────────────────────────────────────────────── */
(function createPetals() {
  const container = document.querySelector(".petals");
  const icons = ["🌸", "🌿", "✿", "🍃", "💚", "✨"];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("span");
    el.className = "petal";
    el.textContent = icons[i % icons.length];
    el.style.left = Math.random() * 100 + "%";
    el.style.animationDuration = 8 + Math.random() * 12 + "s";
    el.style.animationDelay = Math.random() * 10 + "s";
    el.style.fontSize = 0.8 + Math.random() * 0.8 + "rem";
    container.appendChild(el);
  }
})();

/* ── Confetti ───────────────────────────────────────────────── */
function launchConfetti(duration = 4000) {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#86efac", "#4ade80", "#22c55e", "#f9a8d4", "#fde68a", "#bbf7d0", "#ffffff"];
  const pieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: 6 + Math.random() * 8,
    h: 4 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: 2 + Math.random() * 4,
    swing: Math.random() * 2 - 1,
    rotation: Math.random() * 360,
    rotSpeed: Math.random() * 6 - 3,
  }));

  const start = performance.now();

  function draw(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((p) => {
      p.y += p.speed;
      p.x += Math.sin(elapsed / 200 + p.swing) * 1.5;
      p.rotation += p.rotSpeed;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - elapsed / duration);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (elapsed < duration) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(draw);
}

/* ── Intro ──────────────────────────────────────────────────── */
const intro = document.getElementById("intro");
const main = document.getElementById("main");
const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {
  intro.classList.add("fade-out");
  main.classList.remove("hidden");
  launchConfetti(5000);

  setTimeout(() => {
    intro.style.display = "none";
  }, 800);
});

/* ── Scroll reveal ────────────────────────────────────────────── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".wish-card, .gallery-item, .letter-paper").forEach((el) => {
  observer.observe(el);
});

/* ── Resize confetti canvas ───────────────────────────────────── */
window.addEventListener("resize", () => {
  const canvas = document.getElementById("confetti");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
