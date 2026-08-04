import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import "@fontsource/bodoni-moda/latin-400.css";
import "@fontsource/bodoni-moda/latin-500.css";
import "@fontsource/bodoni-moda/latin-500-italic.css";
import "@fontsource/bodoni-moda/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-300.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/newsreader/latin-500.css";
import "@fontsource/newsreader/latin-600.css";
import { collections, totalVolumes } from "./data.js";
import "./styles.css";

const canvas = document.querySelector("#archive-canvas");
const loadingScreen = document.querySelector("#loading-screen");
const detailPanel = document.querySelector("#detail-panel");
const indexPanel = document.querySelector("#index-panel");
const readingListPanel = document.querySelector("#reading-list-panel");
const toast = document.querySelector("#toast");
const volumeTrack = document.querySelector("#volume-track");
const indexList = document.querySelector("#index-list");
const readingListItems = document.querySelector("#reading-list-items");
const collectionSwitcher = document.querySelector("#collection-switcher");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ui = {
  number: document.querySelector("#active-number"),
  year: document.querySelector("#active-year"),
  title: document.querySelector("#active-title"),
  original: document.querySelector("#active-original"),
  author: document.querySelector("#active-author"),
  summary: document.querySelector("#active-summary"),
  count: document.querySelector("#active-count"),
  collectionMark: document.querySelector("#collection-mark"),
  collectionSubtitle: document.querySelector("#collection-subtitle"),
  collectionFooter: document.querySelector("#collection-footer"),
  eraStart: document.querySelector("#era-start"),
  eraEnd: document.querySelector("#era-end"),
  detailKicker: document.querySelector("#detail-kicker"),
  detailTitle: document.querySelector("#detail-title"),
  detailOriginal: document.querySelector("#detail-original"),
  detailAuthor: document.querySelector("#detail-author"),
  detailDate: document.querySelector("#detail-date"),
  detailStatus: document.querySelector("#detail-status"),
  detailMotif: document.querySelector("#detail-motif"),
  detailThemes: document.querySelector("#detail-themes"),
  detailCopy: document.querySelector("#detail-copy"),
  discussionList: document.querySelector("#discussion-list"),
  detailQuestion: document.querySelector("#detail-question"),
  readingQuickAdd: document.querySelector("#reading-quick-add"),
  readingListCount: document.querySelector("#reading-list-count"),
  readingLedgerTotal: document.querySelector("#reading-ledger-total"),
  readingListEmpty: document.querySelector("#reading-list-empty"),
  readingListForm: document.querySelector("#reading-list-form"),
  preserveButton: document.querySelector("#preserve-button"),
  preservedTotal: document.querySelector("#preserved-total"),
  indexKicker: document.querySelector("#index-kicker"),
  indexTitle: document.querySelector("#index-title"),
  indexDescription: document.querySelector("#index-description"),
};

function readPreserved() {
  try {
    const saved =
      JSON.parse(localStorage.getItem("unfinished-archive-preserved") || "null") ??
      JSON.parse(localStorage.getItem("kafka-preserved") || "[]");
    return new Set(
      saved
        .map((value) =>
          typeof value === "number" ? collections[0].volumes[value]?.id : value,
        )
        .filter(Boolean),
    );
  } catch {
    return new Set();
  }
}

function readReadingList() {
  try {
    const saved = JSON.parse(localStorage.getItem("unfinished-archive-reading-list") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (entry) =>
        entry &&
        typeof entry.id === "string" &&
        typeof entry.title === "string" &&
        entry.title.trim(),
    );
  } catch {
    return [];
  }
}

const state = {
  collection: 0,
  active: 0,
  lastActive: collections.map(() => 0),
  detailOpen: false,
  indexOpen: false,
  readingOpen: false,
  hovered: -1,
  pointer: new THREE.Vector2(2, 2),
  pointerSmooth: new THREE.Vector2(),
  dragStart: null,
  lastWheel: 0,
  preserved: readPreserved(),
  readingList: readReadingList(),
  glowTarget: new THREE.Color(collections[0].glow),
};

const currentCollection = () => collections[state.collection];
const currentVolumes = () => currentCollection().volumes;
const currentVolume = () => currentVolumes()[state.active];

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b0b0a, 0.095);

const camera = new THREE.PerspectiveCamera(
  33,
  window.innerWidth / window.innerHeight,
  0.1,
  40,
);
camera.position.set(0.4, 0.05, 6.2);

const archive = new THREE.Group();
archive.position.set(window.innerWidth > 900 ? 1.75 : 0, -0.25, 0);
scene.add(archive);

const hemi = new THREE.HemisphereLight(0xe4d9c3, 0x121311, 1.6);
scene.add(hemi);

const keyLight = new THREE.SpotLight(0xffe4bb, 55, 16, Math.PI / 5, 0.55, 1.5);
keyLight.position.set(2.5, 4.6, 4.2);
keyLight.target.position.set(0, 0, 0);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight, keyLight.target);

const accentLight = new THREE.PointLight(collections[0].glow, 18, 8, 2);
accentLight.position.set(-3, -0.4, 2);
scene.add(accentLight);

const rimLight = new THREE.DirectionalLight(0x70867b, 2.2);
rimLight.position.set(-2, 1.5, -2);
scene.add(rimLight);

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = `${line}${word} `;
    if (ctx.measureText(test).width > maxWidth && line && lines.length < maxLines - 1) {
      lines.push(line.trim());
      line = `${word} `;
    } else {
      line = test;
    }
  });
  lines.push(line.trim());
  const top = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((item, index) => ctx.fillText(item, x, top + index * lineHeight));
}

function createClothTexture(volume, collection) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = window.innerWidth < 700 ? 512 : 768;
  textureCanvas.height = window.innerWidth < 700 ? 768 : 1024;
  const ctx = textureCanvas.getContext("2d");
  const scale = textureCanvas.width / 768;

  ctx.fillStyle = volume.color;
  ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);

  ctx.globalAlpha = 0.16;
  for (let y = 0; y < textureCanvas.height; y += 3) {
    ctx.strokeStyle = y % 9 === 0 ? "#f4ead5" : "#090908";
    ctx.beginPath();
    ctx.moveTo(0, y + Math.random());
    ctx.lineTo(textureCanvas.width, y + Math.random() * 1.5);
    ctx.stroke();
  }
  for (let x = 0; x < textureCanvas.width; x += 4) {
    ctx.strokeStyle = x % 12 === 0 ? "#f4ead5" : "#050504";
    ctx.beginPath();
    ctx.moveTo(x + Math.random(), 0);
    ctx.lineTo(x + Math.random() * 1.5, textureCanvas.height);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  ctx.strokeStyle = volume.foil;
  ctx.lineWidth = 3 * scale;
  ctx.strokeRect(46 * scale, 46 * scale, textureCanvas.width - 92 * scale, textureCanvas.height - 92 * scale);
  ctx.strokeRect(60 * scale, 60 * scale, textureCanvas.width - 120 * scale, textureCanvas.height - 120 * scale);

  ctx.fillStyle = volume.foil;
  ctx.textAlign = "center";
  ctx.font = `500 ${22 * scale}px "Times New Roman"`;
  ctx.fillText(`${collection.shortTitle} · ${volume.number}`, 384 * scale, 135 * scale);

  ctx.font = `italic ${48 * scale}px "Times New Roman"`;
  wrapText(ctx, volume.title.toUpperCase(), 384 * scale, 410 * scale, 570 * scale, 60 * scale, 4);

  ctx.font = `400 ${21 * scale}px "Times New Roman"`;
  ctx.fillText(volume.author.toUpperCase(), 384 * scale, 830 * scale);
  ctx.font = `400 ${17 * scale}px "Courier New"`;
  ctx.fillText(volume.date, 384 * scale, 880 * scale);

  ctx.beginPath();
  ctx.arc(384 * scale, 670 * scale, 40 * scale, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = `italic ${44 * scale}px "Times New Roman"`;
  ctx.fillText(collection.mark, 384 * scale, 686 * scale);

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  return texture;
}

function createPageTexture() {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 128;
  textureCanvas.height = 512;
  const ctx = textureCanvas.getContext("2d");
  ctx.fillStyle = "#c9c0aa";
  ctx.fillRect(0, 0, 128, 512);
  for (let y = 2; y < 512; y += 5) {
    ctx.fillStyle = y % 15 === 2 ? "rgba(70,56,38,.22)" : "rgba(255,255,245,.18)";
    ctx.fillRect(0, y, 128, 1);
  }
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const pageTexture = createPageTexture();

function createBook(volume, index, collection, shelfGroup) {
  const book = new THREE.Group();
  book.userData.index = index;
  book.userData.id = volume.id;

  const width = 0.78;
  const height = 1.18 + (index % 3) * 0.06;
  const depth = 0.19 + (index % 2) * 0.025;
  const clothTexture = createClothTexture(volume, collection);
  const clothMaterial = new THREE.MeshStandardMaterial({
    map: clothTexture,
    color: 0xffffff,
    roughness: 0.82,
    metalness: 0.02,
  });
  const pageMaterial = new THREE.MeshStandardMaterial({
    map: pageTexture,
    color: 0xe2d8be,
    roughness: 0.95,
  });
  const darkMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(volume.color).multiplyScalar(0.5),
    roughness: 0.9,
  });

  const pageBlock = new THREE.Mesh(
    new RoundedBoxGeometry(width - 0.055, height - 0.07, depth, 3, 0.018),
    [pageMaterial, darkMaterial, pageMaterial, pageMaterial, pageMaterial, darkMaterial],
  );
  pageBlock.castShadow = true;
  pageBlock.receiveShadow = true;
  book.add(pageBlock);

  const backCover = new THREE.Mesh(
    new RoundedBoxGeometry(width, height, 0.025, 2, 0.015),
    clothMaterial,
  );
  backCover.position.z = -depth / 2 - 0.014;
  backCover.castShadow = true;
  book.add(backCover);

  const frontPivot = new THREE.Group();
  frontPivot.position.set(-width / 2, 0, depth / 2 + 0.014);
  const frontCover = new THREE.Mesh(
    new RoundedBoxGeometry(width, height, 0.027, 2, 0.015),
    clothMaterial,
  );
  frontCover.position.x = width / 2;
  frontCover.castShadow = true;
  frontPivot.add(frontCover);
  book.add(frontPivot);

  const spine = new THREE.Mesh(
    new RoundedBoxGeometry(0.085, height + 0.01, depth + 0.055, 3, 0.025),
    clothMaterial,
  );
  spine.position.x = -width / 2 + 0.015;
  spine.castShadow = true;
  book.add(spine);

  const topBand = new THREE.Mesh(
    new THREE.CylinderGeometry(depth * 0.48, depth * 0.48, width - 0.12, 12),
    new THREE.MeshStandardMaterial({
      color: volume.foil,
      roughness: 0.7,
      metalness: 0.14,
    }),
  );
  topBand.rotation.z = Math.PI / 2;
  topBand.position.y = height / 2 - 0.045;
  book.add(topBand);

  book.userData.frontPivot = frontPivot;
  book.userData.clothMaterial = clothMaterial;
  book.userData.targetPosition = new THREE.Vector3();
  book.userData.targetScale = 1;
  book.userData.targetRotation = 0;
  shelfGroup.add(book);
  return book;
}

function createPlaque(collection) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 1024;
  textureCanvas.height = 160;
  const ctx = textureCanvas.getContext("2d");
  ctx.fillStyle = "#171411";
  ctx.fillRect(0, 0, 1024, 160);
  ctx.strokeStyle = collection.accent;
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 1008, 144);
  ctx.fillStyle = "#d8ccb2";
  ctx.textAlign = "center";
  ctx.font = '500 42px "Times New Roman"';
  ctx.fillText(`${collection.number} · ${collection.title.toUpperCase()}`, 512, 92);
  ctx.font = '400 18px "Courier New"';
  ctx.fillStyle = "#998e79";
  ctx.fillText(`${collection.volumes.length} VOLUMES`, 512, 126);
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.34),
    new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.62,
      metalness: 0.08,
    }),
  );
  plaque.position.set(0, -0.78, 0.76);
  return plaque;
}

function createShelfSet(collection, collectionIndex) {
  const group = new THREE.Group();
  group.userData.collectionIndex = collectionIndex;
  archive.add(group);

  const wood = new THREE.MeshStandardMaterial({
    color: collectionIndex === 0 ? 0x211914 : 0x151f1e,
    roughness: 0.72,
    metalness: 0.03,
  });
  const slab = new THREE.Mesh(new RoundedBoxGeometry(9.2, 0.12, 1.35, 4, 0.035), wood);
  slab.position.set(0, -0.77, -0.05);
  slab.receiveShadow = true;
  group.add(slab);

  const lip = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.16, 0.09), wood);
  lip.position.set(0, -0.72, 0.68);
  lip.receiveShadow = true;
  group.add(lip);

  const brass = new THREE.MeshStandardMaterial({
    color: new THREE.Color(collection.accent).multiplyScalar(1.35),
    roughness: 0.46,
    metalness: 0.55,
  });
  [-4.25, 4.25].forEach((x) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 16), brass);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(x, -0.72, 0.74);
    group.add(pin);
  });
  group.add(createPlaque(collection));

  const books = collection.volumes.map((volume, index) =>
    createBook(volume, index, collection, group),
  );
  return { group, books };
}

const shelfSets = collections.map(createShelfSet);
const currentShelf = () => shelfSets[state.collection];
const currentBooks = () => currentShelf().books;

function createDust() {
  const count = window.innerWidth < 700 ? 260 : 620;
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (Math.random() - 0.5) * 13;
    positions[index * 3 + 1] = (Math.random() - 0.5) * 7;
    positions[index * 3 + 2] = (Math.random() - 0.5) * 7;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0xd8c9ac,
    size: 0.012,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const dust = new THREE.Points(geometry, material);
  scene.add(dust);
  return dust;
}

const dust = createDust();
const raycaster = new THREE.Raycaster();
const clock = new THREE.Clock();
let tabs = [];
let collectionTabs = [];
let uiTimer;

function setupCollectionSwitcher() {
  collections.forEach((collection, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "collection-tab";
    button.role = "tab";
    button.innerHTML = `
      <span>${collection.number}</span>
      <strong>${collection.shortTitle}</strong>
      <small>${collection.volumes.length} VOLUMES</small>
    `;
    button.setAttribute("aria-label", `Open ${collection.title}`);
    button.addEventListener("click", () => setCollection(index));
    collectionSwitcher.appendChild(button);
    collectionTabs.push(button);
  });
}

function rebuildShelfUI() {
  const collection = currentCollection();
  volumeTrack.replaceChildren();
  indexList.replaceChildren();
  tabs = [];
  volumeTrack.style.setProperty("--volume-count", collection.volumes.length);

  collection.volumes.forEach((volume, index) => {
    const tab = document.createElement("button");
    tab.className = "volume-tab";
    tab.type = "button";
    tab.role = "tab";
    tab.textContent = volume.number;
    tab.setAttribute("aria-label", `${volume.number} ${volume.title} by ${volume.author}`);
    tab.addEventListener("click", () => setActive(index));
    volumeTrack.appendChild(tab);
    tabs.push(tab);

    const item = document.createElement("li");
    const button = document.createElement("button");
    button.className = "index-item";
    button.type = "button";
    button.innerHTML = `
      <span>${volume.number}</span>
      <span>
        <strong>${volume.title}</strong>
        <small>${volume.author} · ${volume.original}</small>
      </span>
      <span>${volume.written}</span>
    `;
    button.addEventListener("click", () => {
      closeIndex();
      setActive(index, true);
    });
    item.appendChild(button);
    indexList.appendChild(item);
  });
}

function updateCollectionUI() {
  const collection = currentCollection();
  document.documentElement.style.setProperty("--accent", collection.accent);
  document.documentElement.style.setProperty("--glow", collection.glow);
  state.glowTarget.set(collection.glow);
  ui.collectionMark.textContent = collection.mark;
  ui.collectionSubtitle.textContent = collection.subtitle.toUpperCase();
  ui.collectionFooter.textContent = collection.footer;
  ui.indexKicker.textContent = `SHELF ${collection.number} · COMPLETE REGISTER`;
  ui.indexTitle.textContent = collection.title;
  ui.indexDescription.textContent = collection.description;
  ui.eraStart.textContent = state.collection === 0 ? "19" : "20";
  ui.eraEnd.textContent = state.collection === 0 ? "24" : "23";
  collectionTabs.forEach((tab, index) => {
    tab.setAttribute("aria-selected", index === state.collection ? "true" : "false");
    tab.tabIndex = index === state.collection ? 0 : -1;
  });
}

function updateUI(immediate = false) {
  const collection = currentCollection();
  const volume = currentVolume();
  const nodes = [ui.number, ui.year, ui.title, ui.original, ui.author, ui.summary];
  window.clearTimeout(uiTimer);

  if (!immediate && !reducedMotion) {
    nodes.forEach((node) => {
      node.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-8px)", offset: 0.45 },
          { opacity: 0, transform: "translateY(10px)", offset: 0.55 },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 520, easing: "cubic-bezier(.76,0,.24,1)" },
      );
    });
  }

  uiTimer = window.setTimeout(
    () => {
      ui.number.textContent = `${collection.shortTitle} ${volume.number}`;
      ui.year.textContent = volume.date;
      ui.title.textContent = volume.title;
      ui.original.textContent = volume.original;
      ui.author.textContent = volume.author.toUpperCase();
      ui.summary.textContent = volume.summary;
      ui.count.textContent = `${volume.number} — ${String(collection.volumes.length).padStart(2, "0")}`;
    },
    immediate || reducedMotion ? 0 : 250,
  );

  tabs.forEach((tab, index) => {
    tab.setAttribute("aria-selected", index === state.active ? "true" : "false");
    tab.tabIndex = index === state.active ? 0 : -1;
  });
  updatePreservedCount();
}

function setCollection(index) {
  const next = (index + collections.length) % collections.length;
  if (next === state.collection) return;
  if (state.detailOpen) closeDetail(false);
  if (state.indexOpen) closeIndex(false);
  if (state.readingOpen) closeReadingList(false);
  state.lastActive[state.collection] = state.active;
  state.collection = next;
  state.active = state.lastActive[next];
  state.hovered = -1;
  rebuildShelfUI();
  updateCollectionUI();
  updateUI();
  canvas.classList.remove("is-hovering");
}

function setActive(index, openAfter = false) {
  if (state.detailOpen) closeDetail(false);
  const volumes = currentVolumes();
  state.active = (index + volumes.length) % volumes.length;
  state.lastActive[state.collection] = state.active;
  updateUI();
  if (openAfter) window.setTimeout(openDetail, reducedMotion ? 0 : 420);
}

function fillDetail(volume) {
  const collection = currentCollection();
  ui.detailKicker.textContent =
    `${collection.shortTitle} ${volume.number} · ${volume.genre.toUpperCase()}`;
  ui.detailTitle.textContent = volume.title;
  ui.detailOriginal.textContent = volume.original;
  ui.detailAuthor.textContent = `by ${volume.author}`;
  ui.detailDate.textContent = volume.date;
  ui.detailStatus.textContent = volume.status;
  ui.detailMotif.textContent = volume.motif;
  ui.detailThemes.innerHTML = volume.themes.map((theme) => `<span>${theme}</span>`).join("");
  ui.detailCopy.innerHTML = [
    ...volume.body.map(
      (paragraph, index) => `<p${index === 0 ? ' class="dropcap"' : ""}>${paragraph}</p>`,
    ),
    `<p class="curatorial-note"><span>CURATORIAL NOTE</span>${volume.note}</p>`,
  ].join("");
  ui.discussionList.innerHTML = volume.discussion
    .map(
      (item, index) => `
        <article>
          <span>${String(index + 1).padStart(2, "0")} / ${item.label}</span>
          <p>${item.text}</p>
        </article>
      `,
    )
    .join("");
  ui.detailQuestion.textContent = volume.question;
  updateReadingQuickAdd(volume);
}

function openDetail() {
  if (state.indexOpen) closeIndex(false);
  if (state.readingOpen) closeReadingList(false);
  state.detailOpen = true;
  const volume = currentVolume();
  fillDetail(volume);
  detailPanel.classList.add("is-open");
  detailPanel.setAttribute("aria-hidden", "false");
  detailPanel.querySelector(".detail-panel__scroll").scrollTop = 0;
  const isPreserved = state.preserved.has(volume.id);
  ui.preserveButton.classList.toggle("is-preserved", isPreserved);
  ui.preserveButton.querySelector(".preserve-button__label").textContent = isPreserved
    ? "THIS VOLUME HAS BEEN PRESERVED"
    : "REFUSE THE FIRE. PRESERVE THIS VOLUME.";
  document.querySelector("#close-detail").focus({ preventScroll: true });
}

function closeDetail(returnFocus = true) {
  state.detailOpen = false;
  detailPanel.classList.remove("is-open");
  detailPanel.setAttribute("aria-hidden", "true");
  if (returnFocus) document.querySelector("#inspect-button").focus({ preventScroll: true });
}

function openIndex() {
  if (state.detailOpen) closeDetail(false);
  if (state.readingOpen) closeReadingList(false);
  state.indexOpen = true;
  indexPanel.classList.add("is-open");
  indexPanel.setAttribute("aria-hidden", "false");
  document.querySelector("#close-index").focus({ preventScroll: true });
}

function closeIndex(returnFocus = true) {
  state.indexOpen = false;
  indexPanel.classList.remove("is-open");
  indexPanel.setAttribute("aria-hidden", "true");
  if (returnFocus) document.querySelector("#index-trigger").focus({ preventScroll: true });
}

function makeReadingId() {
  return globalThis.crypto?.randomUUID?.() ?? `reading-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function persistReadingList() {
  localStorage.setItem(
    "unfinished-archive-reading-list",
    JSON.stringify(state.readingList),
  );
}

function showToast(kicker, message) {
  document.querySelector("#toast-kicker").textContent = kicker;
  document.querySelector("#toast-message").textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function updateReadingQuickAdd(volume = currentVolume()) {
  const filed = state.readingList.some((entry) => entry.catalogId === volume.id);
  ui.readingQuickAdd.classList.toggle("is-filed", filed);
  ui.readingQuickAdd.disabled = filed;
  ui.readingQuickAdd.querySelector("span").textContent = filed
    ? "ON MY READING LIST"
    : "MARK AS READ · ADD TO MY LIST";
  ui.readingQuickAdd.querySelector("i").textContent = filed ? "✓" : "+";
}

function renderReadingList() {
  readingListItems.replaceChildren();
  const total = state.readingList.length;
  const paddedTotal = String(total).padStart(2, "0");
  ui.readingListCount.textContent = paddedTotal;
  ui.readingLedgerTotal.textContent = `${paddedTotal} ${total === 1 ? "ENTRY" : "ENTRIES"}`;
  ui.readingListEmpty.hidden = total > 0;

  state.readingList.forEach((entry, index) => {
    const item = document.createElement("li");
    item.className = "reading-card";

    const number = document.createElement("span");
    number.className = "reading-card__number";
    number.textContent = String(index + 1).padStart(2, "0");

    const copy = document.createElement("div");
    copy.className = "reading-card__copy";
    const title = document.createElement("h4");
    title.textContent = entry.title;
    copy.appendChild(title);

    const details = [entry.author, entry.year].filter(Boolean);
    if (details.length) {
      const byline = document.createElement("p");
      byline.className = "reading-card__byline";
      byline.textContent = details.join(" · ");
      copy.appendChild(byline);
    }

    if (entry.note) {
      const note = document.createElement("p");
      note.className = "reading-card__note";
      note.textContent = entry.note;
      copy.appendChild(note);
    }

    const filed = document.createElement("span");
    filed.className = "reading-card__filed";
    const addedAt = new Date(entry.addedAt);
    filed.textContent = Number.isNaN(addedAt.valueOf())
      ? "FILED"
      : `FILED ${new Intl.DateTimeFormat("en", { month: "short", day: "2-digit", year: "numeric" }).format(addedAt).toUpperCase()}`;
    copy.appendChild(filed);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "reading-card__remove";
    remove.textContent = "REMOVE";
    remove.setAttribute("aria-label", `Remove ${entry.title} from my reading list`);
    remove.addEventListener("click", () => removeReadingEntry(entry.id));

    item.append(number, copy, remove);
    readingListItems.appendChild(item);
  });

  updateReadingQuickAdd();
}

function addReadingEntry(entry) {
  state.readingList.unshift({
    id: makeReadingId(),
    addedAt: new Date().toISOString(),
    ...entry,
  });
  persistReadingList();
  renderReadingList();
}

function addCurrentVolumeToReadingList() {
  const volume = currentVolume();
  if (state.readingList.some((entry) => entry.catalogId === volume.id)) {
    showToast("ALREADY FILED", `${volume.title} is already on your reading list.`);
    return;
  }
  addReadingEntry({
    catalogId: volume.id,
    title: volume.title,
    author: volume.author,
    year: String(new Date().getFullYear()),
    note: "",
  });
  showToast("READING CARD FILED", `${volume.title} was added to your personal ledger.`);
}

function removeReadingEntry(id) {
  const entry = state.readingList.find((item) => item.id === id);
  if (!entry) return;
  state.readingList = state.readingList.filter((item) => item.id !== id);
  persistReadingList();
  renderReadingList();
  showToast("CARD REMOVED", `${entry.title} was removed from your reading list.`);
}

function handleReadingSubmit(event) {
  event.preventDefault();
  const data = new FormData(ui.readingListForm);
  const title = String(data.get("title") || "").trim();
  if (!title) return;
  addReadingEntry({
    title,
    author: String(data.get("author") || "").trim(),
    year: String(data.get("year") || "").trim(),
    note: String(data.get("note") || "").trim(),
  });
  ui.readingListForm.reset();
  document.querySelector("#reading-title").focus({ preventScroll: true });
  showToast("READING CARD FILED", `${title} was added to your personal ledger.`);
}

function openReadingList() {
  if (state.detailOpen) closeDetail(false);
  if (state.indexOpen) closeIndex(false);
  state.readingOpen = true;
  renderReadingList();
  readingListPanel.classList.add("is-open");
  readingListPanel.setAttribute("aria-hidden", "false");
  document.querySelector("#close-reading-list").focus({ preventScroll: true });
}

function closeReadingList(returnFocus = true) {
  state.readingOpen = false;
  readingListPanel.classList.remove("is-open");
  readingListPanel.setAttribute("aria-hidden", "true");
  if (returnFocus) document.querySelector("#reading-list-trigger").focus({ preventScroll: true });
}

function preserveVolume() {
  const volume = currentVolume();
  state.preserved.add(volume.id);
  localStorage.setItem(
    "unfinished-archive-preserved",
    JSON.stringify([...state.preserved]),
  );
  ui.preserveButton.classList.add("is-preserved");
  ui.preserveButton.querySelector(".preserve-button__label").textContent =
    "THIS VOLUME HAS BEEN PRESERVED";
  updatePreservedCount();
  showToast("ORDER REFUSED", "This volume will continue to exist.");
  accentLight.intensity = 55;
}

function updatePreservedCount() {
  const collection = currentCollection();
  const preservedHere = collection.volumes.filter((volume) =>
    state.preserved.has(volume.id),
  ).length;
  ui.preservedTotal.textContent =
    `${String(preservedHere).padStart(2, "0")} / ${String(collection.volumes.length).padStart(2, "0")}`;
}

function updateBookTargets() {
  const mobile = window.innerWidth <= 900;
  archive.position.x = damp(
    archive.position.x,
    mobile ? 0 : state.detailOpen ? -1.25 : 1.65,
    4.5,
    1 / 60,
  );
  archive.position.y = damp(archive.position.y, mobile ? -1.1 : -0.18, 4.5, 1 / 60);

  shelfSets.forEach((shelf, collectionIndex) => {
    const shelfDelta = collectionIndex - state.collection;
    shelf.group.userData.targetY = shelfDelta * -3.1;
    shelf.group.userData.targetZ = Math.abs(shelfDelta) * -2.2;
    shelf.group.userData.targetRotation = shelfDelta * 0.09;

    const volumes = collections[collectionIndex].volumes;
    const activeIndex =
      collectionIndex === state.collection ? state.active : state.lastActive[collectionIndex];
    shelf.books.forEach((book, bookIndex) => {
      let bookDelta = bookIndex - activeIndex;
      if (bookDelta > volumes.length / 2) bookDelta -= volumes.length;
      if (bookDelta < -volumes.length / 2) bookDelta += volumes.length;

      if (state.detailOpen && collectionIndex === state.collection) {
        if (bookIndex === state.active) {
          book.userData.targetPosition.set(mobile ? 0 : -0.1, mobile ? 0.05 : 0.14, 1.15);
          book.userData.targetScale = mobile ? 1.22 : 1.62;
          book.userData.targetRotation = mobile ? 0.12 : 0.28;
        } else {
          book.userData.targetPosition.set(bookDelta * 1.3, -0.15, -2.6 - Math.abs(bookDelta));
          book.userData.targetScale = 0.65;
          book.userData.targetRotation = bookDelta * -0.2;
        }
      } else {
        book.userData.targetPosition.set(
          bookDelta * 0.92,
          -Math.abs(bookDelta) * 0.025,
          -Math.abs(bookDelta) * 0.19,
        );
        book.userData.targetScale =
          bookIndex === activeIndex ? 1.12 : Math.max(0.68, 0.92 - Math.abs(bookDelta) * 0.035);
        book.userData.targetRotation = bookDelta * -0.12;
      }
    });
  });
}

function damp(current, target, lambda, delta) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * delta));
}

function animate() {
  const delta = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;
  updateBookTargets();

  state.pointerSmooth.lerp(state.pointer, reducedMotion ? 0.02 : 0.055);
  const cameraTargetX =
    (window.innerWidth > 900 ? 0.25 : 0) + state.pointerSmooth.x * (state.detailOpen ? 0.04 : 0.13);
  const cameraTargetY = state.pointerSmooth.y * 0.08;
  camera.position.x = damp(camera.position.x, cameraTargetX, 2.8, delta);
  camera.position.y = damp(camera.position.y, cameraTargetY, 2.8, delta);
  camera.position.z = damp(camera.position.z, state.detailOpen ? 5.3 : 6.2, 3.4, delta);
  camera.lookAt(0, -0.1, 0);

  shelfSets.forEach((shelf, collectionIndex) => {
    shelf.group.position.y = damp(shelf.group.position.y, shelf.group.userData.targetY, 4.2, delta);
    shelf.group.position.z = damp(shelf.group.position.z, shelf.group.userData.targetZ, 4.2, delta);
    shelf.group.rotation.x = damp(
      shelf.group.rotation.x,
      shelf.group.userData.targetRotation,
      4.2,
      delta,
    );

    shelf.books.forEach((book, bookIndex) => {
      const target = book.userData.targetPosition;
      book.position.x = damp(book.position.x, target.x, 6.3, delta);
      const floating =
        state.detailOpen &&
        collectionIndex === state.collection &&
        bookIndex === state.active
          ? Math.sin(elapsed * 1.1) * 0.025
          : 0;
      book.position.y = damp(book.position.y, target.y + floating, 6.3, delta);
      if (
        collectionIndex === state.collection &&
        state.hovered === bookIndex &&
        !state.detailOpen
      ) {
        book.position.y += 0.055;
      }
      book.position.z = damp(book.position.z, target.z, 6.3, delta);
      const scale = damp(book.scale.x, book.userData.targetScale, 6.3, delta);
      book.scale.setScalar(scale);
      book.rotation.y = damp(book.rotation.y, book.userData.targetRotation, 6.3, delta);
      const isOpenBook =
        state.detailOpen &&
        collectionIndex === state.collection &&
        bookIndex === state.active;
      book.rotation.x = damp(
        book.rotation.x,
        isOpenBook ? state.pointerSmooth.y * -0.055 : 0,
        4,
        delta,
      );
      book.rotation.z = damp(
        book.rotation.z,
        isOpenBook ? state.pointerSmooth.x * -0.035 : 0,
        4,
        delta,
      );
      book.userData.frontPivot.rotation.y = damp(
        book.userData.frontPivot.rotation.y,
        isOpenBook ? -1.24 : 0,
        4.2,
        delta,
      );
      book.userData.clothMaterial.emissiveIntensity =
        collectionIndex === state.collection && state.hovered === bookIndex ? 0.08 : 0;
    });
  });

  dust.rotation.y = elapsed * 0.004;
  dust.position.y = Math.sin(elapsed * 0.12) * 0.08;
  accentLight.color.lerp(state.glowTarget, 0.04);
  accentLight.intensity = damp(accentLight.intensity, 18, 2.8, delta);
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

function updatePointer(event) {
  const rect = canvas.getBoundingClientRect();
  state.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  state.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

function hitTest(event) {
  updatePointer(event);
  raycaster.setFromCamera(state.pointer, camera);
  const shelf = currentShelf();
  const hits = raycaster.intersectObjects(shelf.books, true);
  if (!hits.length) return -1;
  let object = hits[0].object;
  while (object.parent && object.parent !== shelf.group) object = object.parent;
  return object.userData.index ?? -1;
}

canvas.addEventListener("pointermove", (event) => {
  updatePointer(event);
  state.hovered = hitTest(event);
  canvas.classList.toggle("is-hovering", state.hovered >= 0);
});

canvas.addEventListener("pointerdown", (event) => {
  if (state.indexOpen || state.readingOpen) return;
  state.dragStart = { x: event.clientX, y: event.clientY };
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointerup", (event) => {
  if (state.indexOpen || state.readingOpen) return;
  if (!state.dragStart) return;
  const dx = event.clientX - state.dragStart.x;
  const dy = event.clientY - state.dragStart.y;
  const travel = Math.hypot(dx, dy);
  const index = hitTest(event);
  if (travel < 8 && index >= 0) {
    if (index === state.active) openDetail();
    else setActive(index);
  } else if (!state.detailOpen && Math.abs(dx) > 35) {
    setActive(state.active + (dx < 0 ? 1 : -1));
  }
  state.dragStart = null;
});

canvas.addEventListener(
  "wheel",
  (event) => {
    if (state.detailOpen || state.indexOpen || state.readingOpen) return;
    event.preventDefault();
    const now = performance.now();
    if (now - state.lastWheel < 430 || Math.abs(event.deltaY) < 4) return;
    state.lastWheel = now;
    setActive(state.active + (event.deltaY > 0 ? 1 : -1));
  },
  { passive: false },
);

canvas.addEventListener("pointerleave", () => {
  state.pointer.set(0, 0);
  state.hovered = -1;
  canvas.classList.remove("is-hovering");
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (state.detailOpen) closeDetail();
    else if (state.indexOpen) closeIndex();
    else if (state.readingOpen) closeReadingList();
  }
  if (state.detailOpen || state.indexOpen || state.readingOpen) return;
  if (event.key === "ArrowRight") setActive(state.active + 1);
  if (event.key === "ArrowLeft") setActive(state.active - 1);
  if (event.key === "ArrowDown" || event.key === "]") setCollection(state.collection + 1);
  if (event.key === "ArrowUp" || event.key === "[") setCollection(state.collection - 1);
  if (event.key === "Enter" && document.activeElement === document.body) openDetail();
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
});

document.querySelector("#prev-button").addEventListener("click", () => setActive(state.active - 1));
document.querySelector("#next-button").addEventListener("click", () => setActive(state.active + 1));
document.querySelector("#inspect-button").addEventListener("click", openDetail);
document.querySelector("#close-detail").addEventListener("click", () => closeDetail());
document.querySelector("#index-trigger").addEventListener("click", openIndex);
document.querySelector("#close-index").addEventListener("click", () => closeIndex());
document.querySelector("#reading-list-trigger").addEventListener("click", openReadingList);
document.querySelector("#close-reading-list").addEventListener("click", () => closeReadingList());
document.querySelector("#reading-quick-add").addEventListener("click", addCurrentVolumeToReadingList);
document.querySelector("#reading-list-form").addEventListener("submit", handleReadingSubmit);
document.querySelector("#preserve-button").addEventListener("click", preserveVolume);
document.querySelector("#home-button").addEventListener("click", () => setActive(0));

setupCollectionSwitcher();
rebuildShelfUI();
updateCollectionUI();
updateUI(true);
renderReadingList();

window.__unfinishedArchive = {
  collections: collections.map((collection) => ({
    id: collection.id,
    volumes: collection.volumes.length,
  })),
  totalVolumes,
  setCollection,
  setActive,
  openDetail,
  openReadingList,
  getState: () => ({
    collection: state.collection,
    active: state.active,
    detailOpen: state.detailOpen,
    indexOpen: state.indexOpen,
    readingOpen: state.readingOpen,
    readingList: state.readingList.map((entry) => ({ ...entry })),
  }),
};

window.addEventListener("load", () => {
  window.setTimeout(
    () => loadingScreen.classList.add("is-done"),
    reducedMotion ? 100 : 1250,
  );
});
