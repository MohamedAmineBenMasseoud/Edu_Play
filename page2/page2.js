const confetti = document.getElementById("confetti");
const sparkBtn = document.getElementById("sparkBtn");

function rand(min, max){ return Math.random() * (max - min) + min; }

function popConfetti(amount = 26){
  const w = window.innerWidth;

  for(let i=0; i<amount; i++){
    const dot = document.createElement("i");
    dot.style.left = rand(0, w) + "px";
    dot.style.top = rand(-40, 20) + "px";
    dot.style.transform = `rotate(${rand(0,180)}deg)`;

    // petites couleurs fun (sans dépendance)
    const colors = ["#7B61FF","#FF6FB1","#2EE7A7","#FFB703","#4DD6FF","#9BFF5A"];
    dot.style.background = colors[Math.floor(Math.random()*colors.length)];

    dot.style.width = rand(8, 14) + "px";
    dot.style.height = rand(8, 14) + "px";
    dot.style.borderRadius = rand(2, 8) + "px";

    confetti.appendChild(dot);
    setTimeout(() => dot.remove(), 1000);
  }
}

sparkBtn.addEventListener("click", () => popConfetti(34));

// Petit “wow” auto au chargement
window.addEventListener("load", () => {
  setTimeout(() => popConfetti(18), 450);
});
