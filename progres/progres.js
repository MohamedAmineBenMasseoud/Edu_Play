/* ========= Keys (compatibles avec tes pages) ========= */
const KEY_POINTS = "eduplay_points_v1";
const KEY_PROGRESS = "eduplay_progress_v1";

/* ========= State ========= */
let points = Number(localStorage.getItem(KEY_POINTS) || 0);

let state = JSON.parse(localStorage.getItem(KEY_PROGRESS) || "{}");
state.week = state.week || {};        // ex: {"2026-02-16": true}
state.goals = state.goals || {
  playGames: { done: 0, target: 3 },       // jouer 3 jeux
  doActivities: { done: 0, target: 2 },    // faire 2 activités
  saveWater: { done: 0, target: 1 }        // mini défi
};
state.badges = state.badges || {
  tri: true,
  water: false,
  nature: false,
  speed: false,
  puzzle: true,
  champion: false
};

const els = {
  pointsValue: document.getElementById("pointsValue"),
  streakValue: document.getElementById("streakValue"),
  totalValue: document.getElementById("totalValue"),

  levelName: document.getElementById("levelName"),
  levelMeta: document.getElementById("levelMeta"),
  levelFill: document.getElementById("levelFill"),
  levelHint: document.getElementById("levelHint"),

  doneActivities: document.getElementById("doneActivities"),
  doneGames: document.getElementById("doneGames"),
  doneBadges: document.getElementById("doneBadges"),

  weekGrid: document.getElementById("weekGrid"),
  markTodayBtn: document.getElementById("markTodayBtn"),

  goals: document.getElementById("goals"),
  resetGoalsBtn: document.getElementById("resetGoalsBtn"),

  badgeGrid: document.getElementById("badgeGrid"),

  toast: document.getElementById("toast"),
};

function save(){
  localStorage.setItem(KEY_PROGRESS, JSON.stringify(state));
  localStorage.setItem(KEY_POINTS, String(points));
}

function toast(msg){
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  setTimeout(()=> els.toast.classList.remove("show"), 1600);
}

function clamp(n, a, b){ return Math.max(a, Math.min(b, n)); }

function todayISO(){
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,"0");
  const day = String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;
}

function startOfWeek(d=new Date()){
  const copy = new Date(d);
  const day = (copy.getDay()+6)%7; // lundi=0
  copy.setDate(copy.getDate()-day);
  copy.setHours(0,0,0,0);
  return copy;
}

function isoFromDate(d){
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,"0");
  const day = String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;
}

/* ========= Level ========= */
const levels = [
  { name:"🌱 Apprenti", min:0, max:100 },
  { name:"🌿 Explorateur", min:100, max:300 },
  { name:"🌎 Héros", min:300, max:600 },
  { name:"👑 Éco Master", min:600, max:999999 }
];

function getLevel(p){
  for(let i=levels.length-1;i>=0;i--){
    if(p >= levels[i].min) return levels[i];
  }
  return levels[0];
}

function updateHeader(){
  els.pointsValue.textContent = points;

  const lvl = getLevel(points);
  els.levelName.textContent = lvl.name;

  if(lvl.max === 999999){
    els.levelMeta.textContent = `${points} / ∞`;
    els.levelFill.style.width = "100%";
    els.levelHint.innerHTML = `Niveau maximum ! <b>Bravo 👑</b>`;
  }else{
    const span = lvl.max - lvl.min;
    const inLvl = points - lvl.min;
    const pct = clamp((inLvl/span)*100, 0, 100);
    els.levelMeta.textContent = `${points} / ${lvl.max}`;
    els.levelFill.style.width = pct.toFixed(0)+"%";
    const left = Math.max(0, lvl.max - points);
    els.levelHint.innerHTML = `Encore <b>${left}</b> pts pour le niveau suivant !`;
  }

  // mini stats (simples)
  els.doneGames.textContent = state.goals.playGames.done;
  els.doneActivities.textContent = state.goals.doActivities.done;

  const unlocked = Object.values(state.badges).filter(Boolean).length;
  els.doneBadges.textContent = unlocked;

  // total "jeux" (demo) = somme des goals done
  const total = state.goals.playGames.done + state.goals.doActivities.done + state.goals.saveWater.done;
  els.totalValue.textContent = total;
}

/* ========= Week + streak ========= */
const dayNames = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];

function renderWeek(){
  els.weekGrid.innerHTML = "";
  const start = startOfWeek(new Date());

  for(let i=0;i<7;i++){
    const d = new Date(start);
    d.setDate(start.getDate()+i);
    const iso = isoFromDate(d);
    const active = !!state.week[iso];

    const el = document.createElement("div");
    el.className = "day" + (active ? " active" : "");
    el.innerHTML = `
      <div class="dName">${dayNames[i]}</div>
      <div class="dStar">${active ? "⭐" : "☆"}</div>
    `;
    els.weekGrid.appendChild(el);
  }

  els.streakValue.textContent = calcStreak();
}

function calcStreak(){
  // compte les jours consécutifs jusqu’à aujourd’hui
  let count = 0;
  let d = new Date();
  for(;;){
    const iso = isoFromDate(d);
    if(state.week[iso]){
      count++;
      d.setDate(d.getDate()-1);
    }else{
      break;
    }
  }
  return count;
}

els.markTodayBtn.addEventListener("click", () => {
  const t = todayISO();
  if(state.week[t]){
    toast("⭐ Déjà fait aujourd’hui !");
    return;
  }
  state.week[t] = true;

  // petite récompense points
  points += 10;
  save();
  updateHeader();
  renderWeek();
  toast("🔥 Bravo ! +10 pts");
});

/* ========= Goals ========= */
const goalDefs = [
  { key:"playGames", emoji:"🎮", title:"Jouer à 3 jeux", reward: 15 },
  { key:"doActivities", emoji:"✅", title:"Faire 2 activités", reward: 20 },
  { key:"saveWater", emoji:"💧", title:"Défi : économiser l’eau", reward: 10 }
];

function renderGoals(){
  els.goals.innerHTML = "";

  goalDefs.forEach(def => {
    const g = state.goals[def.key];
    const pct = clamp((g.done / g.target) * 100, 0, 100);

    const wrap = document.createElement("div");
    wrap.className = "goal";
    wrap.innerHTML = `
      <div class="goalTop">
        <div class="goalTitle">${def.emoji} ${def.title}</div>
        <div class="goalMeta">${g.done} / ${g.target}</div>
      </div>
      <div class="goalBar"><div class="goalFill" style="width:${pct.toFixed(0)}%"></div></div>
      <div class="goalBtnRow">
        <button class="btn primary" data-add="${def.key}">+1</button>
        <button class="btn ghost" data-claim="${def.key}" ${g.done < g.target ? "disabled" : ""}>
          🎁 Récupérer +${def.reward} pts
        </button>
      </div>
    `;

    els.goals.appendChild(wrap);
  });

  // bind
  els.goals.querySelectorAll("[data-add]").forEach(b => {
    b.addEventListener("click", () => {
      const key = b.dataset.add;
      const g = state.goals[key];
      if(g.done >= g.target){
        toast("✅ Déjà terminé !");
        return;
      }
      g.done++;
      save();
      updateHeader();
      renderGoals();
      toast("✨ Bien joué !");
    });
  });

  els.goals.querySelectorAll("[data-claim]").forEach(b => {
    b.addEventListener("click", () => {
      const key = b.dataset.claim;
      const def = goalDefs.find(x => x.key === key);
      const g = state.goals[key];
      if(g.done < g.target){
        toast("🔒 Pas encore fini !");
        return;
      }

      // empêche double claim : on reset done à 0 et target augmente un peu
      points += def.reward;
      g.done = 0;
      g.target = Math.min(g.target + 1, 7);

      save();
      updateHeader();
      renderGoals();
      toast(`🎉 +${def.reward} pts !`);
    });
  });
}

els.resetGoalsBtn.addEventListener("click", () => {
  state.goals.playGames = { done: 0, target: 3 };
  state.goals.doActivities = { done: 0, target: 2 };
  state.goals.saveWater = { done: 0, target: 1 };
  save();
  updateHeader();
  renderGoals();
  toast("🔄 Reset !");
});

/* ========= Badges ========= */
const badgeDefs = [
  { key:"tri", emoji:"♻️", name:"Maître du tri" },
  { key:"water", emoji:"💧", name:"Gardien de l’eau" },
  { key:"nature", emoji:"🌳", name:"Protecteur nature" },
  { key:"speed", emoji:"⚡", name:"Éclair écolo" },
  { key:"puzzle", emoji:"🧩", name:"As du puzzle" },
  { key:"champion", emoji:"👑", name:"Champion" },
];

function renderBadges(){
  els.badgeGrid.innerHTML = "";
  badgeDefs.forEach(b => {
    const unlocked = !!state.badges[b.key];
    const el = document.createElement("div");
    el.className = "badge" + (unlocked ? "" : " locked");
    el.innerHTML = `
      <div class="badgeIcon">${b.emoji}</div>
      <div>${b.name}</div>
    `;
    els.badgeGrid.appendChild(el);
  });
}

/* ========= Init ========= */
updateHeader();
renderWeek();
renderGoals();
renderBadges();
