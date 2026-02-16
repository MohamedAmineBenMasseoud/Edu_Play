const KEY_POINTS = "eduplay_points_v1";
let points = Number(localStorage.getItem(KEY_POINTS) || 0);

const els = {
  pointsValue: document.getElementById("pointsValue"),
  gamesGrid: document.getElementById("gamesGrid"),
  chips: Array.from(document.querySelectorAll(".chip[data-filter]")),
  searchInput: document.getElementById("searchInput"),

  modalOverlay: document.getElementById("modalOverlay"),
  closeModal: document.getElementById("closeModal"),
  mImg: document.getElementById("mImg"),
  mTitle: document.getElementById("mTitle"),
  mDesc: document.getElementById("mDesc"),
  mSkill: document.getElementById("mSkill"),
  mReward: document.getElementById("mReward"),
  mTime: document.getElementById("mTime"),
  mTry: document.getElementById("mTry"),
  mPlay: document.getElementById("mPlay"),
  previewBox: document.getElementById("previewBox"),

  toast: document.getElementById("toast")
};

let activeFilter = "all";
let activeGame = null;

function savePoints(){
  localStorage.setItem(KEY_POINTS, String(points));
}
function updatePoints(){
  els.pointsValue.textContent = points;
}

function toast(msg){
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  setTimeout(()=> els.toast.classList.remove("show"), 1600);
}

/* ===== Games list (multi-domain) ===== */
const GAMES = [
  {
    id:"math-rocket",
    tag:"math",
    title:"Fusée des Calculs",
    desc:"Résous des petits calculs pour faire décoller la fusée !",
    skill:"Addition / Soustraction",
    reward: 15,
    time: 3,
    img:"images/game-math-rocket.png",
    preview: {
      q: "Combien fait 7 + 5 ?",
      answers: ["10","12","13"],
      good: 1
    }
  },
  {
    id:"lang-story",
    tag:"lang",
    title:"Histoire Magique",
    desc:"Choisis les bons mots pour compléter une histoire drôle.",
    skill:"Vocabulaire",
    reward: 18,
    time: 4,
    img:"images/game-lang-story.png",
    preview: {
      q: "Le chat ___ dans le jardin.",
      answers: ["dort","mangeaient","hier"],
      good: 0
    }
  },
  {
    id:"science-lab",
    tag:"science",
    title:"Mini Labo",
    desc:"Découvre des expériences simples (sans danger) en quiz !",
    skill:"Sciences",
    reward: 16,
    time: 4,
    img:"images/game-science-lab.png",
    preview: {
      q: "Que boit une plante ?",
      answers: ["Du soda","De l’eau","Du lait"],
      good: 1
    }
  },
  {
    id:"logic-path",
    tag:"logic",
    title:"Chemin du Robot",
    desc:"Aide le robot à trouver la sortie (pense logique) !",
    skill:"Logique",
    reward: 20,
    time: 5,
    img:"images/game-logic-robot.png",
    preview: {
      q: "Si le robot avance 2 cases puis tourne à droite, où va-t-il ?",
      answers: ["Devant","À droite","En arrière"],
      good: 1
    }
  },
  {
    id:"memory-cards",
    tag:"memory",
    title:"Cartes Mémoire",
    desc:"Retourne les cartes et retrouve les paires !",
    skill:"Mémoire",
    reward: 14,
    time: 3,
    img:"images/game-memory-cards.png",
    preview: {
      q: "Trouve la paire : 🍎 ?",
      answers: ["🍎","🍌","🍇"],
      good: 0
    }
  },
  {
    id:"eco-hero",
    tag:"eco",
    title:"Héros Écolo",
    desc:"Choisis la meilleure action pour aider la planète.",
    skill:"Écologie",
    reward: 18,
    time: 3,
    img:"images/game-eco-hero.png",
    preview: {
      q: "Que faire avec une bouteille en plastique ?",
      answers: ["La jeter par terre","La recycler","La brûler"],
      good: 1
    }
  },
  {
    id:"creative-draw",
    tag:"creative",
    title:"Dessine & Devine",
    desc:"Dessine une forme simple et devine l’objet !",
    skill:"Créativité",
    reward: 12,
    time: 4,
    img:"images/game-creative-draw.png",
    preview: {
      q: "Si tu dessines un cercle + une tige verte, c’est…",
      answers: ["Une pomme","Un ballon","Un soleil"],
      good: 0
    }
  },
  {
    id:"geo-world",
    tag:"science",
    title:"Tour du Monde",
    desc:"Apprends les pays et les animaux du monde.",
    skill:"Culture",
    reward: 16,
    time: 4,
    img:"images/game-geo-world.png",
    preview: {
      q: "Le panda vit surtout en…",
      answers: ["Chine","Brésil","Norvège"],
      good: 0
    }
  }
];

/* ===== Render ===== */
function render(){
  const q = (els.searchInput.value || "").trim().toLowerCase();
  els.gamesGrid.innerHTML = "";

  const filtered = GAMES.filter(g => {
    const okTag = (activeFilter === "all") || (g.tag === activeFilter);
    const okSearch =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.desc.toLowerCase().includes(q) ||
      g.skill.toLowerCase().includes(q);
    return okTag && okSearch;
  });

  filtered.forEach(g => {
    const card = document.createElement("article");
    card.className = "card glass";
    card.dataset.tag = g.tag;

    card.innerHTML = `
      <div class="topRow">
        <div class="gameIcon"><img src="${g.img}" alt="${g.title}"></div>
        <div class="tag">${tagLabel(g.tag)}</div>
      </div>

      <h3>${g.title}</h3>
      <p>${g.desc}</p>

      <div class="metaRow">
        <div class="pMini">🎯 ${g.skill}</div>
        <div class="pMini">⭐ +${g.reward} pts</div>
        <div class="pMini">⏱️ ${g.time} min</div>
      </div>

      <div class="actions">
        <button class="play" data-play="${g.id}" type="button">▶️ Jouer</button>
        <button class="info" data-info="${g.id}" type="button">i</button>
      </div>
    `;

    els.gamesGrid.appendChild(card);
  });

  // bind
  els.gamesGrid.querySelectorAll("[data-info]").forEach(btn => {
    btn.addEventListener("click", () => openGame(btn.dataset.info));
  });
  els.gamesGrid.querySelectorAll("[data-play]").forEach(btn => {
    btn.addEventListener("click", () => startGame(btn.dataset.play));
  });
}

function tagLabel(tag){
  const map = {
    math:"➕ Math",
    lang:"📚 Français",
    science:"🧪 Science",
    logic:"🤖 Logique",
    memory:"🧠 Mémoire",
    eco:"♻️ Écolo",
    creative:"🎨 Créatif"
  };
  return map[tag] || tag;
}

/* ===== Modal ===== */
function openGame(id){
  activeGame = GAMES.find(g => g.id === id);
  if(!activeGame) return;

  els.mImg.src = activeGame.img;
  els.mTitle.textContent = activeGame.title;
  els.mDesc.textContent = activeGame.desc;
  els.mSkill.textContent = activeGame.skill;
  els.mReward.textContent = activeGame.reward;
  els.mTime.textContent = activeGame.time;

  els.previewBox.classList.remove("show");
  els.previewBox.innerHTML = "";

  els.modalOverlay.classList.add("open");
  els.modalOverlay.setAttribute("aria-hidden","false");
}

function closeModal(){
  els.modalOverlay.classList.remove("open");
  els.modalOverlay.setAttribute("aria-hidden","true");
  activeGame = null;
}
els.closeModal.addEventListener("click", closeModal);
els.modalOverlay.addEventListener("click", (e) => {
  if(e.target === els.modalOverlay) closeModal();
});
window.addEventListener("keydown", (e) => {
  if(e.key === "Escape") closeModal();
});

/* ===== Preview mini-quiz ===== */
els.mTry.addEventListener("click", () => {
  if(!activeGame) return;

  const p = activeGame.preview;
  els.previewBox.innerHTML = `
    <h4>👀 Petit aperçu</h4>
    <div class="q">${p.q}</div>
    <div class="ansRow">
      ${p.answers.map((a,i)=> `<button class="ans" data-a="${i}" type="button">${a}</button>`).join("")}
    </div>
  `;
  els.previewBox.classList.add("show");

  els.previewBox.querySelectorAll(".ans").forEach(b => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.a);
      els.previewBox.querySelectorAll(".ans").forEach(x => x.disabled = true);

      if(idx === p.good){
        b.classList.add("good");
        toast("✅ Bravo !");
      }else{
        b.classList.add("bad");
        const goodBtn = els.previewBox.querySelector(`.ans[data-a="${p.good}"]`);
        if(goodBtn) goodBtn.classList.add("good");
        toast("💡 Presque !");
      }
    });
  });
});

/* ===== Start game (demo) ===== */
function startGame(id){
  const g = GAMES.find(x => x.id === id);
  if(!g) return;

  points += g.reward;
  savePoints();
  updatePoints();
  toast(`🎉 +${g.reward} pts !`);

  // ici tu branches vers ta vraie page/jeu:
  // window.location.href = `play.html?game=${g.id}`;
}

els.mPlay.addEventListener("click", () => {
  if(!activeGame) return;
  startGame(activeGame.id);
});

/* ===== Filters & search ===== */
els.chips.forEach(c => {
  c.addEventListener("click", () => {
    activeFilter = c.dataset.filter;
    els.chips.forEach(x => x.classList.toggle("active", x === c));
    render();
  });
});
els.searchInput.addEventListener("input", render);

/* Init */
updatePoints();
render();
