/* ==========================================================================
   FACULTY OF ARTS — KBP COLLEGE VASHI (AUTONOMOUS)
   Living Motion Engine & Interactive Experience System
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCampusClock();
  initDegreeCompass();
  initCardPhysics();
  initAmbientCanvas();
});

/* --------------------------------------------------------------------------
   1. Live Campus Time (Indian Standard Time / Asia/Kolkata)
   -------------------------------------------------------------------------- */
function initCampusClock() {
  const clockElement = document.getElementById("campus-clock");
  if (!clockElement) return;

  function updateTime() {
    const options = {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    };
    const istTime = new Intl.DateTimeFormat("en-IN", options).format(new Date());
    clockElement.textContent = `Vashi, Navi Mumbai • ${istTime} IST`;
  }

  updateTime();
  setInterval(updateTime, 1000);
}

/* --------------------------------------------------------------------------
   2. Invented Feature: The Autonomous Degree & Career Compass
   -------------------------------------------------------------------------- */
const pathwaysData = {
  upsc: {
    badge: "Civil Services & Governance Track",
    title: "Public Administration, Civil Policy & Leadership",
    major: "History, Politics & Modern Institutions",
    minor: "Geography, Demographics & Regional Planning",
    sec: "Constitutional Law, Ethics & Public Data Analysis",
    careers: "UPSC / MPSC Aspirants, Policy Think Tanks, Administrative Officers, Legislative Staff"
  },
  therapy: {
    badge: "Mental Health & Behavioral Sciences Track",
    title: "Cognitive Well-being, Counseling & Psychometrics",
    major: "Psychology & Behavioral Science",
    minor: "English Literature & Narrative Therapy",
    sec: "Psychological Testing, Adolescent Counseling & Practicum",
    careers: "Licensed Clinical Psychologist, School Counselor, Talent Management (HR), Mental Health Advocate"
  },
  media: {
    badge: "Media, Publishing & Creative Direction Track",
    title: "Investigative Journalism, Literature & Digital Rhetoric",
    major: "English Literature & Cultural Criticism",
    minor: "Marathi / Hindi Media Communication",
    sec: "Digital Copywriting, Podcast Production & Screenwriting",
    careers: "Print & Broadcast Journalist, Creative Director, Communications Strategist, Cultural Critic"
  },
  policy: {
    badge: "Economic Analytics & Financial Research Track",
    title: "Macroeconomic Systems, Development & Quantitative Policy",
    major: "Economics & Public Policy Analysis",
    minor: "Geoinformatics & Spatial Statistics (GIS)",
    sec: "Econometric Modeling, Survey Methodology & Python for Social Science",
    careers: "Development Economist, Banking & Financial Risk Analyst, Urban Policy Advisor, Market Researcher"
  },
  heritage: {
    badge: "Archival, Museology & Historical Preservation Track",
    title: "Civilizational History, Museology & Regional Heritage",
    major: "History, Archaeology & Conservation",
    minor: "Marathi Bhasha, Folkloristics & Manuscriptology",
    sec: "Archival Preservation, Museum Management & Cultural Tourism",
    careers: "Heritage Conservator, Cultural Affairs Officer, Academic Researcher, Museum Curator"
  }
};

function initDegreeCompass() {
  const tabs = document.querySelectorAll(".compass-tab");
  const badgeEl = document.getElementById("path-badge");
  const titleEl = document.getElementById("path-title");
  const majorEl = document.getElementById("path-major");
  const minorEl = document.getElementById("path-minor");
  const secEl = document.getElementById("path-sec");
  const careersEl = document.getElementById("path-careers");
  const displayBox = document.getElementById("compass-output");

  if (!tabs.length || !titleEl) return;

  function renderPath(pathKey) {
    const data = pathwaysData[pathKey];
    if (!data) return;

    // Subtle fade transition
    if (displayBox) {
      displayBox.style.opacity = "0.4";
      displayBox.style.transform = "translateY(4px)";
      displayBox.style.transition = "opacity 0.2s ease, transform 0.2s ease";
    }

    setTimeout(() => {
      badgeEl.textContent = data.badge;
      titleEl.textContent = data.title;
      majorEl.textContent = data.major;
      minorEl.textContent = data.minor;
      secEl.textContent = data.sec;
      careersEl.textContent = data.careers;

      if (displayBox) {
        displayBox.style.opacity = "1";
        displayBox.style.transform = "translateY(0)";
      }
    }, 150);
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const pathKey = tab.dataset.path;
      renderPath(pathKey);
    });
  });

  // Render initial tab on load
  renderPath("upsc");
}

/* --------------------------------------------------------------------------
   3. Tactile 3D Card Physics on Hover (Discipline & Faculty Cards)
   -------------------------------------------------------------------------- */
function initCardPhysics() {
  // Check if reduced motion is requested
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const interactiveCards = document.querySelectorAll(".discipline-card, .faculty-card");

  interactiveCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      card.style.transition = "transform 0.4s ease";
    });

    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.1s ease-out";
    });
  });
}

/* --------------------------------------------------------------------------
   4. Ambient Living Canvas (Organic Warm Motes & Ink Whispers)
   -------------------------------------------------------------------------- */
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;

  // Don't run intensive loops if user prefers reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];
  let animationFrameId;
  let isTabVisible = true;

  // Mouse coordinates with smoothing
  let mouse = { x: null, y: null, targetX: null, targetY: null };

  const particleCount = 42; // Light, graceful count for continuous 60 FPS performance

  function resizeCanvas() {
    // Cap pixel ratio at 2 for mobile and 4k display performance
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }

  class Mote {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 15;
      this.size = Math.random() * 2.2 + 0.8;
      this.baseSpeedY = Math.random() * 0.35 + 0.15;
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.opacity = Math.random() * 0.4 + 0.15;
      this.color = Math.random() > 0.6 ? "184, 71, 53" : "194, 139, 56"; // Terracotta & Gold warmth
    }

    update() {
      this.y -= this.baseSpeedY;
      this.x += this.speedX;

      // Soft inertia toward mouse if nearby
      if (mouse.x !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          const force = (180 - dist) / 180;
          this.x += (dx / dist) * force * 0.35;
          this.y += (dy / dist) * force * 0.35;
        }
      }

      // Re-cycle when rising above viewport
      if (this.y < -10 || this.x < -10 || this.x > width + 10) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  function init() {
    resizeCanvas();
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Mote());
    }
  }

  function render() {
    if (!isTabVisible) return;

    ctx.clearRect(0, 0, width, height);

    // Soft mouse position interpolation
    if (mouse.targetX !== null) {
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationFrameId = requestAnimationFrame(render);
  }

  // Event Listeners
  window.addEventListener("resize", () => {
    resizeCanvas();
  });

  window.addEventListener("mousemove", (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.targetX = null;
    mouse.targetY = null;
    mouse.x = null;
    mouse.y = null;
  });

  // Pause loop when tab is hidden to preserve battery and GPU
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      isTabVisible = false;
      cancelAnimationFrame(animationFrameId);
    } else {
      isTabVisible = true;
      animationFrameId = requestAnimationFrame(render);
    }
  });

  init();
  render();
}
