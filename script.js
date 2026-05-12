const slides = Array.from(document.querySelectorAll(".slide"));
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const progressBar = document.getElementById("progressBar");
const counter = document.getElementById("counter");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const demoBtn = document.getElementById("demoBtn");
const demoRing = document.getElementById("demoRing");
const demoText = document.getElementById("demoText");
const heroScore = document.getElementById("heroScore");
const navButtons = document.querySelectorAll("[data-goto]");

let currentSlide = 0;

const demoPlayers = [
  {
    score: 87,
    text: "Strong match for high pressing 4-3-3 system. Recommended to buy."
  },
  {
    score: 64,
    text: "Good technical level, but salary and injury history increase risk."
  },
  {
    score: 42,
    text: "Weak tactical fit. Better to monitor or reject this transfer."
  },
  {
    score: 91,
    text: "Excellent market opportunity. Fits squad gap and future age profile."
  }
];

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  const progress = ((currentSlide + 1) / slides.length) * 100;
  progressBar.style.width = `${progress}%`;
  counter.textContent = `${currentSlide + 1} / ${slides.length}`;

  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === slides.length - 1;
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function runDemoAnalysis() {
  const player = demoPlayers[Math.floor(Math.random() * demoPlayers.length)];
  demoRing.textContent = `${player.score}%`;
  heroScore.textContent = `${player.score}%`;
  demoText.textContent = player.text;

  if (player.score >= 80) {
    demoRing.style.filter = "drop-shadow(0 0 24px rgba(128,255,114,0.45))";
  } else if (player.score >= 60) {
    demoRing.style.filter = "drop-shadow(0 0 24px rgba(0,230,255,0.35))";
  } else {
    demoRing.style.filter = "drop-shadow(0 0 24px rgba(255,92,124,0.4))";
  }

  showSlide(6);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

startBtn.addEventListener("click", () => showSlide(1));
restartBtn.addEventListener("click", () => showSlide(0));
demoBtn.addEventListener("click", runDemoAnalysis);

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSlide(Number(button.dataset.goto));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") prevSlide();
  if (event.key.toLowerCase() === "d") runDemoAnalysis();
});

showSlide(0);
