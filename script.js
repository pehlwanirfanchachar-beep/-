// ==================== 1. تبديل الوضع الداكن / النهاري ====================
const themeToggles = document.querySelectorAll(".js-theme-toggle");
const themeTexts = document.querySelectorAll(".js-theme-text");
const themeIcons = document.querySelectorAll(".js-theme-icon");

function applyTheme(isLight) {
  document.body.classList.toggle("theme-light", isLight);
  document.body.classList.toggle("theme-dark", !isLight);
  themeTexts.forEach((el) => (el.textContent = isLight ? "الوضع الليلي" : "الوضع النهاري"));
  themeIcons.forEach((el) => (el.textContent = isLight ? "🌙" : "☀️"));
}

themeToggles.forEach((btn) => {
  btn.addEventListener("click", () => {
    const isLight = !document.body.classList.contains("theme-light");
    applyTheme(isLight);
  });
});

// ==================== 2. واجهة تسجيل الدخول والماسكوت ====================
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const passwordWrap = document.getElementById("passwordWrap");
const passwordField = document.querySelector(".password-field");
const eyeText = document.getElementById("eyeText");
const eyeIcon = document.getElementById("eyeIcon");

if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    eyeText.textContent = isHidden ? "إخفاء" : "إظهار";
    eyeIcon.textContent = isHidden ? "🙈" : "👁";
    passwordWrap.classList.toggle("beam-on", isHidden);
    passwordField.classList.toggle("peeking", isHidden);
  });
}

const loginForm = document.getElementById("loginForm");
const loginView = document.getElementById("loginView");
const homeView = document.getElementById("homeView");
const logoutBtn = document.getElementById("logoutBtn");
const statusMsg = document.getElementById("statusMsg");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    statusMsg.textContent = "جاري الدخول...";
    setTimeout(() => {
      loginView.style.display = "none";
      homeView.style.display = "flex";
      window.scrollTo({ top: 0 });
    }, 350);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    document.body.classList.remove("anatomy-mode");
    homeView.style.display = "none";
    loginView.style.display = "block";
    statusMsg.textContent = "";
  });
}

// ==================== 3. شريط التنقل الزجاجي (Glass Dock) ====================
const dockBtns = document.querySelectorAll(".dock-btn");
const dockIndicator = document.getElementById("dockIndicator");
const tabPages = [
  document.getElementById("page-0"),
  document.getElementById("page-1"),
  document.getElementById("page-2"),
  document.getElementById("page-3"),
  document.getElementById("page-4"),
];
const kbGuidePage = document.getElementById("kb-guide-page");

function setActiveTab(idx) {
  document.body.classList.remove("anatomy-mode");
  if (kbGuidePage) kbGuidePage.classList.remove("active");
  dockBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
  tabPages.forEach((p, i) => p && p.classList.toggle("active", i === idx));
  if (dockIndicator) dockIndicator.style.transform = `translateY(${idx * 100}%)`;
  window.scrollTo({ top: 0 });
}

dockBtns.forEach((btn) => {
  btn.addEventListener("click", () => setActiveTab(Number(btn.dataset.index)));
});

// ==================== 4. إظهار العناصر عند التمرير (Reveal) ====================
const revealEls = document.querySelectorAll(".cf-reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => observer.observe(el));

// ==================== 5. فتح / رجوع صفحة الكيبورد 3D ====================
const openKbGuide = document.getElementById("openKbGuide");
const backFromKbGuide = document.getElementById("backFromKbGuide");
let kb3dInitialized = false;

function enterKbGuide() {
  tabPages.forEach((p) => p && p.classList.remove("active"));
  kbGuidePage.classList.add("active");
  document.body.classList.add("anatomy-mode");
  window.scrollTo({ top: 0 });

  if (!kb3dInitialized) {
    kb3dInitialized = true;
    initBlenderKeyboard3D();
  } else {
    window.dispatchEvent(new Event("resize"));
  }
}

if (openKbGuide) {
  openKbGuide.addEventListener("click", enterKbGuide);
  openKbGuide.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") enterKbGuide();
  });
}
if (backFromKbGuide) {
  backFromKbGuide.addEventListener("click", () => setActiveTab(0));
}

// ==================== 6. جزيئات الخلفية ====================
const particlesWrap = document.getElementById("anatParticles");
if (particlesWrap) {
  for (let i = 0; i < 24; i++) {
    const dot = document.createElement("span");
    dot.className = "anat-dot";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = Math.random() * 100 + "%";
    dot.style.animationDuration = 4 + Math.random() * 5 + "s";
    dot.style.animationDelay = Math.random() * 4 + "s";
    particlesWrap.appendChild(dot);
  }
}

// ==================== 7. بيانات الـ 25 خطوة والصوت ====================
const KB_STEPS = [
  { tag: "01 — المقدمة", title: "Advanced Gasket <span>Structure.</span>", desc: "نظرة شاملة على الكيبورد الميكانيكي المكون من 7 طبقات متكاملة." },
  { tag: "02 — بداية التفصيخ", title: "فتح <span>الطبقات.</span>", desc: "تبدأ الطبقات بالانفصال عمودياً لعرض التصميم الداخلي." },
  { tag: "03 — أغطية الأزرار", title: "ABS <span>Keycaps.</span>", desc: "أغطية مائلة ومشطوفة الحواف بألوان كحلية، ذهبية، وتركوازية." },
  { tag: "04 — تباين الألوان", title: "Turquoise & <span>Gold.</span>", desc: "إبراز مفتاح ESC بالتركوازي ومفتاح Enter بالذهبي." },
  { tag: "05 — الإطار المغناطيسي", title: "Magnet <span>Cover.</span>", desc: "إطار علوي محاط بشريط ذهبي رفيع وسهل الفك." },
  { tag: "06 — تثبيت الغطاء", title: "Precision <span>Frame.</span>", desc: "حواف ناعمة تحمي السويتشات وتخفي الفجوات." },
  { tag: "07 — السويتشات الحمراء", title: "Mechanical <span>Shaft.</span>", desc: "مفاتيح ميكانيكية خطية بقاعدة بيضاء وعمود أحمر." },
  { tag: "08 — سرعة الاستجابة", title: "Red Linear <span>Switch.</span>", desc: "حركة سلسة ومباشرة بدون مقاومة زائدة." },
  { tag: "09 — المقبض المعدني", title: "Metal <span>Knob.</span>", desc: "مقبض ذهبي محزّز للتحكم بالصوت والوسائط." },
  { tag: "10 — تحزيز المقبض", title: "Knurled <span>Design.</span>", desc: "20 ضلعاً دائرياً محيطاً بالمقبض لتحكم أدق." },
  { tag: "11 — الصفيحة الذهبية", title: "Frosted Metal <span>Plate.</span>", desc: "لوح معدني ذهبي يمنح الكيبورد ثباتاً ووزناً مثالياً." },
  { tag: "12 — اللوحة الأم", title: "PCB <span>Mainboard.</span>", desc: "لوحة دوائر مطبوعة تحتوي على المسارات الذهبية والشريحة." },
  { tag: "13 — المسارات الذهبية", title: "Gold <span>Traces.</span>", desc: "توزيع كهربائي منتظم لضمان استقرار الإشارة." },
  { tag: "14 — الشريحة الرئيسية", title: "Core <span>Chip.</span>", desc: "وحدة التحكم المسؤولة عن قراءة كل ضغطة زر." },
  { tag: "15 — الهيكل السفلي", title: "ABS <span>Chassis.</span>", desc: "قاعدة سفلية داكنة تحوي وتثبت كل الطبقات السبع." },
  { tag: "16 — أقصى تفصيخ", title: "Full <span>Exploded View.</span>", desc: "الآن تظهر جميع الطبقات الـ 7 منفصلة بالكامل بالهواء." },
  { tag: "17 — نظام الـ Gasket", title: "Acoustic <span>Balance.</span>", desc: "عزل متوازن يقلل الاهتزازات ويحسّن صوت الكتابة." },
  { tag: "18 — التجميع العكسي", title: "PCB → <span>Chassis.</span>", desc: "تبدأ اللوحة الأم بالعودة إلى داخل الهيكل السفلي." },
  { tag: "19 — تثبيت الصفيحة", title: "Locking <span>Plate.</span>", desc: "استقرار الصفيحة المعدنية الذهبية فوق الـ PCB." },
  { tag: "20 — تركيب المقبض", title: "Knob <span>Snap-in.</span>", desc: "تثبيت المقبض المعدني المحزّز في زاويته اليمنى." },
  { tag: "21 — تثبيت السويتشات", title: "Switches <span>Seated.</span>", desc: "رجوع السويتشات البيضاء والحمراء إلى أماكنها." },
  { tag: "22 — إغلاق الإطار", title: "Magnet Cover <span>Locked.</span>", desc: "التحام الغطاء المغناطيسي ذي الشريط الذهبي." },
  { tag: "23 — تركيب الأزرار", title: "Keycaps <span>Aligned.</span>", desc: "عودة أغطية ABS لتشكّل صفوف الكيبورد الكاملة." },
  { tag: "24 — المراجعة النهائية", title: "Final <span>Inspection.</span>", desc: "تطابق مثالي بين جميع الطبقات الـ 7." },
  { tag: "25 — مكتمل", title: "Masterpiece <span>Ready.</span>", desc: "مجسم الكيبورد الميكانيكي مكتمل بالكامل — جرّب تدويره بالماوس!" }
];

let soundOn = true;
let lastStep = -1;
let audioCtx = null;

const soundBtn = document.getElementById("anatSoundBtn");
if (soundBtn) {
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? "🔊 الصوت: شغّال" : "🔇 الصوت: مكتوم";
    soundBtn.classList.toggle("muted", !soundOn);
  });
}

function playClick() {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(540, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch (e) {}
}

// ==================== 8. بناء الكيبورد الميكانيكي 3D بالكود فقط (بدون .obj وبدون .mtl) ====================
function initBlenderKeyboard3D() {
  const container = document.getElementById("kb3dContainer");
  if (!container || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    42,
    (container.clientWidth || 800) / (container.clientHeight || 450),
    0.1,
    120
  );
  camera.position.set(14, 11, 16);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth || 800, container.clientHeight || 450);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enableZoom = false;

  // إضاءة ذهبية + تركوازية تطابق ألوان الموقع
  scene.add(new THREE.AmbientLight(0xffffff, 0.72));
  const keyLight = new THREE.DirectionalLight(0xf0be74, 1.5);
  keyLight.position.set(10, 18, 12);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x20c9b7, 1.0);
  rimLight.position.set(-12, 8, -10);
  scene.add(rimLight);

  // الخامات والألوان
  const matNavy = new THREE.MeshStandardMaterial({ color: 0x24334a, roughness: 0.45, metalness: 0.15 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xf0be74, roughness: 0.25, metalness: 0.85 });
  const matTeal = new THREE.MeshStandardMaterial({ color: 0x20c9b7, roughness: 0.35, metalness: 0.15 });
  const matSwRed = new THREE.MeshStandardMaterial({ color: 0xe03c31, roughness: 0.35, metalness: 0.1 });
  const matSwWhite = new THREE.MeshStandardMaterial({ color: 0xefefef, roughness: 0.45, metalness: 0.05 });
  const matFrame = new THREE.MeshStandardMaterial({ color: 0x1b232e, roughness: 0.35, metalness: 0.45 });
  const matPCB = new THREE.MeshStandardMaterial({ color: 0x0d161e, roughness: 0.4, metalness: 0.25 });
  const matABS = new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.5, metalness: 0.2 });

  const root = new THREE.Group();
  const layers = [];

  function makeLayer(level) {
    const g = new THREE.Group();
    g.userData.baseY = 0;
    g.userData.level = level;
    layers.push(g);
    root.add(g);
    return g;
  }

  // 1) الهيكل السفلي ABS Chassis
  const absLayer = makeLayer(-3);
  const absBase = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.8, 6.2), matABS);
  absBase.position.y = -1.2;
  absLayer.add(absBase);

  // 2) اللوحة الأم PCB + المسارات الذهبية + الشريحة
  const pcbLayer = makeLayer(-2);
  const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.22, 5.6), matPCB);
  pcbBoard.position.y = -0.65;
  pcbLayer.add(pcbBoard);
  for (let i = -2; i <= 2; i++) {
    const trace = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.05, 0.08), matGold);
    trace.position.set(0, -0.52, i * 1.1);
    pcbLayer.add(trace);
  }
  const chip = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 1.4), matGold);
  chip.position.set(0, -0.48, 0);
  pcbLayer.add(chip);

  // 3) الصفيحة الذهبية Frosted Metal Plate
  const plateLayer = makeLayer(-1);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(14.7, 0.2, 5.7), matGold);
  plate.position.y = -0.25;
  plateLayer.add(plate);

  // 4) المقبض المعدني Metal Knob
  const knobLayer = makeLayer(0);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.7, 20), matGold);
  knob.position.set(6.3, 0.4, -1.85);
  knobLayer.add(knob);

  // 5) السويتشات الميكانيكية (قاعدة بيضاء + عمود أحمر)
  const swLayer = makeLayer(1);
  const rows = 4;
  const cols = 12;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 0 && c === cols - 1) continue; // مكان الـ Knob
      const x = -6.1 + c * 1.12;
      const z = -1.75 + r * 1.16;
      const swBase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 0.55), matSwWhite);
      swBase.position.set(x, 0.08, z);
      swLayer.add(swBase);
      const swStem = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.24), matSwRed);
      swStem.position.set(x, 0.35, z);
      swLayer.add(swStem);
    }
  }

  // 6) الإطار المغناطيسي + الشريط الذهبي
  const magnetLayer = makeLayer(2);
  const topRim = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.35, 0.32), matFrame);
  topRim.position.set(0, 0.45, -2.94);
  const botRim = topRim.clone(); botRim.position.z = 2.94;
  const leftRim = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.35, 6.2), matFrame);
  leftRim.position.set(-7.44, 0.45, 0);
  const rightRim = leftRim.clone(); rightRim.position.x = 7.44;
  const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(15.26, 0.08, 6.26), matGold);
  goldTrim.position.y = 0.64;
  magnetLayer.add(topRim, botRim, leftRim, rightRim, goldTrim);

  // 7) أغطية الأزرار ABS Keycaps
  const keyLayer = makeLayer(3);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 0 && c === cols - 1) continue; // مكان الـ Knob
      const x = -6.1 + c * 1.12;
      const z = -1.75 + r * 1.16;
      let mat = matNavy;
      if (r === 0 && c === 0) mat = matTeal; // ESC تركوازي
      if (r === 2 && c === cols - 1) mat = matGold; // Enter ذهبي
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.48, 0.95), mat);
      cap.position.set(x, 0.85, z);
      keyLayer.add(cap);
    }
  }

  scene.add(root);

  const stepBadge = document.getElementById("anatStepBadge");
  const progressFill = document.getElementById("anatProgressFill");
  const kicker = document.getElementById("anatKicker");
  const title = document.getElementById("anatTitle");
  const desc = document.getElementById("anatDesc");

  function updateScroll3D() {
    if (!kbGuidePage.classList.contains("active")) return;
    const space = document.getElementById("anatScrollSpace");
    if (!space) return;

    const rect = space.getBoundingClientRect();
    const total = space.offsetHeight - window.innerHeight;
    const progress = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;

    // من 0 إلى 0.5 تنفصل الطبقات، ومن 0.5 إلى 1 ترجع تنسد
    const explodeAmount = progress <= 0.5 ? progress * 2 : (1 - progress) * 2;
    layers.forEach((group) => {
      group.position.y = group.userData.baseY + group.userData.level * explodeAmount * 1.25;
    });

    const idx = Math.min(KB_STEPS.length - 1, Math.floor(progress * KB_STEPS.length));
    if (idx !== lastStep) {
      lastStep = idx;
      const s = KB_STEPS[idx];
      if (stepBadge) stepBadge.textContent = String(idx + 1).padStart(2, "0") + " / 25";
      if (progressFill) progressFill.style.width = ((idx + 1) / KB_STEPS.length) * 100 + "%";
      if (kicker) kicker.textContent = s.tag;
      if (title) title.innerHTML = s.title;
      if (desc) desc.textContent = s.desc;
      playClick();
    }
  }

  window.addEventListener("scroll", updateScroll3D, { passive: true });
  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}}