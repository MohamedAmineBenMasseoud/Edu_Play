/* =========================
   Storage
========================= */
const KEY_PROFILE = "eduplay_profile_v1";
const KEY_POINTS = "eduplay_points_v1";
const KEY_LANG = "eduplay_lang_v1";
const KEY_PARENT = "eduplay_parent_opts_v1";

// simple "code parent" (tu peux changer)
const PARENT_CODE = "1234";

/* =========================
   i18n dictionary (simple)
========================= */
const I18N = {
  fr: {
    navHome: "Accueil", navGames: "Jeux", navActivities: "Activités", navRewards: "Récompenses", navProfile: "Profil",
    profileTitle: "Mon Profil", profileSubtitle: "Change ton avatar, ton nom et la langue de l’application !",
    points: "points", level: "Niveau",
    kidInfoTitle: "Mes infos", kidInfoSub: "Ton prénom et ton âge",
    labelName: "Prénom", labelAge: "Âge",
    save: "Sauvegarder", reset: "Réinitialiser",
    languageTitle: "Langue", languageSub: "Choisis la langue de l’application",
    languageNote: "Astuce : tu peux changer la langue quand tu veux !",
    avatarTitle: "Avatar", avatarSub: "Choisis ton personnage préféré",
    fox: "Renard", panda: "Panda", owl: "Hibou", turtle: "Tortue",
    parentTitle: "Espace parent", parentSub: "Pour les grands seulement",
    parentHint: "Tape le code parent pour changer les réglages importants.",
    open: "Ouvrir",
    parentPanelTitle: "Réglages Parents",
    parentPanelSub: "Ici tu peux gérer des options importantes.",
    sounds: "Sons",
    timeLimit: "Limite de temps",
    noLimit: "Pas de limite",
    close: "Fermer"
  },
  en: {
    navHome: "Home", navGames: "Games", navActivities: "Activities", navRewards: "Rewards", navProfile: "Profile",
    profileTitle: "My Profile", profileSubtitle: "Change your avatar, name and app language!",
    points: "points", level: "Level",
    kidInfoTitle: "My info", kidInfoSub: "Your name and age",
    labelName: "Name", labelAge: "Age",
    save: "Save", reset: "Reset",
    languageTitle: "Language", languageSub: "Choose the app language",
    languageNote: "Tip: you can change the language anytime!",
    avatarTitle: "Avatar", avatarSub: "Pick your favorite character",
    fox: "Fox", panda: "Panda", owl: "Owl", turtle: "Turtle",
    parentTitle: "Parent area", parentSub: "Adults only",
    parentHint: "Enter the parent code to change important settings.",
    open: "Open",
    parentPanelTitle: "Parent Settings",
    parentPanelSub: "Manage important options here.",
    sounds: "Sounds",
    timeLimit: "Time limit",
    noLimit: "No limit",
    close: "Close"
  },
  es: {
    navHome: "Inicio", navGames: "Juegos", navActivities: "Actividades", navRewards: "Recompensas", navProfile: "Perfil",
    profileTitle: "Mi Perfil", profileSubtitle: "¡Cambia tu avatar, nombre y el idioma!",
    points: "puntos", level: "Nivel",
    kidInfoTitle: "Mis datos", kidInfoSub: "Tu nombre y edad",
    labelName: "Nombre", labelAge: "Edad",
    save: "Guardar", reset: "Reiniciar",
    languageTitle: "Idioma", languageSub: "Elige el idioma de la app",
    languageNote: "Consejo: ¡puedes cambiar el idioma cuando quieras!",
    avatarTitle: "Avatar", avatarSub: "Elige tu personaje favorito",
    fox: "Zorro", panda: "Panda", owl: "Búho", turtle: "Tortuga",
    parentTitle: "Zona padres", parentSub: "Solo adultos",
    parentHint: "Introduce el código para cambiar ajustes importantes.",
    open: "Abrir",
    parentPanelTitle: "Ajustes de padres",
    parentPanelSub: "Administra opciones importantes aquí.",
    sounds: "Sonidos",
    timeLimit: "Límite de tiempo",
    noLimit: "Sin límite",
    close: "Cerrar"
  },
  ar: {
    navHome: "الرئيسية", navGames: "الألعاب", navActivities: "الأنشطة", navRewards: "المكافآت", navProfile: "الملف",
    profileTitle: "ملفي", profileSubtitle: "غيّر صورتك واسمك ولغة التطبيق!",
    points: "نقاط", level: "المستوى",
    kidInfoTitle: "معلوماتي", kidInfoSub: "اسمك وعمرك",
    labelName: "الاسم", labelAge: "العمر",
    save: "حفظ", reset: "إعادة ضبط",
    languageTitle: "اللغة", languageSub: "اختر لغة التطبيق",
    languageNote: "يمكنك تغيير اللغة في أي وقت!",
    avatarTitle: "الصورة", avatarSub: "اختر شخصيتك المفضلة",
    fox: "ثعلب", panda: "باندا", owl: "بومة", turtle: "سلحفاة",
    parentTitle: "قسم الوالدين", parentSub: "للكبار فقط",
    parentHint: "أدخل رمز الوالدين لتغيير الإعدادات المهمة.",
    open: "فتح",
    parentPanelTitle: "إعدادات الوالدين",
    parentPanelSub: "إدارة الخيارات المهمة هنا.",
    sounds: "الأصوات",
    timeLimit: "حد الوقت",
    noLimit: "بدون حد",
    close: "إغلاق"
  }
};

/* =========================
   DOM
========================= */
const els = {
  pointsValue: document.getElementById("pointsValue"),
  levelName: document.getElementById("levelName"),
  levelPill: document.getElementById("levelPill"),

  kidName: document.getElementById("kidName"),
  kidAge: document.getElementById("kidAge"),
  saveProfileBtn: document.getElementById("saveProfileBtn"),
  resetProfileBtn: document.getElementById("resetProfileBtn"),

  langBtns: Array.from(document.querySelectorAll(".langBtn")),
  avatarImg: document.getElementById("avatarImg"),
  avatarChoices: Array.from(document.querySelectorAll(".avatarChoice")),
  changeAvatarBtn: document.getElementById("changeAvatarBtn"),

  parentCode: document.getElementById("parentCode"),
  parentOpenBtn: document.getElementById("parentOpenBtn"),
  parentResult: document.getElementById("parentResult"),

  toast: document.getElementById("toast"),

  modalOverlay: document.getElementById("modalOverlay"),
  closeModal: document.getElementById("closeModal"),
  modalCancel: document.getElementById("modalCancel"),
  modalSave: document.getElementById("modalSave"),
  optSounds: document.getElementById("optSounds"),
  optTime: document.getElementById("optTime"),
};

/* =========================
   Helpers
========================= */
function toast(msg){
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  setTimeout(() => els.toast.classList.remove("show"), 1600);
}

function getPoints(){
  return Number(localStorage.getItem(KEY_POINTS) || 0);
}

function levelFromPoints(p){
  if(p >= 600) return { emoji:"👑", name:"Éco Master" };
  if(p >= 300) return { emoji:"🌎", name:"Héros" };
  if(p >= 100) return { emoji:"🌿", name:"Explorateur" };
  return { emoji:"🌱", name:"Apprenti" };
}

function applyI18n(lang){
  const dict = I18N[lang] || I18N.fr;

  // direction RTL pour arabe
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if(dict[k]) el.textContent = dict[k];
  });

  // placeholder prénom (simple)
  if(lang === "en") els.kidName.placeholder = "Ex: Lina";
  if(lang === "es") els.kidName.placeholder = "Ej: Lina";
  if(lang === "ar") els.kidName.placeholder = "مثال: لينا";
  if(lang === "fr") els.kidName.placeholder = "Ex: Lina";
}

/* =========================
   Load / Save profile
========================= */
function loadProfile(){
  const saved = JSON.parse(localStorage.getItem(KEY_PROFILE) || "{}");
  const lang = localStorage.getItem(KEY_LANG) || saved.lang || "fr";

  els.kidName.value = saved.name || "";
  els.kidAge.value = saved.age || "8";

  const avatar = saved.avatar || "avatar-fox.png";
  els.avatarImg.src = "images/" + avatar;

  setActiveLang(lang);
  setActiveAvatar(avatar);

  const pts = getPoints();
  els.pointsValue.textContent = pts;

  const lvl = levelFromPoints(pts);
  els.levelName.textContent = lvl.name;
  els.levelPill.firstChild.textContent = lvl.emoji + " ";
  // (le reste du texte reste via i18n)
}

function saveProfile(){
  const lang = localStorage.getItem(KEY_LANG) || "fr";
  const avatarFile = els.avatarImg.getAttribute("src").split("/").pop();

  const data = {
    name: els.kidName.value.trim(),
    age: els.kidAge.value,
    avatar: avatarFile,
    lang
  };
  localStorage.setItem(KEY_PROFILE, JSON.stringify(data));
}

function resetProfile(){
  localStorage.removeItem(KEY_PROFILE);
  localStorage.removeItem(KEY_LANG);
  loadProfile();
}

/* =========================
   Language
========================= */
function setActiveLang(lang){
  localStorage.setItem(KEY_LANG, lang);
  els.langBtns.forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  applyI18n(lang);
}

/* =========================
   Avatar
========================= */
function setActiveAvatar(file){
  els.avatarChoices.forEach(b => b.classList.toggle("active", b.dataset.avatar === file));
}

/* =========================
   Parent modal
========================= */
function openParentModal(){
  els.modalOverlay.classList.add("open");
  els.modalOverlay.setAttribute("aria-hidden","false");

  const opts = JSON.parse(localStorage.getItem(KEY_PARENT) || "{}");
  els.optSounds.checked = opts.sounds !== false;
  els.optTime.value = String(opts.time ?? "0");
}

function closeParentModal(){
  els.modalOverlay.classList.remove("open");
  els.modalOverlay.setAttribute("aria-hidden","true");
}

function saveParentOpts(){
  const data = {
    sounds: els.optSounds.checked,
    time: Number(els.optTime.value)
  };
  localStorage.setItem(KEY_PARENT, JSON.stringify(data));
}

/* =========================
   Events
========================= */
els.saveProfileBtn.addEventListener("click", () => {
  saveProfile();
  toast("✅ OK !");
});

els.resetProfileBtn.addEventListener("click", () => {
  resetProfile();
  toast("🔄 Reset !");
});

els.langBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    setActiveLang(btn.dataset.lang);
    saveProfile();
    toast("🌍 OK !");
  });
});

els.avatarChoices.forEach(btn => {
  btn.addEventListener("click", () => {
    const file = btn.dataset.avatar;
    els.avatarImg.src = "images/" + file;
    setActiveAvatar(file);
    saveProfile();
    toast("✨ Avatar !");
  });
});

els.changeAvatarBtn.addEventListener("click", () => {
  // petit shuffle fun
  const files = els.avatarChoices.map(b => b.dataset.avatar);
  const random = files[Math.floor(Math.random()*files.length)];
  els.avatarImg.src = "images/" + random;
  setActiveAvatar(random);
  saveProfile();
  toast("🎲 Surprise !");
});

els.parentOpenBtn.addEventListener("click", () => {
  const code = (els.parentCode.value || "").trim();
  if(code === PARENT_CODE){
    els.parentResult.textContent = "✅ OK (parents)";
    els.parentResult.style.color = "rgba(31,31,43,.78)";
    openParentModal();
    els.parentCode.value = "";
  }else{
    els.parentResult.textContent = "❌ Code incorrect";
    els.parentResult.style.color = "#ff4fa1";
  }
});

els.closeModal.addEventListener("click", closeParentModal);
els.modalCancel.addEventListener("click", closeParentModal);
els.modalOverlay.addEventListener("click", (e) => {
  if(e.target === els.modalOverlay) closeParentModal();
});
window.addEventListener("keydown", (e) => {
  if(e.key === "Escape") closeParentModal();
});

els.modalSave.addEventListener("click", () => {
  saveParentOpts();
  closeParentModal();
  toast("💾 OK !");
});

/* Init */
loadProfile();
