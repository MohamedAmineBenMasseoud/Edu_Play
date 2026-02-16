const cards = document.querySelectorAll(".mission-card");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const spark = document.querySelector(".spark");
const confetti = document.getElementById("confetti");

const stars = [
  document.getElementById("s1"),
  document.getElementById("s2"),
  document.getElementById("s3"),
  document.getElementById("s4"),
  document.getElementById("s5"),
];

function rand(min, max){ return Math.random() * (max - min) + min; }

function popConfetti(amount = 24){
  const w = window.innerWidth;
  for(let i=0; i<amount; i++){
    const dot = document.createElement("i");
    dot.style.left = rand(0, w) + "px";
    dot.style.top = rand(-40, 20) + "px";

    const colors = ["#7B61FF","#FF6FB1","#2EE7A7","#FFB703","#4DD6FF","#9BFF5A"];
    dot.style.background = colors[Math.floor(Math.random()*colors.length)];

    dot.style.width = rand(8, 14) + "px";
    dot.style.height = rand(8, 14) + "px";
    dot.style.borderRadius = rand(2, 8) + "px";

    confetti.appendChild(dot);
    setTimeout(() => dot.remove(), 1000);
  }
}

function updateProgress(){
  const doneCount = document.querySelectorAll(".mission-card.done").length;
  const total = cards.length;

  const percent = Math.round((doneCount / total) * 100);
  progressBar.style.width = percent + "%";
  progressText.textContent = percent + "%";

  // spark suit la barre
  spark.style.transform = `translateX(${Math.max(0, percent - 5)}%)`;

  // étoiles : 5 étoiles selon le pourcentage
  const activeStars = Math.round((percent / 100) * 5);
  stars.forEach((s, i) => s.classList.toggle("active", i < activeStars));
}

cards.forEach(card => {
  const btn = card.querySelector(".start-btn");

  btn.addEventListener("click", () => {
    if(card.classList.contains("done")) return;

    card.classList.add("done");
    btn.textContent = "Terminé ✅";

    popConfetti(30);
    updateProgress();
  });
});

updateProgress();
