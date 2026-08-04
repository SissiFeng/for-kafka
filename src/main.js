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
import { volumes } from "./data.js";
import "./styles.css";

const canvas = document.querySelector("#archive-canvas");
const loadingScreen = document.querySelector("#loading-screen");
const detailPanel = document.querySelector("#detail-panel");
const indexPanel = document.querySelector("#index-panel");
const toast = document.querySelector("#toast");
const volumeTrack = document.querySelector("#volume-track");
const indexList = document.querySelector("#index-list");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ui = {
  number: document.querySelector("#active-number"),
  year: document.querySelector("#active-year"),
  title: document.querySelector("#active-title"),
  original: document.querySelector("#active-original"),
  summary: document.querySelector("#active-summary"),
  count: document.querySelector("#active-count"),
  detailKicker: document.querySelector("#detail-kicker"),
  detailTitle: document.querySelector("#detail-title"),
  detailOriginal: document.querySelector("#detail-original"),
  detailDate: document.querySelector("#detail-date"),
  detailStatus: document.querySelector("#detail-status"),
  detailMotif: document.querySelector("#detail-motif"),
  detailDescription: document.querySelector("#detail-description"),
  detailNote: document.querySelector("#detail-note"),
  detailQuestion: document.querySelector("#detail-question"),
  preserveButton: document.querySelector("#preserve-button"),
  preservedTotal: document.querySelector("#preserved-total"),
};

const state = {
  active: 0,
  detailOpen: false,
  indexOpen: false,
  hovered: -1,
  pointer: new THREE.Vector2(2, 2),
  pointerSmooth: new THREE.Vector2(),
  dragStart: null,
  lastWheel: 0,
  preserved: new Set(JSON.parse(localStorage.getItem("kafka-preserved") || "[]")),
};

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

const redLight = new THREE.PointLight(0x7a1717, 18, 8, 2);
redLight.position.set(-3, -0.4, 2);
scene.add(redLight);

const rimLight = new THREE.DirectionalLight(0x70867b, 2.2);
rimLight.position.set(-2, 1.5, -2);
scene.add(rimLight);

function createClothTexture(volume) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 768;
  textureCanvas.height = 1024;
  const ctx = textureCanvas.getContext("2d");
  const base = volume.color;

  ctx.fillStyle = base;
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
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 46, textureCanvas.width - 92, textureCanvas.height - 92);
  ctx.strokeRect(60, 60, textureCanvas.width - 120, textureCanvas.height - 120);

  ctx.fillStyle = volume.foil;
  ctx.textAlign = "center";
  ctx.font = '500 22px "Times New Roman"';
  ctx.letterSpacing = "6px";
  ctx.fillText(`ARCHIVE ${volume.number}`, 384, 135);

  ctx.font = 'italic 48px "Times New Roman"';
  wrapText(ctx, volume.original.toUpperCase(), 384, 420, 570, 62);

  ctx.font = '400 24px "Times New Roman"';
  ctx.fillText("FRANZ KAFKA", 384, 830);
  ctx.font = '400 17px "Courier New"';
  ctx.fillText(volume.date, 384, 880);

  ctx.beginPath();
  ctx.arc(384, 670, 40, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = 'italic 48px "Times New Roman"';
  ctx.fillText("K", 384, 687);

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  return texture;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = `${line}${word} `;
    if (ctx.measureText(test).width > maxWidth && line) {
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
const books = volumes.map((volume, index) => createBook(volume, index));

function createBook(volume, index) {
  const book = new THREE.Group();
  book.userData.index = index;
  book.userData.velocity = new THREE.Vector3();
  book.userData.scaleVelocity = 0;
  book.userData.rotationVelocity = 0;

  const width = 0.78;
  const height = 1.18 + (index % 3) * 0.06;
  const depth = 0.19 + (index % 2) * 0.025;

  const clothTexture = createClothTexture(volume);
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
  book.userData.baseHeight = height;
  book.userData.targetPosition = new THREE.Vector3();
  book.userData.targetScale = 1;
  book.userData.targetRotation = 0;
  archive.add(book);
  return book;
}

function createShelf() {
  const shelf = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({
    color: 0x211914,
    roughness: 0.72,
    metalness: 0.03,
  });
  const slab = new THREE.Mesh(new RoundedBoxGeometry(8.2, 0.12, 1.35, 4, 0.035), wood);
  slab.position.set(0, -0.77, -0.05);
  slab.receiveShadow = true;
  shelf.add(slab);

  const lip = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.16, 0.09), wood);
  lip.position.set(0, -0.72, 0.68);
  lip.receiveShadow = true;
  shelf.add(lip);

  const brass = new THREE.MeshStandardMaterial({
    color: 0x8d7042,
    roughness: 0.46,
    metalness: 0.55,
  });
  [-3.8, 3.8].forEach((x) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 16), brass);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(x, -0.72, 0.74);
    shelf.add(pin);
  });
  archive.add(shelf);
}

function createDust() {
  const count = window.innerWidth < 700 ? 260 : 620;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 13;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
    sizes[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
  const material = new THREE.PointsMaterial({
    color: 0xd8c9ac,
    size: 0.012,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const dust = new THREE.Points(geometry, material);
  dust.userData.baseY = dust.position.y;
  scene.add(dust);
  return dust;
}

createShelf();
const dust = createDust();

const raycaster = new THREE.Raycaster();
const clock = new THREE.Clock();
const tempVector = new THREE.Vector3();
const tabs = [];

function setupUI() {
  volumes.forEach((volume, index) => {
    const tab = document.createElement("button");
    tab.className = "volume-tab";
    tab.type = "button";
    tab.role = "tab";
    tab.textContent = volume.number;
    tab.ariaLabel = `${volume.number} ${volume.title}`;
    tab.addEventListener("click", () => setActive(index));
    volumeTrack.appendChild(tab);
    tabs.push(tab);

    const item = document.createElement("li");
    const button = document.createElement("button");
    button.className = "index-item";
    button.type = "button";
    button.innerHTML = `
      <span>${volume.number}</span>
      <span><strong>${volume.title}</strong><small>${volume.original}</small></span>
      <span>${volume.written}</span>
    `;
    button.addEventListener("click", () => {
      closeIndex();
      setActive(index, true);
    });
    item.appendChild(button);
    indexList.appendChild(item);
  });
  updateUI(true);
  updatePreservedCount();
}

function updateUI(immediate = false) {
  const volume = volumes[state.active];
  const nodes = [ui.number, ui.year, ui.title, ui.original, ui.summary];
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
  window.setTimeout(
    () => {
      ui.number.textContent = `ARCHIVE ${volume.number}`;
      ui.year.textContent = volume.date;
      ui.title.textContent = volume.title;
      ui.original.textContent = volume.original;
      ui.summary.textContent = volume.summary;
      ui.count.textContent = `${volume.number} — 07`;
    },
    immediate || reducedMotion ? 0 : 260,
  );
  tabs.forEach((tab, index) => {
    tab.setAttribute("aria-selected", index === state.active ? "true" : "false");
    tab.tabIndex = index === state.active ? 0 : -1;
  });
}

function setActive(index, openAfter = false) {
  if (state.detailOpen) closeDetail();
  state.active = (index + volumes.length) % volumes.length;
  updateUI();
  if (openAfter) window.setTimeout(openDetail, reducedMotion ? 0 : 420);
}

function openDetail() {
  if (state.indexOpen) closeIndex();
  state.detailOpen = true;
  const volume = volumes[state.active];
  ui.detailKicker.textContent = `ARCHIVE ${volume.number} · ${volume.genre.toUpperCase()}`;
  ui.detailTitle.textContent = volume.title;
  ui.detailOriginal.textContent = volume.original;
  ui.detailDate.textContent = volume.date;
  ui.detailStatus.textContent = volume.status;
  ui.detailMotif.textContent = volume.motif;
  ui.detailDescription.textContent = volume.description;
  ui.detailNote.textContent = volume.note;
  ui.detailQuestion.textContent = volume.question;
  detailPanel.classList.add("is-open");
  detailPanel.setAttribute("aria-hidden", "false");
  ui.preserveButton.classList.toggle("is-preserved", state.preserved.has(state.active));
  ui.preserveButton.querySelector(".preserve-button__label").textContent = state.preserved.has(
    state.active,
  )
    ? "THIS VOLUME HAS BEEN PRESERVED"
    : "REFUSE THE FIRE. PRESERVE THIS VOLUME.";
  document.querySelector("#close-detail").focus({ preventScroll: true });
}

function closeDetail() {
  state.detailOpen = false;
  detailPanel.classList.remove("is-open");
  detailPanel.setAttribute("aria-hidden", "true");
  document.querySelector("#inspect-button").focus({ preventScroll: true });
}

function openIndex() {
  if (state.detailOpen) closeDetail();
  state.indexOpen = true;
  indexPanel.classList.add("is-open");
  indexPanel.setAttribute("aria-hidden", "false");
  document.querySelector("#close-index").focus({ preventScroll: true });
}

function closeIndex() {
  state.indexOpen = false;
  indexPanel.classList.remove("is-open");
  indexPanel.setAttribute("aria-hidden", "true");
  document.querySelector("#index-trigger").focus({ preventScroll: true });
}

function preserveVolume() {
  state.preserved.add(state.active);
  localStorage.setItem("kafka-preserved", JSON.stringify([...state.preserved]));
  ui.preserveButton.classList.add("is-preserved");
  ui.preserveButton.querySelector(".preserve-button__label").textContent =
    "THIS VOLUME HAS BEEN PRESERVED";
  updatePreservedCount();
  toast.classList.add("is-visible");
  window.clearTimeout(preserveVolume.toastTimer);
  preserveVolume.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  redLight.intensity = 55;
}

function updatePreservedCount() {
  ui.preservedTotal.textContent = `${String(state.preserved.size).padStart(2, "0")} / 07`;
}

function updateBookTargets() {
  const mobile = window.innerWidth <= 900;
  archive.position.x = mobile ? 0 : state.detailOpen ? -1.25 : 1.65;
  archive.position.y = mobile ? -1.05 : -0.18;

  books.forEach((book, index) => {
    let delta = index - state.active;
    if (delta > volumes.length / 2) delta -= volumes.length;
    if (delta < -volumes.length / 2) delta += volumes.length;

    if (state.detailOpen) {
      if (index === state.active) {
        book.userData.targetPosition.set(mobile ? 0 : -0.1, mobile ? 0.05 : 0.14, 1.15);
        book.userData.targetScale = mobile ? 1.25 : 1.62;
        book.userData.targetRotation = mobile ? 0.12 : 0.28;
      } else {
        book.userData.targetPosition.set(delta * 1.3, -0.15, -2.6 - Math.abs(delta));
        book.userData.targetScale = 0.65;
        book.userData.targetRotation = delta * -0.2;
      }
    } else {
      book.userData.targetPosition.set(delta * 0.93, -Math.abs(delta) * 0.025, -Math.abs(delta) * 0.19);
      book.userData.targetScale = index === state.active ? 1.12 : 0.92 - Math.abs(delta) * 0.035;
      book.userData.targetRotation = delta * -0.12;
    }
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

  books.forEach((book, index) => {
    const target = book.userData.targetPosition;
    book.position.x = damp(book.position.x, target.x, 6.3, delta);
    book.position.y = damp(
      book.position.y,
      target.y + (state.detailOpen && index === state.active ? Math.sin(elapsed * 1.1) * 0.025 : 0),
      6.3,
      delta,
    );
    book.position.z = damp(book.position.z, target.z, 6.3, delta);
    const hoverLift = state.hovered === index && !state.detailOpen ? 0.08 : 0;
    book.position.y += damp(0, hoverLift, 3.2, delta);
    const scale = damp(book.scale.x, book.userData.targetScale, 6.3, delta);
    book.scale.setScalar(scale);
    book.rotation.y = damp(book.rotation.y, book.userData.targetRotation, 6.3, delta);
    book.rotation.x = damp(
      book.rotation.x,
      state.detailOpen && index === state.active ? state.pointerSmooth.y * -0.055 : 0,
      4,
      delta,
    );
    book.rotation.z = damp(
      book.rotation.z,
      state.detailOpen && index === state.active ? state.pointerSmooth.x * -0.035 : 0,
      4,
      delta,
    );
    const coverTarget = state.detailOpen && index === state.active ? -1.24 : 0;
    book.userData.frontPivot.rotation.y = damp(
      book.userData.frontPivot.rotation.y,
      coverTarget,
      4.2,
      delta,
    );
    book.userData.clothMaterial.emissiveIntensity = state.hovered === index ? 0.08 : 0;
  });

  dust.rotation.y = elapsed * 0.004;
  dust.position.y = Math.sin(elapsed * 0.12) * 0.08;
  redLight.intensity = damp(redLight.intensity, 18, 2.8, delta);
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
  const hits = raycaster.intersectObjects(books, true);
  if (!hits.length) return -1;
  let object = hits[0].object;
  while (object.parent && object.parent !== archive) object = object.parent;
  return object.userData.index ?? -1;
}

canvas.addEventListener("pointermove", (event) => {
  updatePointer(event);
  state.hovered = hitTest(event);
  canvas.classList.toggle("is-hovering", state.hovered >= 0);
});

canvas.addEventListener("pointerdown", (event) => {
  state.dragStart = { x: event.clientX, y: event.clientY, time: performance.now() };
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointerup", (event) => {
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
    if (state.detailOpen || state.indexOpen) return;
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
  }
  if (state.detailOpen || state.indexOpen) return;
  if (event.key === "ArrowRight") setActive(state.active + 1);
  if (event.key === "ArrowLeft") setActive(state.active - 1);
  if (event.key === "Enter") openDetail();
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
document.querySelector("#close-detail").addEventListener("click", closeDetail);
document.querySelector("#index-trigger").addEventListener("click", openIndex);
document.querySelector("#close-index").addEventListener("click", closeIndex);
document.querySelector("#preserve-button").addEventListener("click", preserveVolume);
document.querySelector("#home-button").addEventListener("click", () => setActive(0));

setupUI();

window.addEventListener("load", () => {
  window.setTimeout(
    () => loadingScreen.classList.add("is-done"),
    reducedMotion ? 100 : 1250,
  );
});
