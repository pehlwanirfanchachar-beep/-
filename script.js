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
    applyTheme(!document.body.classList.contains("theme-light"));
  });
});

// ==================== 2. واجهة تسجيل الدخول ====================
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

// ==================== 3. شريط التنقل الزجاجي ====================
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

// ==================== 4. إظهار العناصر عند التمرير ====================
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
    initCinematicKeyboard3D();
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

// ==================== 7. بيانات الـ 25 خطوة + زوايا الكاميرا + التمييز (Highlight) ====================
const KB_STEPS = [
  { tag: "01 — المقدمة", title: "Advanced Gasket <span>Structure.</span>", desc: "نظرة سينمائية شاملة على الكيبورد الميكانيكي المكون من 7 طبقات متكاملة.", focus: "ALL", exp: 0.00, cam: [16, 13, 18], tgt: [0, 0, 0] },
  { tag: "02 — بداية التفصيخ", title: "فتح <span>الطبقات.</span>", desc: "تبدأ الطبقات بالانفصال بنعومة للكشف عن البنية الهندسية الداخلية.", focus: "ALL", exp: 0.35, cam: [18, 10, 14], tgt: [0, 0, 0] },
  { tag: "03 — أغطية الأزرار", title: "ABS <span>Keycaps.</span>", desc: "أغطية مائلة ومشطوفة الحواف بألوان كحلية مع لمسات ذهبية وتركوازية.", focus: "01_Keycap", exp: 0.65, cam: [0, 11, 14], tgt: [0, 3.0, 0] },
  { tag: "04 — تباين الألوان", title: "Turquoise & <span>Gold.</span>", desc: "إبراز مفتاح ESC باللون التركوازي ومفتاح Enter باللون الذهبي المعدني.", focus: "01_Keycap", exp: 0.70, cam: [-9, 8, 12], tgt: [-3, 3.0, 0] },
  { tag: "05 — الإطار المغناطيسي", title: "Magnet <span>Cover.</span>", desc: "إطار علوي محاط بشريط ذهبي رفيع وسهل الفك والتركيب.", focus: "02_Magnet", exp: 0.85, cam: [14, 7, 13], tgt: [0, 2.0, 0] },
  { tag: "06 — تثبيت الغطاء", title: "Precision <span>Frame.</span>", desc: "حواف ناعمة تحمي السويتشات وتخفي الفجوات الجانبية بدقة.", focus: "02_Magnet", exp: 0.90, cam: [-13, 6, 13], tgt: [0, 2.0, 0] },
  { tag: "07 — السويتشات الحمراء", title: "Mechanical <span>Shaft.</span>", desc: "مفاتيح ميكانيكية خطية بقاعدة بيضاء وعمود أحمر سريع الاستجابة.", focus: "03_Sw", exp: 1.00, cam: [8, 6, 13], tgt: [0, 0.8, 0] },
  { tag: "08 — سرعة الاستجابة", title: "Red Linear <span>Switch.</span>", desc: "حركة سلسة ومباشرة بدون مقاومة زائدة مثالية للكتابة والألعاب.", focus: "03_Sw", exp: 1.00, cam: [-7, 5, 11], tgt: [0, 0.8, 0] },
  { tag: "09 — المقبض المعدني", title: "Metal <span>Knob.</span>", desc: "مقبض ذهبي محزّز للتحكم بالصوت والوسائط بدقة عالية.", focus: "04_Knob", exp: 0.95, cam: [11, 6, 8], tgt: [6, 0.6, -2] },
  { tag: "10 — تحزيز المقبض", title: "Knurled <span>Design.</span>", desc: "20 ضلعاً دائرياً محيطاً بالمقبض تمنحك ملمساً معدنياً فاخراً.", focus: "04_Knob", exp: 0.95, cam: [9.5, 4.5, 6], tgt: [6.5, 0.6, -2] },
  { tag: "11 — الصفيحة الذهبية", title: "Frosted Metal <span>Plate.</span>", desc: "لوح معدني ذهبي مصنفر يمنح الكيبورد ثباتاً ووزناً مثالياً.", focus: "05_Frosted", exp: 1.00, cam: [13, 4, 12], tgt: [0, -0.8, 0] },
  { tag: "12 — متانة الصفيحة", title: "Rigid <span>Support.</span>", desc: "يثبت جميع السويتشات ويوزع الصوت بشكل متوازن داخل الهيكل.", focus: "05_Frosted", exp: 1.00, cam: [-12, 3, 12], tgt: [0, -0.8, 0] },
  { tag: "13 — اللوحة الأم", title: "PCB <span>Mainboard.</span>", desc: "لوحة دوائر مطبوعة داكنة تحتوي على المسارات الذهبية والشريحة الذكية.", focus: "06_PCB", exp: 1.00, cam: [0, 6, 13], tgt: [0, -2.0, 0] },
  { tag: "14 — المسارات الذهبية", title: "Gold <span>Traces.</span>", desc: "توزيع كهربائي منتظم باللون الذهبي لضمان استقرار الإشارة.", focus: "06_PCB", exp: 1.00, cam: [9, 5, 11], tgt: [0, -2.0, 0] },
  { tag: "15 — الشريحة الرئيسية", title: "Core <span>Chip.</span>", desc: "وحدة التحكم الذكية المسؤولة عن قراءة كل ضغطة زر بدون تأخير.", focus: "06_PCB", exp: 1.00, cam: [0, 7, 8], tgt: [0, -2.0, 0] },
  { tag: "16 — الهيكل السفلي", title: "ABS <span>Chassis.</span>", desc: "قاعدة سفلية داكنة متينة تحوي وتثبت كل الطبقات السبع.", focus: "07_ABS", exp: 1.00, cam: [14, 1, 14], tgt: [0, -3.2, 0] },
  { tag: "17 — أقصى تفصيخ", title: "Full <span>Exploded View.</span>", desc: "الآن تظهر جميع الطبقات الـ 7 منفصلة بالكامل بالهواء.", focus: "ALL", exp: 1.00, cam: [19, 10, 19], tgt: [0, 0, 0] },
  { tag: "18 — التجميع العكسي", title: "PCB → <span>Chassis.</span>", desc: "تبدأ اللوحة الأم بالعودة والانضمام إلى داخل الهيكل السفلي.", focus: "06_PCB", exp: 0.72, cam: [14, 5, 15], tgt: [0, -1.5, 0] },
  { tag: "19 — تثبيت الصفيحة", title: "Locking <span>Plate.</span>", desc: "استقرار الصفيحة المعدنية الذهبية فوق اللوحة الأم.", focus: "05_Frosted", exp: 0.55, cam: [13, 6, 15], tgt: [0, -0.6, 0] },
  { tag: "20 — تركيب المقبض", title: "Knob <span>Snap-in.</span>", desc: "تثبيت المقبض المعدني المحزّز في زاويته اليمنى.", focus: "04_Knob", exp: 0.42, cam: [12, 7, 11], tgt: [5, 0.2, -1] },
  { tag: "21 — تثبيت السويتشات", title: "Switches <span>Seated.</span>", desc: "رجوع السويتشات البيضاء والحمراء إلى أماكنها بدقة.", focus: "03_Sw", exp: 0.30, cam: [11, 8, 14], tgt: [0, 0.3, 0] },
  { tag: "22 — إغلاق الإطار", title: "Magnet Cover <span>Locked.</span>", desc: "التحام الغطاء المغناطيسي ذي الشريط الذهبي حول السويتشات.", focus: "02_Magnet", exp: 0.18, cam: [13, 9, 15], tgt: [0, 0.4, 0] },
  { tag: "23 — تركيب الأزرار", title: "Keycaps <span>Aligned.</span>", desc: "عودة أغطية ABS لتشكّل صفوف الكيبورد الكاملة.", focus: "01_Keycap", exp: 0.08, cam: [14, 11, 16], tgt: [0, 0.2, 0] },
  { tag: "24 — المراجعة النهائية", title: "Final <span>Inspection.</span>", desc: "تطابق وإغلاق مثالي بين جميع الطبقات الـ 7.", focus: "ALL", exp: 0.00, cam: [15, 12, 16], tgt: [0, 0, 0] },
  { tag: "25 — مكتمل", title: "Masterpiece <span>Ready.</span>", desc: "مجسم الكيبورد الميكانيكي مكتمل ومغلق بالكامل بألوان موقعك.", focus: "ALL", exp: 0.00, cam: [16, 13, 18], tgt: [0, 0, 0] }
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

// ==================== 8. تشغيل مجسم Blender 3D بحركة سينمائية فقط (بدون لمس/ماوس) ====================
function initCinematicKeyboard3D() {
  const container = document.getElementById("kb3dContainer");
  if (!container || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    40,
    (container.clientWidth || 800) / (container.clientHeight || 450),
    0.1,
    120
  );
  camera.position.set(16, 13, 18);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth || 800, container.clientHeight || 450);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // إضاءة سينمائية تطابق ألوان الموقع
  scene.add(new THREE.AmbientLight(0xffffff, 0.72));
  const keyLight = new THREE.DirectionalLight(0xf0be74, 1.55);
  keyLight.position.set(12, 20, 14);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x20c9b7, 1.1);
  rimLight.position.set(-14, 10, -12);
  scene.add(rimLight);
  const bottomFill = new THREE.DirectionalLight(0x38546e, 0.75);
  bottomFill.position.set(0, -12, 10);
  scene.add(bottomFill);

  const layers = [];
  const layerOrder = {
    "07_ABS": -3.2,
    "06_PCB": -2.0,
    "06_Trace": -2.0,
    "05_Frosted": -0.8,
    "04_Metal": 0.4,
    "04_Knob": 0.4,
    "03_Sw": 1.1,
    "02_Magnet": 2.0,
    "02_Gold": 2.0,
    "01_Keycap": 3.1
  };

  function getGroupKey(name) {
    if (name.startsWith("01_Keycap")) return "01_Keycap";
    if (name.startsWith("02_Magnet") || name.startsWith("02_Gold")) return "02_Magnet";
    if (name.startsWith("03_Sw")) return "03_Sw";
    if (name.startsWith("04_")) return "04_Knob";
    if (name.startsWith("05_")) return "05_Frosted";
    if (name.startsWith("06_")) return "06_PCB";
    if (name.startsWith("07_")) return "07_ABS";
    return "OTHER";
  }

  // تصحيح الألوان من أسماء ملف keyboard_build.py
  function getNiceMaterial(name, oldMat) {
    if (name.includes("ESC")) return new THREE.MeshStandardMaterial({ color: 0x20c9b7, roughness: 0.35, metalness: 0.15, transparent: true });
    if (name.includes("ENT") || name.startsWith("05_") || name.startsWith("04_") || name.startsWith("02_Gold") || name.startsWith("06_Trace") || name.includes("Chip")) {
      return new THREE.MeshStandardMaterial({ color: 0xf0be74, roughness: 0.25, metalness: 0.85, transparent: true });
    }
    if (name.includes("SwRed")) return new THREE.MeshStandardMaterial({ color: 0xe03c31, roughness: 0.35, metalness: 0.1, transparent: true });
    if (name.includes("SwBase")) return new THREE.MeshStandardMaterial({ color: 0xefefef, roughness: 0.45, metalness: 0.05, transparent: true });
    if (name.startsWith("01_Keycap")) return new THREE.MeshStandardMaterial({ color: 0x24334a, roughness: 0.45, metalness: 0.15, transparent: true });
    if (name.startsWith("02_Magnet")) return new THREE.MeshStandardMaterial({ color: 0x1b232e, roughness: 0.35, metalness: 0.45, transparent: true });
    if (name.startsWith("06_PCB")) return new THREE.MeshStandardMaterial({ color: 0x0d161e, roughness: 0.4, metalness: 0.25, transparent: true });
    if (name.startsWith("07_ABS")) return new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.5, metalness: 0.2, transparent: true });
    if (oldMat && oldMat.color) return new THREE.MeshStandardMaterial({ color: oldMat.color, roughness: 0.45, metalness: 0.2, transparent: true });
    return new THREE.MeshStandardMaterial({ color: 0x24334a, roughness: 0.5, metalness: 0.1, transparent: true });
  }

  const mtlLoader = new THREE.MTLLoader();
  mtlLoader.load("keyboard.mtl", (materials) => {
    materials.preload();
    const objLoader = new THREE.OBJLoader();
    objLoader.setMaterials(materials);
    objLoader.load("keyboard.obj", (root) => {
      root.traverse((child) => {
        if (child.isMesh) {
          const gKey = getGroupKey(child.name || "");
          child.material = getNiceMaterial(child.name || "", child.material);
          child.userData.group = gKey;
          child.userData.basePos = child.position.clone();
          child.userData.offset = layerOrder[gKey] || 0;
          child.userData.targetOpacity = 1;
          layers.push(child);
        }
      });
      scene.add(root);
    });
  });

  // أهداف الكاميرا والحركة الناعمة (Lerp)
  const targetCamPos = new THREE.Vector3(16, 13, 18);
  const targetLookAt = new THREE.Vector3(0, 0, 0);
  const currentLookAt = new THREE.Vector3(0, 0, 0);
  let targetExplode = 0;
  let currentExplode = 0;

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

    const idx = Math.min(KB_STEPS.length - 1, Math.floor(progress * KB_STEPS.length));
    if (idx !== lastStep) {
      lastStep = idx;
      const s = KB_STEPS[idx];

      targetExplode = s.exp;
      targetCamPos.set(s.cam[0], s.cam[1], s.cam[2]);
      targetLookAt.set(s.tgt[0], s.tgt[1], s.tgt[2]);

      // تمييز القطعة المشروحة وتخفيف باقي الطبقات
      layers.forEach((mesh) => {
        const isFocus = s.focus === "ALL" || mesh.userData.group === s.focus;
        mesh.userData.targetOpacity = isFocus ? 1.0 : 0.16;
        if (mesh.material.emissive) {
          mesh.material.emissive.setHex(s.focus !== "ALL" && isFocus ? 0x22190a : 0x000000);
        }
      });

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

  // حلقة أنميشن سينمائية ناعمة بدون ماوس
  function animate() {
    requestAnimationFrame(animate);

    camera.position.lerp(targetCamPos, 0.06);
    currentLookAt.lerp(targetLookAt, 0.06);
    camera.lookAt(currentLookAt);

    currentExplode += (targetExplode - currentExplode) * 0.08;
    layers.forEach((mesh) => {
      mesh.position.y = mesh.userData.basePos.y + mesh.userData.offset * currentExplode;
      mesh.material.opacity += (mesh.userData.targetOpacity - mesh.material.opacity) * 0.1;
    });

    renderer.render(scene, camera);
  }
  animate();
}