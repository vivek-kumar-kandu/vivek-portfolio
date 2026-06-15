/* ══════════════════════════════════════════
  PORTFOLIO — Upgraded Script v2
  New: Skill proficiency bars, currently ticker,
        code-pattern project thumbnails, refined FX
══════════════════════════════════════════ */

// ── Year ──────────────────────────────────
document.getElementById("year").textContent = new Date().getFullYear();

// ═══════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════
const PROJECTS = [
  {
    title: "Sarthee AI",
    subtitle: "AI Assistant · JavaScript · API Integration",
    description: "An AI-powered assistant that handles user queries, content generation, and basic problem-solving using real-time API calls.",
    highlights: [
      "Integrated AI API for instant, context-aware responses",
      "Clean, interactive interface with smooth UX flows",
      "Productivity-focused features for everyday tasks"
    ],
    tags: ["JavaScript", "API", "AI"],
    gradient: "linear-gradient(140deg, #0c1a2e, #071120)",
    accent: "#38bdf8",
    emoji: "🤖",
    category: "AI Tool",
    thumbImage: "assets/images/Sarthee AI Logo.jpeg",
    live: "https://github.com/vivek-kumar-kandu/MARKUP",
    code: "#",
    codeSnippet: `const askAI = async (prompt) => {
  const res = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ prompt }),
    headers: { 'Content-Type': 'application/json' }
  });
  const data = await res.json();
  return data.response;
};
// Real-time streaming response
const stream = await askAI(userInput);
renderMarkdown(stream);`
  },
  {
    title: "MarkUp",
    subtitle: "Attendance Portal · Web Application",
    description: "Role-based attendance management system for students, faculty, and administrators to track attendance efficiently.",
    highlights: [
      "Separate dashboards for Student, Faculty &amp; HOD",
      "Attendance marking and real-time progress tracking",
      "Simple, role-based interface for all stakeholders"
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    gradient: "linear-gradient(140deg, #1a1208, #110d05)",
    accent: "#fbbf24",
    emoji: "✍️",
    category: "Web App",
    thumbImage: "assets/images/Markup Logo.webp",
    live: "https://github.com/vivek-kumar-kandu/MARKUP",
    code: "https://github.com/vivek-kumar-kandu/MARKUP",
    codeSnippet: `// Role-based access control
const ROLES = { STUDENT: 1, FACULTY: 2, HOD: 3 };
function getPermissions(role) {
  if (role === ROLES.STUDENT)
    return ['view_attendance', 'mark_leave'];
  if (role === ROLES.FACULTY)
    return ['mark_attendance', 'export_report'];
  return [...ALL_PERMISSIONS];
}
// Attendance tracking
updateAttendance(studentId, date, status);`
  },
  {
    title: "NimFresh",
    subtitle: "E-commerce Web App · Full Stack",
    description: "A fresh produce shopping experience with product listing, filtering, cart workflow, and fully responsive design.",
    highlights: [
      "Product listing and category-based filtering",
      "Add-to-cart &amp; seamless checkout flow",
      "Fully responsive UI for mobile and desktop"
    ],
    tags: ["React", "Node.js", "MongoDB"],
    gradient: "linear-gradient(140deg, #0d200d, #071507)",
    accent: "#34d399",
    emoji: "🛒",
    category: "Full Stack",
    thumbImage: "assets/images/Nimfresh Logo.webp",
    live: "https://github.com/vivek-kumar-kandu/nimfresh_kiet",
    code: "https://github.com/vivek-kumar-kandu/nimfresh_kiet",
    codeSnippet: `// Cart management with React hooks
const [cart, dispatch] = useReducer(cartReducer, []);
const addToCart = (product) => {
  dispatch({ type: 'ADD', payload: product });
};
// MongoDB product schema
const Product = new Schema({
  name: String, price: Number,
  category: String, stock: Number
});
router.get('/products', async (req, res) => {
  const items = await Product.find(req.query);
  res.json(items);
});`
  }
];

const TIMELINE = [
  {
    period: "2025 – Present",
    title: "Full Stack Development",
    company: "Self-led Projects",
    badge: "Growth",
    desc: "Building Sarthee AI, MarkUp, and NimFresh while expanding from frontend to backend. Creating complete applications with API integration, database connectivity, and clean code architecture."
  },
  {
    period: "2024 – 2025",
    title: "Frontend Development & UI Engineering",
    company: "Personal Portfolio",
    badge: "Foundation",
    desc: "Built responsive web applications with HTML, CSS, JavaScript, and React. Improved UI design skills through iterative development and user feedback."
  },
  {
    period: "2024",
    title: "Programming & Problem Solving",
    company: "Academic Training",
    badge: "Core",
    desc: "Learned Data Structures & Algorithms using C++ and Java. Solved 60+ problems to build strong logical thinking and core programming fundamentals."
  }
];

const SKILL_PROFICIENCY = [
  { name: "HTML & CSS",       pct: 88, color: "#fb923c" },
  { name: "JavaScript",       pct: 76, color: "#facc15" },
  { name: "C++ / Java (DSA)", pct: 73, color: "#60a5fa" },
  { name: "React.js",         pct: 67, color: "#38bdf8" },
  { name: "Git & GitHub",     pct: 82, color: "#a78bfa" },
  { name: "Node.js",          pct: 62, color: "#4ade80" },
  { name: "MongoDB",          pct: 58, color: "#34d399" },
];

const CURRENTLY = [
  "Building NimFresh 2.0 ✦",
  "Learning TypeScript ✦",
  "Grinding DSA daily ✦",
  "Exploring Node.js APIs ✦",
];

// ═══════════════════════════════════════════
// SCROLL PROGRESS BAR
// ═══════════════════════════════════════════
(function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  function update() {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width  = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
})();

// ═══════════════════════════════════════════
// CURRENTLY TICKER
// ═══════════════════════════════════════════
(function initTicker() {
  const el = document.getElementById("ticker-text");
  if (!el) return;
  let idx = 0;
  function cycle() {
    el.style.opacity = "0";
    el.style.transform = "translateY(6px)";
    setTimeout(() => {
      el.textContent = CURRENTLY[idx % CURRENTLY.length];
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      idx++;
    }, 300);
  }
  el.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  cycle();
  setInterval(cycle, 3200);
})();

// ═══════════════════════════════════════════
// MESH CANVAS BACKGROUND
// ═══════════════════════════════════════════
(function initMesh() {
  const canvas = document.getElementById("mesh-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, nodes = [];
  const isDark = () => document.body.getAttribute("data-theme") !== "light";

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function createNodes() {
    nodes = [];
    const count = Math.min(50, Math.floor((w * h) / 24000));
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.8 + 0.6
      });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const dark = isDark();
    const lc = dark ? "rgba(56,189,248," : "rgba(37,99,235,";
    const dc = dark ? "rgba(34,211,238," : "rgba(14,165,233,";
    const DIST = 140;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = dc + "0.4)";
      ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < DIST) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = lc + ((1 - dist / DIST) * 0.18) + ")";
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  resize(); createNodes(); draw();
  window.addEventListener("resize", () => { resize(); createNodes(); });
})();

// ═══════════════════════════════════════════
// THREE.JS — 3D HERO ELEMENT
// ═══════════════════════════════════════════
(function initHero3D() {
  const canvas = document.getElementById("hero-3d");
  if (!canvas || typeof THREE === "undefined") return;
  const wrap = canvas.parentElement;
  const w = wrap.clientWidth, h = wrap.clientHeight || 220;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, w / h, 0.1, 100);
  camera.position.set(0, 0, 3.5);

  // Outer wireframe icosahedron
  const geo = new THREE.IcosahedronGeometry(1.25, 1);
  const wireGeo = new THREE.WireframeGeometry(geo);
  const wireMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6 });
  const wireframe = new THREE.LineSegments(wireGeo, wireMat);
  scene.add(wireframe);

  // Inner solid
  const solidMat = new THREE.MeshBasicMaterial({ color: 0x050d1a, transparent: true, opacity: 0.55 });
  const solid = new THREE.Mesh(geo, solidMat);
  scene.add(solid);

  // Inner ring (torus)
  const torusGeo = new THREE.TorusGeometry(0.65, 0.018, 8, 80);
  const torusMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.4 });
  const torus = new THREE.LineSegments(new THREE.WireframeGeometry(torusGeo), torusMat);
  torus.rotation.x = Math.PI / 3;
  scene.add(torus);

  // Center glow orb
  const glowGeo = new THREE.SphereGeometry(0.065, 12, 12);
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
  scene.add(new THREE.Mesh(glowGeo, glowMat));

  let targetX = 0, targetY = 0, currentX = 0, currentY = 0, time = 0;

  wrap.addEventListener("mousemove", (e) => {
    const rect = wrap.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width  - 0.5) * 0.8;
    targetY = ((e.clientY - rect.top)  / rect.height - 0.5) * 0.8;
  });
  wrap.addEventListener("mouseleave", () => { targetX = 0; targetY = 0; });

  function animate() {
    requestAnimationFrame(animate);
    time += 0.007;
    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;

    wireframe.rotation.y = time * 0.38 + currentX;
    wireframe.rotation.x = time * 0.22 + currentY;
    solid.rotation.copy(wireframe.rotation);
    torus.rotation.y = -time * 0.6;
    torus.rotation.z =  time * 0.3;

    const isDark = document.body.getAttribute("data-theme") !== "light";
    wireMat.color.setHex(isDark ? 0x38bdf8 : 0x2563eb);
    torusMat.color.setHex(isDark ? 0x22d3ee : 0x0ea5e9);

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    const nw = wrap.clientWidth, nh = wrap.clientHeight || 220;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh);
  });
})();

// ═══════════════════════════════════════════
// CUSTOM CURSOR
// ═══════════════════════════════════════════
(function initCursor() {
  const dot  = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
  function loop() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    dot.style.left  = mx + "px"; dot.style.top  = my + "px";
    ring.style.left = rx + "px"; ring.style.top = ry + "px";
    requestAnimationFrame(loop);
  }
  loop();
  document.addEventListener("mouseleave", () => { dot.style.opacity = "0"; ring.style.opacity = "0"; });
  document.addEventListener("mouseenter", () => { dot.style.opacity = "1"; ring.style.opacity = "0.6"; });
})();

// ═══════════════════════════════════════════
// RENDER PROJECTS (with code-pattern thumbnails)
// ═══════════════════════════════════════════
(function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map(p => {
    const hasLive = p.live && p.live !== "#";
    const hasCode = p.code && p.code !== "#";
    const escaped = p.codeSnippet.replace(/</g,"&lt;").replace(/>/g,"&gt;");
    return `
    <article class="proj-card">
      <div class="proj-thumb" style="background:${p.gradient};">
        <pre class="proj-thumb-code">${escaped}</pre>
        <div class="proj-thumb-overlay"></div>
        ${p.thumbImage ? `<img class="proj-thumb-logo" src="${p.thumbImage}" alt="${p.title} logo" />` : `<span class="proj-thumb-emoji">${p.emoji}</span>`}
        <span class="proj-thumb-badge">${p.category}</span>
      </div>
      <div class="proj-body">
        <div class="proj-tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
        <h3>${p.title}</h3>
        <p class="proj-subtitle">${p.subtitle}</p>
        <p>${p.description}</p>
        <ul class="proj-highlights">
          ${p.highlights.map(h => `<li>${h}</li>`).join("")}
        </ul>
        <div class="proj-divider"></div>
        <div class="proj-footer">
          <a href="${hasLive ? p.live : "#"}"
             class="proj-link primary${hasLive ? "" : " disabled"}"
             ${hasLive ? 'target="_blank" rel="noreferrer"' : ""}>
            Live ↗
          </a>
          <a href="${hasCode ? p.code : "#"}"
             class="proj-link${hasCode ? "" : " disabled"}"
             ${hasCode ? 'target="_blank" rel="noreferrer"' : ""}>
            Code
          </a>
        </div>
      </div>
    </article>`;
  }).join("");

  initTilt(".proj-card");
})();

// ═══════════════════════════════════════════
// RENDER TIMELINE
// ═══════════════════════════════════════════
(function renderTimeline() {
  const tl = document.getElementById("timeline");
  if (!tl) return;
  tl.innerHTML = TIMELINE.map(item => `
    <div class="tl-item">
      <span class="tl-dot"></span>
      <p class="tl-period">${item.period}</p>
      <h3>${item.title} — ${item.company} <span class="tl-badge">${item.badge}</span></h3>
      <p>${item.desc}</p>
    </div>
  `).join("");
})();

// ═══════════════════════════════════════════
// RENDER SKILL PROFICIENCY BARS
// ═══════════════════════════════════════════
function animateSkillBars() {
  document.querySelectorAll(".skill-progress-fill").forEach(bar => {
    bar.style.width = bar.dataset.pct + "%";
  });
}

// Trigger bar animation when skills section is visible
const skillsIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(animateSkillBars, 200);
      skillsIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const skillsSection = document.getElementById("skills");
if (skillsSection) skillsIO.observe(skillsSection);

// ═══════════════════════════════════════════
// 3D CARD TILT
// ═══════════════════════════════════════════
function initTilt(selector) {
  const cards = document.querySelectorAll(selector);
  const MAX = 10;
  cards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const r  = card.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform = `perspective(900px) rotateX(${-dy * MAX}deg) rotateY(${dx * MAX}deg) scale3d(1.02,1.02,1.02)`;
      card.style.transition = "transform 0.08s linear";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
    });
  });
}
initTilt("[data-tilt]");

// ═══════════════════════════════════════════
// TYPEWRITER
// ═══════════════════════════════════════════
(function initTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;
  const lines = [
    "// Turning ideas into real-world apps",
    "// DSA & Algorithms enthusiast",
    "// Full Stack Developer in progress",
    "// Building clean, efficient code ✦"
  ];
  let li = 0, ci = 0, del = false;
  function tick() {
    const line = lines[li];
    if (!del) {
      el.textContent = line.slice(0, ++ci);
      if (ci === line.length) { del = true; return setTimeout(tick, 2000); }
      setTimeout(tick, 58);
    } else {
      el.textContent = line.slice(0, --ci);
      if (ci === 0) { del = false; li = (li + 1) % lines.length; return setTimeout(tick, 320); }
      setTimeout(tick, 32);
    }
  }
  tick();
})();

// ═══════════════════════════════════════════
// INTERSECTION OBSERVER — REVEAL + COUNTERS
// ═══════════════════════════════════════════
(function initObservers() {
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealIO.unobserve(entry.target);
    });
  }, { threshold: 0.09 });
  document.querySelectorAll(".reveal, .reveal-section").forEach(el => revealIO.observe(el));

  // Counter animation with easing
  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;
    const duration = 1600;
    const startTime = performance.now();
    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll(".stat-num[data-target]").forEach(animateCount);
      counterIO.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  const statsCol = document.querySelector(".stats-col");
  if (statsCol) counterIO.observe(statsCol);
})();

// ═══════════════════════════════════════════
// ACTIVE NAV HIGHLIGHT
// ═══════════════════════════════════════════
(function initNavHighlight() {
  const links = document.querySelectorAll(".nav-link");
  const ids   = ["about", "projects", "skills", "achievements", "experience", "contact"];
  function update() {
    const offset = 140;
    let currentId = ids[0];

    ids.forEach(id => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = id;
      }
    });

    links.forEach(l => {
      const href = l.getAttribute("href");
      l.classList.toggle("active", href === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

// ═══════════════════════════════════════════
// STICKY NAV + BACK TO TOP
// ═══════════════════════════════════════════
(function initScrollEffects() {
  const nav     = document.getElementById("top-nav");
  const backTop = document.getElementById("back-top");
  window.addEventListener("scroll", () => {
    if (nav) nav.style.boxShadow = window.scrollY > 60 ? "0 4px 36px rgba(0,0,0,0.35)" : "none";
    if (backTop) backTop.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });
  if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();

// ═══════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════
(function initTheme() {
  const btn  = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  if (!btn) return;
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    if (icon) icon.textContent = theme === "light" ? "☽" : "☀";
    localStorage.setItem("portfolio-theme", theme);
  }
  applyTheme(localStorage.getItem("portfolio-theme") || "dark");
  btn.addEventListener("click", () => {
    applyTheme(document.body.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
})();

// ═══════════════════════════════════════════
// MAGNETIC BUTTONS
// ═══════════════════════════════════════════
(function initMagnetic() {
  document.querySelectorAll("[data-magnetic]").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r  = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) * 0.22;
      const dy = (e.clientY - r.top  - r.height / 2) * 0.22;
      el.style.transform = `translate(${dx}px,${dy}px) translateY(-2px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
})();

// ═══════════════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════════════
(function initForm() {
  const form   = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name  = document.getElementById("name-input").value.trim();
    const email = document.getElementById("email-input").value.trim();
    const msg   = document.getElementById("message").value.trim();
    const re    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !msg) {
      status.textContent = "// Please fill in all required fields.";
      status.className   = "form-msg err";
      return;
    }
    if (!re.test(email)) {
      status.textContent = "// Please enter a valid email address.";
      status.className   = "form-msg err";
      return;
    }

    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.querySelector("span").textContent = "Sending…";
    status.textContent = "";

    setTimeout(() => {
      status.textContent = "✓ Message sent! I'll reply within 24 hours.";
      status.className   = "form-msg ok";
      form.reset();
      btn.disabled = false;
      btn.querySelector("span").textContent = "Send Message";
    }, 1000);
  });
})();