"use strict";

const byId = (id) => document.getElementById(id);
const song = byId("song");
const music = byId("music");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const canvas = byId("sparkles");
const context = canvas.getContext("2d");
let stars = [];
let particles = [];
let animation = 0;

function fitCanvas() {
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(innerWidth * ratio);
  canvas.height = Math.round(innerHeight * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: 55 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    phase: Math.random() * 7,
    size: 0.5 + Math.random() * 1.5,
  }));
}

function paint(now) {
  context.clearRect(0, 0, innerWidth, innerHeight);
  for (const star of stars) {
    context.globalAlpha = 0.2 + 0.35 * (1 + Math.sin(now / 800 + star.phase));
    context.fillStyle = "#ffcee1";
    context.fillRect(star.x, star.y, star.size, star.size);
  }
  particles = particles.filter((particle) => now - particle.start < 1450);
  for (const particle of particles) {
    const time = (now - particle.start) / 1000;
    context.globalAlpha = Math.max(0, 1 - time / 1.45);
    context.fillStyle = particle.color;
    context.save();
    context.translate(
      particle.x + particle.dx * time,
      particle.y + particle.dy * time + 175 * time ** 2,
    );
    context.rotate(particle.spin * time);
    context.fillRect(-2, -3, particle.size, 5);
    context.restore();
  }
  context.globalAlpha = 1;
  if (!motion.matches) animation = requestAnimationFrame(paint);
}

function updateMotion() {
  cancelAnimationFrame(animation);
  particles = [];
  paint(performance.now());
}

function celebrate(element) {
  if (motion.matches) return;
  const box = element.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const colors = ["#ff91bb", "#ffe6a0", "#d7b5ff", "#fff5ef"];
  const start = performance.now();
  for (let i = 0; i < 95; i++) {
    particles.push({
      x,
      y,
      start,
      color: colors[i % colors.length],
      dx: (Math.random() - 0.5) * 550,
      dy: -85 - Math.random() * 310,
      size: 3 + Math.random() * 6,
      spin: (Math.random() - 0.5) * 15,
    });
  }
}

function showMusicState() {
  music.setAttribute("aria-pressed", String(!song.paused));
  music.querySelector("span").textContent = song.paused
    ? "Music off"
    : "Music on";
}

function playMusic() {
  song.volume = 0.68;
  return song.play().catch(showMusicState);
}

song.addEventListener("play", showMusicState);
song.addEventListener("pause", showMusicState);
music.addEventListener("click", () => {
  if (song.paused) playMusic();
  else song.pause();
});

let opened = false;
byId("open").addEventListener("click", () => {
  byId("gift").hidden = false;
  if (!opened && song.paused) playMusic();
  opened = true;
  byId("wish-title").focus({ preventScroll: true });
  byId("wish").scrollIntoView({
    behavior: motion.matches ? "instant" : "smooth",
  });
  celebrate(byId("open"));
});

byId("blow").addEventListener("click", (event) => {
  const cake = byId("cake");
  const isOut = cake.classList.toggle("out");
  event.currentTarget.textContent = isOut
    ? "ဖယောင်းတိုင် ပြန်ထွန်းမယ် ♡"
    : "မီးမှုတ်မယ် ✦";
  byId("wish-status").textContent = isOut
    ? "မိုးစက်ရဲ့ ဆုတောင်းလေး ပြည့်ပါစေ။ ♡"
    : "";
  if (isOut) celebrate(cake);
});

const viewer = byId("viewer");
for (const button of document.querySelectorAll("[data-photo]")) {
  button.addEventListener("click", () => {
    const thumbnail = button.querySelector("img");
    const large = byId("large-photo");
    large.src = thumbnail.src;
    large.alt = thumbnail.alt;
    viewer.showModal();
  });
}
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

const shiftBack = (text) =>
  text.replace(/[A-Z]/g, (letter) =>
    String.fromCharCode(65 + ((letter.charCodeAt(0) - 65 + 23) % 26)),
  );
byId("decode").addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = byId("code").value.trim().toUpperCase();
  const status = byId("decode-status");
  if (
    answer !== shiftBack(document.querySelector(".cipher code").textContent)
  ) {
    status.textContent =
      "နည်းနည်း လွဲနေသေးတယ်။ သဲလွန်စလေး ကြည့်ပြီး ထပ်စမ်းကြည့်ပါ။";
    return;
  }
  status.textContent = "";
  byId("decode").hidden = true;
  const message = byId("message");
  message.textContent =
    "ဒီကအရမ်းချစ်တယ်ဆိုတာ သိတယ်မလား ဟင်! မိုးစက် အနားမှာ အမြဲရှိချင်တာ။ဂရုစိုက်ပေးချင်တယ်။ဒီက စိတ်ပူပြီပြောလိုက်တာတေကလေ အနှောက်အယှက်ဖြစ်နေမှာလည်းစိုးတယ်။အပိုတေလုပ်နေတယ်လို့ ထင်နေမှာလည်းကြောက်တယ်။ပြီးတော့လေ ဒီက သဝန်လည်းတအား တိုတယ်သိလား။အဲံကြောင့်လည်း တစ်ခုခုဆို တအား သိချင်တယ်။အဲ့ဒါ မယုံလို့ မဟုတ်ဘူးနော်။မိုးစက် privacy ရှိတယ်ဆိုတာ နားလည်တယ်နော်။ပြီးတော့ ပြသနာသေးသေးလေးကနေ အကြီးအကျယ်ပြသနာ ဖြစ်သွားမှာလည်း ကြောက်တယ်။ ဒီက အရမ်းချစ်တယ်ဆိုတာလေးတော့ သိထားပေးနော်။  ♡";
  message.hidden = false;
  message.focus();
  celebrate(message);
});

fitCanvas();
updateMotion();
motion.addEventListener("change", updateMotion);
addEventListener("resize", () => {
  fitCanvas();
  if (motion.matches) paint(performance.now());
});
