"use strict";

/**
 * EduPlay - Games Page (Prototype)
 * - Points persisted in localStorage
 * - Per-card difficulty selection
 * - Modal "How to play"
 */

const STORAGE_KEY_POINTS = "eduplay_points";

// ---- DOM helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// ---- Required elements (safe access)
const pointsValueEl = $("#pointsValue");
const collabBtn = $("#collabBtn");

const modal = $("#modal");
const modalBody = $("#modalBody");
const closeModalBtn = $("#closeModal");
const okModalBtn = $("#okModal");

const HOW_TO_PLAY = {
  tri: `
    🎯 <strong>Objectif :</strong> mets chaque déchet dans la bonne poubelle.<br>
    ✅ <strong>Exemple :</strong> papier → poubelle papier, bouteille → plastique.<br>
    ⭐ <strong>Astuce :</strong> regarde l’icône de la poubelle avant de déposer !
  `,
  memoire: `
    🎯 <strong>Objectif :</strong> retourne les cartes et trouve les paires.<br>
    ✅ <strong>But :</strong> terminer toutes les paires pour gagner.<br>
    ⭐ <strong>Astuce :</strong> mémorise les positions !
  `,
  "vrai-faux": `
    🎯 <strong>Objectif :</strong> réponds Vrai ou Faux à des questions écolo.<br>
    ✅ Bonne réponse = points.<br>
    ⭐ <strong>Astuce :</strong> pense aux gestes du quotidien !
  `,
  "clique-rapide": `
    🎯 <strong>Objectif :</strong> clique sur les bonnes actions (recycler, éteindre…).<br>
    ❌ Évite les mauvaises actions (gaspiller, jeter…).<br>
    ⭐ <strong>Astuce :</strong> va vite mais reste précis !
  `,
  "puzzle-nature": `
    🎯 <strong>Objectif :</strong> reconstitue l’image en plaçant les pièces.<br>
    ✅ Plus tu es rapide, plus tu gagnes.<br>
    ⭐ <strong>Astuce :</strong> commence par les coins !
  `,
  "economie-eau": `
    🎯 <strong>Objectif :</strong> ferme les robinets ouverts avant de gaspiller.<br>
    ✅ Chaque robinet fermé = points.<br>
    ⭐ <strong>Astuce :</strong> surveille tout l’écran !
  `,
};

// --------------------
// Points
// --------------------
function getPoints() {
  const raw = localStorage.getItem(STORAGE_KEY_POINTS);
  const val = Number(raw);
  return Number.isFinite(val) ? val : 0;
}

function setPoints(value) {
  localStorage.setItem(STORAGE_KEY_POINTS, String(value));
  if (pointsValueEl) pointsValueEl.textContent = String(value);
}

// Init points
setPoints(getPoints());

// --------------------
// Modal
// --------------------
function openModal(key) {
  if (!modal || !modalBody) return;
  modalBody.innerHTML = HOW_TO_PLAY[key] || "Bientôt disponible 🌟";
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

// Bind modal events (only if elements exist)
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (okModalBtn) okModalBtn.addEventListener("click", closeModal);

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// --------------------
// Cards logic (per card)
// --------------------
$$(".card").forEach((card) => {
  const levels = $$(".level", card);
  const playBtn = $('[data-play]', card);

  let selectedPts = 0;

  levels.forEach((lvlBtn) => {
    lvlBtn.addEventListener("click", () => {
      levels.forEach((x) => x.classList.remove("selected"));
      lvlBtn.classList.add("selected");
      selectedPts = Number(lvlBtn.dataset.pts || 0);
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (!selectedPts) {
        alert("Choisis d’abord une difficulté 😊");
        return;
      }

      setPoints(getPoints() + selectedPts);

      // Reset selection for this card
      selectedPts = 0;
      levels.forEach((x) => x.classList.remove("selected"));

      alert("Bravo ! Points ajoutés ⭐");
      // window.location.href = `./${card.dataset.game}/${card.dataset.game}.html`;
    });
  }
});

// --------------------
// How-to-play buttons
// --------------------
$$("[data-how]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.how));
});

// --------------------
// Collaborative button
// --------------------
if (collabBtn) {
  collabBtn.addEventListener("click", () => {
    alert("Mode Collaboratif : bientôt disponible 👥✨");
  });
}
