/* =========================
   State (tu peux remplacer par tes vraies données)
========================= */
const STORAGE_KEY = "eduplay_points_v1";
let points = Number(localStorage.getItem(STORAGE_KEY) || 0);

const levels = [
  { name: "🌱 Apprenti Vert", min: 0,   max: 100 },
  { name: "🌿 Explorateur Écolo", min: 100, max: 300 },
  { name: "🌎 Héros de la Planète", min: 300, max: 600 },
  { name: "👑 Éco Master", min: 600, max: 999999 }
];

const mysteryRewards = [
  { label: "🎉 Bonus +30 pts", type: "points", value: 30 },
  { label: "⭐ Bonus +50 pts", type: "points", value: 50 },
  { label: "🥳 Surprise : 1 badge", type: "badge", value: "Nouveau badge débloqué !" },
  { label: "🎁 Mini cadeau", type: "text", value: "Bravo ! Tu as gagné une surprise !" }
];

const els = {
  pointsValue: document.getElementById("pointsValue"),
  levelName: document.getElementById("levelName"),
  levelMeta: document.getElementById("levelMeta"),
  levelFill: document.getElementById("levelFill"),
  levelHint: document.getElementById("levelHint"),

  addPointsBtn: document.getElementById("addPointsBtn"),
  resetPointsBtn: document.getElementById("resetPointsBtn"),

  chips: Array.from(document.querySelectorAll(".chip[data-filter]")),
  rewards: Array.from(document.querySelectorAll(".reward")),
  toast: document.getElementById("toast"),

  modalOverlay: document.getElementById("modalOverlay"),
  closeModal: document.getElementById("closeModal"),
  modalCancel: document.getElementById("modalCancel"),
  modalExchange: document.getElementById("modalExchange"),
  modalTitle: document.getElementById("modalTitle"),
  modalDesc: document.getElementById("modalDesc"),

  dqClaimBtn: document.getElementById("dqClaimBtn"),
  dqText: document.getElementById("dqText"),

  openMysteryBtn: document.getElementById("openMysteryBtn"),
  mysteryCost: document.getElementById("mysteryCost"),
};

let modalTarget = null;

/* =========================
   Helpers
========================= */
function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

function savePoints(){
  localStorage.setItem(STORAGE_KEY, String(points));
}

function toast(msg){
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  setTimeout(() => els.toast.classList.remove("show"), 1800);
}

function burstConfetti(x, y){
  const count = 14;
  for(let i=0;i<count;i++){
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = x + "px";
    c.style.top = y + "px";
    const dx = (Math.random()*220 - 110).toFixed(0) + "px";
    const dy = (Math.random()*260 + 80).toFixed(0) + "px";
    c.style.setProperty("--dx", dx);
    c.style.setProperty("--dy", dy);

    const palette = ["#ff4fa1","#ff8a00","#4f8dff","#9a52ff","#28d17c","#ffd54f"];
    c.style.background = palette[Math.floor(Math.random()*palette.length)];

    document.body.appendChild(c);
    setTimeout(() => c.remove(), 950);
  }
}

function currentLevelInfo(p){
  for(let i = levels.length - 1; i >= 0; i--){
    if(p >= levels[i].min) return { ...levels[i], idx: i };
  }
  return { ...levels[0], idx: 0 };
}

function updateHeader(){
  els.pointsValue.textContent = points;

  const lvl = currentLevelInfo(points);
  els.levelName.textContent = lvl.name;

  if(lvl.max === 999999){
    els.levelMeta.textContent = `${points} / ∞`;
    els.levelFill.style.width = "100%";
    els.levelHint.innerHTML = `Tu es au niveau maximum ! <b>Bravo 👑</b>`;
    return;
  }

  const span = (lvl.max - lvl.min);
  const inLevel = points - lvl.min;
  const pct = clamp((inLevel / span) * 100, 0, 100);

  els.levelMeta.textContent = `${points} / ${lvl.max}`;
  els.levelFill.style.width = pct.toFixed(0) + "%";

  const left = Math.max(0, lvl.max - points);
  els.levelHint.innerHTML = left > 0
    ? `Encore <b>${left}</b> pts pour le niveau suivant !`
    : `Niveau suivant débloqué ! <b>✨</b>`;
}

function updateRewardsLockState(){
  els.rewards.forEach(card => {
    const cost = Number(card.dataset.cost || 0);
    const left = Math.max(0, cost - points);

    const locked = points < cost;
    card.classList.toggle("locked", locked);

    const leftEl = card.querySelector("[data-left]");
    if(leftEl) leftEl.textContent = left;

    const fill = card.querySelector("[data-miniFill]");
    if(fill){
      const pct = clamp((points / cost) * 100, 0, 100);
      fill.style.width = pct.toFixed(0) + "%";
    }

    const btn = card.querySelector("[data-exchange]");
    if(btn){
      btn.disabled = locked;
      btn.style.opacity = locked ? .65 : 1;
      btn.style.cursor = locked ? "not-allowed" : "pointer";
    }
  });
}

function applyFilter(tag){
  els.chips.forEach(c => c.classList.toggle("active", c.dataset.filter === tag));
  els.rewards.forEach(card => {
    const t = card.dataset.tag;
    const show = (tag === "all") || (t === tag);
    card.style.display = show ? "" : "none";
  });
}

function openModalFor(card){
  modalTarget = card;
  els.modalTitle.textContent = card.dataset.title || "Récompense";
  els.modalDesc.textContent = card.dataset.desc || "";
  els.modalOverlay.classList.add("open");
  els.modalOverlay.setAttribute("aria-hidden", "false");

  const cost = Number(card.dataset.cost || 0);
  const locked = points < cost;
  els.modalExchange.disabled = locked;
  els.modalExchange.style.opacity = locked ? .6 : 1;
  els.modalExchange.textContent = locked ? `🔒 Il manque ${cost - points} pts` : `Échanger (${cost} pts)`;
}

function closeModal(){
  els.modalOverlay.classList.remove("open");
  els.modalOverlay.setAttribute("aria-hidden", "true");
  modalTarget = null;
}

function exchange(card, clientX, clientY){
  const cost = Number(card.dataset.cost || 0);
  if(points < cost){
    toast(`🔒 Il manque ${cost - points} points`);
    return;
  }
  points -= cost;
  savePoints();
  updateHeader();
  updateRewardsLockState();

  toast(`🎉 Récompense obtenue : ${card.dataset.title || "Bravo !"}`);
  burstConfetti(clientX || window.innerWidth/2, clientY || window.innerHeight/2);
}

/* =========================
   Daily Quest (démo)
========================= */
let dailyClaimed = false;
els.dqClaimBtn.addEventListener("click", (e) => {
  if(dailyClaimed){
    toast("✅ Déjà récupéré aujourd’hui !");
    return;
  }
  dailyClaimed = true;
  points += 20;
  savePoints();
  updateHeader();
  updateRewardsLockState();
  updateMysteryCost();

  toast("🎯 Objectif réussi : +20 pts !");
  burstConfetti(e.clientX, e.clientY);

  els.dqClaimBtn.textContent = "✅ Reçu";
  els.dqClaimBtn.disabled = true;
  els.dqClaimBtn.style.opacity = .7;
  els.dqText.textContent = "Reviens demain pour un nouvel objectif !";
});

/* =========================
   Mystery Box
========================= */
const mysteryCostBase = 80;
function getMysteryCost(){
  return mysteryCostBase + Math.min(120, Math.floor(points / 10));
}
function updateMysteryCost(){
  els.mysteryCost.textContent = getMysteryCost();
}

els.openMysteryBtn.addEventListener("click", (e) => {
  const cost = getMysteryCost();
  if(points < cost){
    toast(`🔒 Il manque ${cost - points} points`);
    return;
  }
  points -= cost;

  const pick = mysteryRewards[Math.floor(Math.random()*mysteryRewards.length)];
  if(pick.type === "points"){
    points += pick.value;
    toast(`🎁 Boîte Mystère : ${pick.label}`);
  }else{
    toast(`🎁 Boîte Mystère : ${pick.value}`);
  }

  savePoints();
  updateHeader();
  updateRewardsLockState();
  updateMysteryCost();
  burstConfetti(e.clientX, e.clientY);
});

/* =========================
   Events
========================= */
els.chips.forEach(ch => {
  ch.addEventListener("click", () => applyFilter(ch.dataset.filter));
});

els.rewards.forEach(card => {
  const exBtn = card.querySelector("[data-exchange]");
  const dtBtn = card.querySelector("[data-details]");

  if(exBtn){
    exBtn.addEventListener("click", (e) => exchange(card, e.clientX, e.clientY));
  }
  if(dtBtn){
    dtBtn.addEventListener("click", () => openModalFor(card));
  }
});

els.modalExchange.addEventListener("click", () => {
  if(!modalTarget) return;
  exchange(modalTarget, window.innerWidth/2, window.innerHeight/2);
  closeModal();
});

els.closeModal.addEventListener("click", closeModal);
els.modalCancel.addEventListener("click", closeModal);
els.modalOverlay.addEventListener("click", (e) => {
  if(e.target === els.modalOverlay) closeModal();
});
window.addEventListener("keydown", (e) => {
  if(e.key === "Escape") closeModal();
});

/* Boutons test */
els.addPointsBtn.addEventListener("click", (e) => {
  points += 10;
  savePoints();
  updateHeader();
  updateRewardsLockState();
  updateMysteryCost();
  toast("✨ +10 pts !");
  burstConfetti(e.clientX, e.clientY);
});

els.resetPointsBtn.addEventListener("click", () => {
  points = 0;
  savePoints();
  updateHeader();
  updateRewardsLockState();
  updateMysteryCost();
  toast("🔄 Points remis à zéro");
});

/* Init */
updateHeader();
updateRewardsLockState();
updateMysteryCost();
applyFilter("all");
