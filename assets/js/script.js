'use strict';

/**
 * Element toggle function helper
 */
const elementToggleActive = function (elem) { elem.classList.toggle("active"); }


/**
 * Sidebar functionality for mobile
 */
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// Toggle sidebar on mobile when button clicked
if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleActive(sidebar);
  });
}


/**
 * Projects Filtering functionality
 */
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
let activeFilterCategory = "all projects";

// Toggle filter dropdown menu on mobile
if (select) {
  select.addEventListener("click", function () {
    elementToggleActive(this);
  });
}

// Function to filter projects by category (queries live DOM so added/edited cards work)
const filterFunc = function (selectedValue) {
  activeFilterCategory = selectedValue || "all projects";
  const normSelectedValue = activeFilterCategory.toLowerCase().trim();
  const filterItems = document.querySelectorAll("[data-filter-item]");

  for (let i = 0; i < filterItems.length; i++) {
    const itemCategory = (filterItems[i].dataset.category || "").toLowerCase().trim();

    if (normSelectedValue === "all projects" || normSelectedValue === "all" || normSelectedValue === itemCategory) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
};

// Filter click handler for mobile dropdown items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    let clickedValue = this.innerText;
    if (selectValue) selectValue.innerText = clickedValue;
    if (select) select.classList.remove("active");
    filterFunc(clickedValue);
  });
}

// Filter click handler for desktop tabs
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    let clickedValue = this.innerText;
    if (selectValue) selectValue.innerText = clickedValue;
    
    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

    filterFunc(clickedValue);
  });
}


/**
 * Contact Form validation and interactive state handling
 */
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// Enable submit button only if form is fully valid
if (form && formInputs && formBtn) {
  for (let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  }

  // Handle form submission
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    
    // Create a temporary success feedback element
    const btnText = formBtn.querySelector("span");
    const originalText = btnText.innerText;
    
    btnText.innerText = "Message Sent! ✓";
    formBtn.style.background = "linear-gradient(135deg, #10B981 0%, #059669 100%)"; // Emerald green success color
    formBtn.style.boxShadow = "0 0 15px rgba(16, 185, 129, 0.4)";
    
    // Reset form fields
    form.reset();
    formBtn.setAttribute("disabled", "");

    // Restore button after 3 seconds
    setTimeout(function() {
      btnText.innerText = originalText;
      formBtn.style.background = ""; // reverts to CSS file styles
      formBtn.style.boxShadow = "";
    }, 3000);
  });
}


/**
 * Page Tab Switching Navigation functionality
 */
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const targetPage = this.dataset.navLink.toLowerCase().trim();

    // Toggle active tab content
    for (let j = 0; j < pages.length; j++) {
      const pageName = pages[j].dataset.page.toLowerCase().trim();
      if (targetPage === pageName) {
        pages[j].classList.add("active");
        navigationLinks[j].classList.add("active");
        // Scroll smoothly back to top of page content on tab switch
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      } else {
        pages[j].classList.remove("active");
        navigationLinks[j].classList.remove("active");
      }
    }
  });
}


/**
 * Comprehensive Project Qualification Details Dataset
 */
const PROJECTS_DATA = {
  "interviewforge": {
    title: "InterviewForge",
    category: "Machine Learning & AI",
    status: "Active",
    role: "AI & Full Stack Developer • 2025",
    overview: "InterviewForge is an AI-powered interview preparation platform designed to help students and job seekers practice for technical and behavioral interviews. It generates personalized interview questions based on job roles, simulates realistic interview sessions, and provides structured AI-driven feedback and answer readiness scoring.",
    qualifications: [
      "Engineered role-specific AI prompt pipelines to dynamically generate tailored technical, behavioral, and algorithmic interview questions.",
      "Built an automated evaluation engine analyzing user answers for clarity, technical depth, and actionable improvement recommendations.",
      "Designed a responsive and accessible user interface for seamless session simulation and history tracking.",
      "Integrated secure API communication flows with low-latency response streaming for real-time practice."
    ],
    techStack: ["Python", "AI/LLM APIs", "Web Technologies", "JavaScript", "HTML5", "CSS3"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  },

  "research-agent": {
    title: "Research Agent",
    category: "Machine Learning & AI",
    status: "Completed",
    role: "AI & Python Developer • 2025",
    overview: "An AI-powered autonomous research assistant designed to help users explore complex subjects, discover relevant information, and synthesize comprehensive, structured research responses through conversational AI workflows.",
    qualifications: [
      "Integrated AI/LLM APIs with information retrieval mechanisms to automate knowledge synthesis and topic exploration.",
      "Architected structured distillation workflows that transform multi-source findings into concise, readable briefs.",
      "Implemented a dynamic conversational interface for interactive multi-turn exploration and query refinement.",
      "Built error-handling routines for reliable query resolution and high response quality."
    ],
    techStack: ["Python", "AI/LLM APIs", "Web Technologies", "NLP", "JSON/REST"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  },

  "amazon-clone": {
    title: "Amazon Clone",
    category: "Web Development",
    status: "Completed",
    role: "Frontend Developer • 2025",
    overview: "A responsive e-commerce web application inspired by Amazon, built to practice modern web development and user interface design principles. The project includes rich product listings, multi-level navigation, shopping layouts, and seamless responsiveness across devices.",
    qualifications: [
      "Constructed a high-fidelity Amazon-inspired layout featuring category banners, product grids, and header search navigation.",
      "Implemented client-side interactivity including cart state updates, dynamic pricing calculations, and responsive menus.",
      "Optimized mobile-first CSS architecture with fluid typography, responsive flexbox, and CSS grid layouts.",
      "Ensured clean semantic HTML5 markup and cross-browser consistency."
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  },

  "nosy-neighbor": {
    title: "Nosy Neighbor (Smart Security)",
    category: "Web Development",
    status: "Completed",
    role: "Lead Developer • 2025",
    overview: "A smart home security and surveillance monitor designed to detect anomalies, capture camera feeds in real-time, stream video with low latency, and trigger instant safety notifications.",
    qualifications: [
      "Implemented computer vision motion detection algorithms to identify visual anomalies in live feeds.",
      "Configured video streaming pipeline with low latency for continuous surveillance.",
      "Integrated automated security alert dispatching and snapshot logging upon trigger events.",
      "Engineered a responsive dashboard interface for monitoring feeds across viewports."
    ],
    techStack: ["Python", "Flask", "OpenCV", "WebSockets", "HTML5", "CSS3"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  },

  "jarvis": {
    title: "Jarvis (Virtual Assistant)",
    category: "Machine Learning & AI",
    status: "Completed",
    role: "AI & Python Developer • 2024 - 2025",
    overview: "A Python voice assistant that automates local operations, runs web searches, and processes desktop instructions hands-free through speech recognition and voice synthesis.",
    qualifications: [
      "Built natural speech-to-text processing for accurate command interpretation and speech feedback.",
      "Automated system operations including launching applications, executing file commands, and opening web URLs.",
      "Integrated dynamic query routing for quick Wikipedia, web search, and calculation answers.",
      "Created modular command handler structure to easily register new voice skills."
    ],
    techStack: ["Python", "SpeechRecognition", "Pyttsx3", "OS Automation"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  },

  "ai-chatbot": {
    title: "AI Chatbot",
    category: "Machine Learning & AI",
    status: "Completed",
    role: "ML Developer • 2025",
    overview: "An intelligent conversational chatbot trained to comprehend user intentions, classify input queries, and generate dynamic responses in real-time.",
    qualifications: [
      "Constructed NLP text processing pipeline for intent recognition and query classification.",
      "Implemented lightweight response dispatching with fast inference time.",
      "Built fallback handlers to gracefully handle ambiguous or unrecognized inputs.",
      "Embedded into an interactive web chat widget for user engagement."
    ],
    techStack: ["Python", "NLP", "Scikit-Learn", "Flask", "JavaScript"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  },

  "iot-water-sensor": {
    title: "IoT Based Water Sensor",
    category: "IoT / Hardware",
    status: "Completed",
    role: "IoT & Hardware Developer • 2024",
    overview: "An automated IoT device measuring water reservoir levels and transmitting live telemetry metrics to prevent overflow and conserve resources.",
    qualifications: [
      "Calibrated ultrasonic distance sensors for accurate water volume percentage calculations.",
      "Implemented threshold-triggered alerts and safety alarms when reservoir levels cross safe limits.",
      "Streamed live sensor metrics to cloud IoT endpoints for remote monitoring.",
      "Engineered reliable microcontroller firmware for continuous hardware uptime."
    ],
    techStack: ["C / C++", "Arduino / ESP32", "Ultrasonic Sensors", "IoT Cloud"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  },

  "snake-water-gun": {
    title: "Snake Water Gun Game",
    category: "Python Apps & Games",
    status: "Completed",
    role: "Python Developer • 2024",
    overview: "A simple interactive game based on the classic Snake-Water-Gun concept. The project implements core game logic, user input handling, random computer choices, and result calculations with engaging user feedback.",
    qualifications: [
      "Engineered clean conditional game logic and random selection algorithms in Python.",
      "Implemented user input validation, round score tracking, and end-of-game summary statistics.",
      "Structured reusable function modules for game loops, win/loss evaluation, and replay choices.",
      "Designed clear and interactive feedback prompts for enjoyable gameplay sessions."
    ],
    techStack: ["Python", "Game Logic", "CLI / GUI", "Random Algorithms"],
    githubUrl: "https://github.com/akhileshyadav117",
    liveUrl: "https://github.com/akhileshyadav117"
  }
};


/**
 * Project Qualification Modal Interactive Controller
 */
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalStatus = document.querySelector("[data-modal-status]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalRole = document.querySelector("[data-modal-role]");
const modalBanner = document.querySelector("[data-modal-banner]");
const modalOverview = document.querySelector("[data-modal-overview]");
const modalQualifications = document.querySelector("[data-modal-qualifications]");
const modalTech = document.querySelector("[data-modal-tech]");
const modalLive = document.querySelector("[data-modal-live]");
const modalGithub = document.querySelector("[data-modal-github]");

const openProjectModal = function (projectId) {
  const project = PROJECTS_DATA[projectId];
  if (!project || !modalContainer) return;

  // Set Modal Details
  if (modalTitle) modalTitle.innerText = project.title;
  if (modalCategory) modalCategory.innerText = project.category;
  
  if (modalStatus) {
    const statusText = project.status || "Completed";
    const isCompleted = statusText.toLowerCase() === "completed";
    const isLive = statusText.toLowerCase() === "live";
    const iconName = isCompleted ? "checkmark-circle" : (isLive ? "globe-outline" : "sync-outline");
    modalStatus.innerHTML = `<ion-icon name="${iconName}"></ion-icon> <span>${escapeHTML(statusText)}</span>`;
  }

  if (modalRole) modalRole.innerText = project.role || "";
  if (modalOverview) modalOverview.innerText = project.overview || "";

  // Copy or render banner SVG from corresponding project card
  if (modalBanner) {
    const projectCard = document.querySelector(`.project-item[data-project-id="${projectId}"]`);
    if (projectCard) {
      const svgThumb = projectCard.querySelector(".project-svg-thumb");
      if (svgThumb) {
        modalBanner.innerHTML = svgThumb.outerHTML;
      }
    }
  }

  // Populate Qualifications Bullet Points
  if (modalQualifications) {
    modalQualifications.innerHTML = "";
    (project.qualifications || []).forEach(function (qual) {
      const item = document.createElement("div");
      item.className = "modal-qualification-item";
      const icon = document.createElement("ion-icon");
      icon.setAttribute("name", "checkmark-done-circle-outline");
      const span = document.createElement("span");
      span.innerText = qual;
      item.appendChild(icon);
      item.appendChild(span);
      modalQualifications.appendChild(item);
    });
  }

  // Populate Tech Stack Badges
  if (modalTech) {
    modalTech.innerHTML = "";
    project.techStack.forEach(function (tech) {
      const pill = document.createElement("span");
      pill.className = "modal-tech-pill";
      pill.innerText = tech;
      modalTech.appendChild(pill);
    });
  }

  // Set Links
  if (modalLive) {
    modalLive.href = project.liveUrl || "https://github.com/akhileshyadav117";
  }
  if (modalGithub) {
    modalGithub.href = project.githubUrl || "https://github.com/akhileshyadav117";
  }

  // Open Modal
  modalContainer.classList.add("active");
  document.body.style.overflow = "hidden";
};

const closeProjectModal = function () {
  if (modalContainer) {
    modalContainer.classList.remove("active");
    document.body.style.overflow = "";
  }
};

// Event listener for opening modal on triggers
document.addEventListener("click", function (e) {
  const trigger = e.target.closest("[data-modal-trigger]");
  if (trigger) {
    const projectId = trigger.dataset.modalTrigger;
    if (projectId) {
      e.preventDefault();
      openProjectModal(projectId);
    }
  }
});

// Close button click
if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", closeProjectModal);
}

// Click outside modal box on backdrop overlay
if (modalContainer) {
  modalContainer.addEventListener("click", function (e) {
    if (e.target === modalContainer) {
      closeProjectModal();
    }
  });
}

// Close on Escape key press
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    if (modalContainer && modalContainer.classList.contains("active")) {
      closeProjectModal();
    }
    if (skillModal && skillModal.classList.contains("active")) {
      closeCmsModal(skillModal);
    }
    if (projectCreatorModal && projectCreatorModal.classList.contains("active")) {
      closeCmsModal(projectCreatorModal);
    }
    if (cmsDashboardModal && cmsDashboardModal.classList.contains("active")) {
      closeCmsModal(cmsDashboardModal);
    }
    if (cmsLoginModal && cmsLoginModal.classList.contains("active")) {
      closeCmsModal(cmsLoginModal);
    }
  }
});


/**
 * Owner-Protected Developer CMS & Dynamic Storage Controller
 * Secret Triggers: Ctrl+Shift+A (Cmd+Shift+A), ?cms=1, or 5 rapid clicks on avatar
 */
const CMS_AUTH_CONFIG = {
  SALT: "akhilesh-portfolio-cms-v1",
  // Generate your SHA-256 hash locally using cms-hash-helper.html and paste the 64-char hex hash below:
  PASSWORD_HASH: "bfe9831d7c55dec006e613013fea44c90beab7796e8889e68d1c06c3338e4ee3"
};

const SESSION_KEYS = {
  UNLOCKED_HASH: "akhilesh_cms_unlocked_hash",
  FAILED_ATTEMPTS: "akhilesh_cms_failed_attempts",
  LOCKOUT_UNTIL: "akhilesh_cms_lockout_until"
};

const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30000;

const STORAGE_KEYS = {
  SKILLS: "akhilesh_custom_skills",
  EDITED_SKILLS: "akhilesh_edited_skills",
  DELETED_SKILLS: "akhilesh_deleted_skills",
  PROJECTS: "akhilesh_custom_projects",
  EDITED_PROJECTS: "akhilesh_edited_projects",
  DELETED_PROJECTS: "akhilesh_deleted_projects"
};

// Helper: Escape HTML string
const escapeHTML = function (str) {
  if (!str) return "";
  return String(str).replace(/[&<>'"]/g, function (tag) {
    return ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag);
  });
};

// Safe JSON read/write helpers
const readStorageJSON = function (key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
};

const writeStorageJSON = function (key, value) {
  localStorage.setItem(key, JSON.stringify(value));
};

// Pure-JS SHA-256 fallback (used only if crypto.subtle is unavailable on non-HTTPS LAN URLs)
const sha256Fallback = function (ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = "";
  const words = [];
  const asciiBitLength = ascii.length * 8;
  const hash = (sha256Fallback.h = sha256Fallback.h || []);
  const k = (sha256Fallback.k = sha256Fallback.k || []);
  let primeCounter = k.length;
  const isComposite = {};

  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  const h = hash.slice(0);
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, (j += 16));
    const oldHash = h.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = h[0], e = h[4];
      const temp1 = h[7]
        + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & h[5]) ^ (~e & h[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (
          w[i - 16]
          + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
          + w[i - 7]
          + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
        ) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
        + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
      h.unshift((temp1 + temp2) | 0);
      h[4] = (h[4] + temp1) | 0;
      h.pop();
    }
    for (let i = 0; i < 8; i++) h[i] = (h[i] + oldHash[i]) | 0;
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (h[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
};

const sha256Hex = async function (text) {
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const digest = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // UTF-8 encode for fallback
  const utf8 = unescape(encodeURIComponent(text));
  return sha256Fallback(utf8);
};

// Authentication State Helpers
const isCmsConfigured = function () {
  return typeof CMS_AUTH_CONFIG.PASSWORD_HASH === "string" &&
    /^[a-f0-9]{64}$/i.test(CMS_AUTH_CONFIG.PASSWORD_HASH.trim());
};

const isCmsUnlocked = function () {
  if (!isCmsConfigured()) return false;
  const expected = CMS_AUTH_CONFIG.PASSWORD_HASH.trim().toLowerCase();
  return sessionStorage.getItem(SESSION_KEYS.UNLOCKED_HASH) === expected;
};

const syncCmsUnlockBodyClass = function () {
  if (isCmsUnlocked()) {
    document.body.classList.add("cms-unlocked");
  } else {
    document.body.classList.remove("cms-unlocked");
  }
};

// Helper: Show toast notification
const showToast = function (msg) {
  const toast = document.getElementById("cms-toast");
  const toastMsg = document.getElementById("cms-toast-msg");
  if (!toast) return;
  if (toastMsg) toastMsg.innerText = msg;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 3500);
};

// Modals management
const skillModal = document.getElementById("modal-add-skill");
const projectCreatorModal = document.getElementById("modal-add-project");
const cmsDashboardModal = document.getElementById("modal-cms-dashboard");
const cmsLoginModal = document.getElementById("modal-cms-login");

const openCmsModal = function (modalElem, skipAuthCheck) {
  if (!modalElem) return;
  if (!skipAuthCheck && !isCmsUnlocked()) {
    openCmsLoginModal();
    return;
  }
  modalElem.classList.add("active");
  document.body.style.overflow = "hidden";
  if (modalElem === cmsDashboardModal) {
    updateCmsExportPreview();
  }
};

const closeCmsModal = function (modalElem) {
  if (!modalElem) return;
  modalElem.classList.remove("active");
  document.body.style.overflow = "";
};

const closeAllCmsModals = function () {
  [skillModal, projectCreatorModal, cmsDashboardModal, cmsLoginModal].forEach(closeCmsModal);
};

const setLoginAlert = function (msg) {
  const alertBox = document.getElementById("cms-login-alert");
  if (!alertBox) return;
  if (!msg) {
    alertBox.hidden = true;
    alertBox.innerText = "";
  } else {
    alertBox.hidden = false;
    alertBox.innerText = msg;
  }
};

const openCmsLoginModal = function () {
  if (isCmsUnlocked()) {
    openCmsModal(cmsDashboardModal);
    return;
  }
  setLoginAlert("");
  const pwInput = document.getElementById("cms-password-input");
  if (pwInput) {
    pwInput.value = "";
    pwInput.type = "password";
  }
  if (!isCmsConfigured()) {
    setLoginAlert("CMS password is not configured yet. Open cms-hash-helper.html locally to generate your SHA-256 hash and paste it into CMS_AUTH_CONFIG.PASSWORD_HASH in assets/js/script.js.");
  }
  openCmsModal(cmsLoginModal, true);
  if (pwInput) {
    setTimeout(function () { pwInput.focus(); }, 100);
  }
};

const lockCmsMode = function () {
  sessionStorage.removeItem(SESSION_KEYS.UNLOCKED_HASH);
  syncCmsUnlockBodyClass();
  closeAllCmsModals();
  showToast("CMS Mode locked.");
};

// Secret Trigger 1: Keyboard shortcut Ctrl+Shift+A (or Cmd+Shift+A)
document.addEventListener("keydown", function (e) {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key && e.key.toLowerCase() === "a") {
    e.preventDefault();
    if (isCmsUnlocked()) {
      openCmsModal(cmsDashboardModal);
    } else {
      openCmsLoginModal();
    }
  }
});

// Secret Trigger 2: 5 rapid clicks on sidebar avatar (helpful on mobile)
const avatarBoxTrigger = document.querySelector(".avatar-box");
if (avatarBoxTrigger) {
  let avatarClicks = 0;
  let avatarTimer = null;
  avatarBoxTrigger.addEventListener("click", function () {
    avatarClicks += 1;
    clearTimeout(avatarTimer);
    avatarTimer = setTimeout(function () { avatarClicks = 0; }, 2500);
    if (avatarClicks >= 5) {
      avatarClicks = 0;
      clearTimeout(avatarTimer);
      if (isCmsUnlocked()) {
        openCmsModal(cmsDashboardModal);
      } else {
        openCmsLoginModal();
      }
    }
  });
}

// Secret Trigger 3: ?cms=1 or ?admin=1 URL query parameter (opens password prompt only)
const checkUrlCmsTrigger = function () {
  const params = new URLSearchParams(window.location.search);
  if (params.get("cms") === "1" || params.get("admin") === "1") {
    if (isCmsUnlocked()) {
      openCmsModal(cmsDashboardModal);
    } else {
      openCmsLoginModal();
    }
  }
};

// Login modal password visibility toggle
const btnToggleCmsPassword = document.getElementById("btn-toggle-cms-password");
if (btnToggleCmsPassword) {
  btnToggleCmsPassword.addEventListener("click", function () {
    const pwInput = document.getElementById("cms-password-input");
    if (!pwInput) return;
    const isHidden = pwInput.type === "password";
    pwInput.type = isHidden ? "text" : "password";
    const icon = this.querySelector("ion-icon");
    if (icon) icon.setAttribute("name", isHidden ? "eye-off-outline" : "eye-outline");
  });
}

// Login form submission with SHA-256 check + brute-force cooldown
const formCmsLogin = document.getElementById("form-cms-login");
if (formCmsLogin) {
  formCmsLogin.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!isCmsConfigured()) {
      setLoginAlert("CMS password hash is not set yet. Generate your hash in cms-hash-helper.html and add it to assets/js/script.js.");
      return;
    }

    const now = Date.now();
    const lockoutUntil = parseInt(sessionStorage.getItem(SESSION_KEYS.LOCKOUT_UNTIL) || "0", 10);
    if (lockoutUntil > now) {
      const secs = Math.ceil((lockoutUntil - now) / 1000);
      setLoginAlert(`Too many failed attempts. Try again in ${secs}s.`);
      return;
    }

    const pwInput = document.getElementById("cms-password-input");
    const password = pwInput ? pwInput.value : "";
    if (!password) return;

    const computedHash = (await sha256Hex(`${CMS_AUTH_CONFIG.SALT}:${password}`)).toLowerCase();
    const expectedHash = CMS_AUTH_CONFIG.PASSWORD_HASH.trim().toLowerCase();

    if (computedHash === expectedHash) {
      sessionStorage.removeItem(SESSION_KEYS.FAILED_ATTEMPTS);
      sessionStorage.removeItem(SESSION_KEYS.LOCKOUT_UNTIL);
      sessionStorage.setItem(SESSION_KEYS.UNLOCKED_HASH, expectedHash);
      syncCmsUnlockBodyClass();
      setLoginAlert("");
      formCmsLogin.reset();
      closeCmsModal(cmsLoginModal);
      showToast("Owner verified! CMS editing unlocked.");
      openCmsModal(cmsDashboardModal);
    } else {
      const attempts = parseInt(sessionStorage.getItem(SESSION_KEYS.FAILED_ATTEMPTS) || "0", 10) + 1;
      sessionStorage.setItem(SESSION_KEYS.FAILED_ATTEMPTS, String(attempts));
      if (attempts >= MAX_LOGIN_ATTEMPTS) {
        sessionStorage.setItem(SESSION_KEYS.LOCKOUT_UNTIL, String(Date.now() + LOCKOUT_DURATION_MS));
        sessionStorage.setItem(SESSION_KEYS.FAILED_ATTEMPTS, "0");
        setLoginAlert("Incorrect password. Too many attempts — locked for 30 seconds.");
      } else {
        setLoginAlert(`Incorrect password. (${MAX_LOGIN_ATTEMPTS - attempts} attempts remaining)`);
      }
      if (pwInput) {
        pwInput.value = "";
        pwInput.focus();
      }
    }
  });
}

// Skill Modal mode helpers (Add vs Edit)
const resetSkillModalForm = function () {
  const form = document.getElementById("form-add-skill");
  if (form) form.reset();
  const editId = document.getElementById("skill-edit-id");
  if (editId) editId.value = "";
  const titleEl = document.getElementById("skill-modal-title");
  if (titleEl) titleEl.innerText = "Add New Skill";
  const subEl = document.getElementById("skill-modal-subtitle");
  if (subEl) subEl.innerText = "Add a technical skill with a proficiency progress bar";
  const submitLabel = document.getElementById("skill-submit-label");
  if (submitLabel) submitLabel.innerText = "Save Skill Live";
  const valDisplay = document.getElementById("skill-val-display");
  if (valDisplay) valDisplay.innerText = "90%";
};

// Project Modal mode helpers (Add vs Edit)
const resetProjectModalForm = function () {
  const form = document.getElementById("form-add-project");
  if (form) form.reset();
  const editId = document.getElementById("proj-edit-id");
  if (editId) editId.value = "";
  const titleEl = document.getElementById("project-modal-title");
  if (titleEl) titleEl.innerText = "Add New Project";
  const subEl = document.getElementById("project-modal-subtitle");
  if (subEl) subEl.innerText = "Add a complete project with qualifications, tech tags & links";
  const submitLabel = document.getElementById("project-submit-label");
  if (submitLabel) submitLabel.innerText = "Save Project Live";
};

// Click handlers for CMS modals and per-item Edit/Delete actions
document.addEventListener("click", function (e) {
  if (e.target.closest("[data-cms-close-btn]")) {
    e.preventDefault();
    closeAllCmsModals();
    return;
  }

  if (e.target.closest("[data-cms-lock-btn]")) {
    e.preventDefault();
    if (isCmsUnlocked()) lockCmsMode();
    return;
  }

  if (e.target.closest("[data-open-skill-modal]")) {
    e.preventDefault();
    if (!isCmsUnlocked()) return openCmsLoginModal();
    resetSkillModalForm();
    closeCmsModal(cmsDashboardModal);
    openCmsModal(skillModal);
    return;
  }

  if (e.target.closest("[data-open-project-modal]")) {
    e.preventDefault();
    if (!isCmsUnlocked()) return openCmsLoginModal();
    resetProjectModalForm();
    closeCmsModal(cmsDashboardModal);
    openCmsModal(projectCreatorModal);
    return;
  }

  if (e.target.closest("[data-open-cms-login]")) {
    e.preventDefault();
    openCmsLoginModal();
    return;
  }

  if (e.target.closest("[data-open-cms-dashboard]")) {
    e.preventDefault();
    if (!isCmsUnlocked()) return openCmsLoginModal();
    openCmsModal(cmsDashboardModal);
    return;
  }

  const editSkillBtn = e.target.closest("[data-edit-skill-id]");
  if (editSkillBtn) {
    e.preventDefault();
    if (!isCmsUnlocked()) return openCmsLoginModal();
    openEditSkillModal(editSkillBtn.dataset.editSkillId);
    return;
  }

  const deleteSkillBtn = e.target.closest("[data-delete-skill-id]");
  if (deleteSkillBtn) {
    e.preventDefault();
    if (!isCmsUnlocked()) return openCmsLoginModal();
    deleteSkillById(deleteSkillBtn.dataset.deleteSkillId);
    return;
  }

  const editProjBtn = e.target.closest("[data-edit-project-id]");
  if (editProjBtn) {
    e.preventDefault();
    if (!isCmsUnlocked()) return openCmsLoginModal();
    openEditProjectModal(editProjBtn.dataset.editProjectId);
    return;
  }

  const deleteProjBtn = e.target.closest("[data-delete-project-id]");
  if (deleteProjBtn) {
    e.preventDefault();
    if (!isCmsUnlocked()) return openCmsLoginModal();
    deleteProjectById(deleteProjBtn.dataset.deleteProjectId);
  }
});

// Close CMS modals on overlay click
[skillModal, projectCreatorModal, cmsDashboardModal, cmsLoginModal].forEach(function (modal) {
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeCmsModal(modal);
      }
    });
  }
});

// Update range slider live display
const skillPercentInput = document.getElementById("skill-percent");
const skillValDisplay = document.getElementById("skill-val-display");
if (skillPercentInput && skillValDisplay) {
  skillPercentInput.addEventListener("input", function () {
    skillValDisplay.innerText = this.value + "%";
  });
}

// Parse skill values from an existing <li> element
const extractSkillFromElement = function (li) {
  const id = li.getAttribute("data-skill-id") || "";
  const h5 = li.querySelector("h5");
  const dataEl = li.querySelector("data");
  const rawTitle = h5 ? h5.innerText.trim() : "";
  const match = rawTitle.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  const name = match ? match[1].trim() : rawTitle;
  const status = match ? match[2].trim() : "Completed";
  const percent = dataEl ? (parseInt(dataEl.value || dataEl.innerText, 10) || 90) : 90;
  return { id, name, status, percent };
};

// Build/update skill <li> DOM with CMS edit/delete buttons (hidden unless cms-unlocked)
const applySkillToElement = function (li, skill) {
  li.setAttribute("data-skill-id", skill.id);
  li.innerHTML = `
    <div class="title-wrapper">
      <h5 class="h5">${escapeHTML(skill.name)} (${escapeHTML(skill.status || "Completed")})</h5>
      <div class="skill-item-right">
        <data value="${Number(skill.percent)}">${Number(skill.percent)}%</data>
        <div class="cms-item-actions cms-only">
          <button type="button" class="cms-item-btn cms-edit-btn" data-edit-skill-id="${escapeHTML(skill.id)}" title="Edit Skill">
            <ion-icon name="create-outline"></ion-icon>
          </button>
          <button type="button" class="cms-item-btn cms-delete-btn" data-delete-skill-id="${escapeHTML(skill.id)}" title="Delete Skill">
            <ion-icon name="trash-outline"></ion-icon>
          </button>
        </div>
      </div>
    </div>
    <div class="skill-progress-bg">
      <div class="skill-progress-fill" style="width: ${Number(skill.percent)}%;"></div>
    </div>
  `;
};

// Render dynamic skill item into UI
const renderSkillItem = function (skill) {
  const container = document.getElementById("skills-list-container");
  if (!container) return;
  let li = container.querySelector(`.skills-item[data-skill-id="${skill.id}"]`);
  if (!li) {
    li = document.createElement("li");
    li.className = "skills-item";
    container.appendChild(li);
  }
  applySkillToElement(li, skill);
};

// Open Skill Modal in Edit mode
const openEditSkillModal = function (skillId) {
  if (!isCmsUnlocked()) return;
  const li = document.querySelector(`.skills-item[data-skill-id="${skillId}"]`);
  if (!li) return;
  const skill = extractSkillFromElement(li);

  document.getElementById("skill-edit-id").value = skill.id;
  document.getElementById("skill-name").value = skill.name;
  document.getElementById("skill-status").value = skill.status;
  document.getElementById("skill-percent").value = skill.percent;
  if (skillValDisplay) skillValDisplay.innerText = skill.percent + "%";

  const titleEl = document.getElementById("skill-modal-title");
  if (titleEl) titleEl.innerText = "Edit Skill";
  const subEl = document.getElementById("skill-modal-subtitle");
  if (subEl) subEl.innerText = "Update skill name, status, or proficiency level";
  const submitLabel = document.getElementById("skill-submit-label");
  if (submitLabel) submitLabel.innerText = "Update Skill";

  openCmsModal(skillModal);
};

// Delete Skill (custom or built-in)
const deleteSkillById = function (skillId) {
  if (!isCmsUnlocked()) return;
  const li = document.querySelector(`.skills-item[data-skill-id="${skillId}"]`);
  const skillName = li ? extractSkillFromElement(li).name : "this skill";
  if (!confirm(`Delete "${skillName}"?`)) return;

  const customSkills = readStorageJSON(STORAGE_KEYS.SKILLS, []);
  const customIndex = customSkills.findIndex(s => s.id === skillId);

  if (customIndex !== -1) {
    customSkills.splice(customIndex, 1);
    writeStorageJSON(STORAGE_KEYS.SKILLS, customSkills);
  } else {
    const deletedSkills = readStorageJSON(STORAGE_KEYS.DELETED_SKILLS, []);
    if (!deletedSkills.includes(skillId)) {
      deletedSkills.push(skillId);
      writeStorageJSON(STORAGE_KEYS.DELETED_SKILLS, deletedSkills);
    }
    const editedSkills = readStorageJSON(STORAGE_KEYS.EDITED_SKILLS, {});
    if (editedSkills[skillId]) {
      delete editedSkills[skillId];
      writeStorageJSON(STORAGE_KEYS.EDITED_SKILLS, editedSkills);
    }
  }

  if (li) li.remove();
  updateCmsExportPreview();
  showToast(`Skill "${skillName}" removed.`);
};

// Attach CMS Edit/Delete bar to any project card
const attachProjectCmsActions = function (cardEl, projectId) {
  if (!cardEl) return;
  let bar = cardEl.querySelector(".project-cms-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.className = "cms-item-actions cms-only project-cms-bar";
    cardEl.appendChild(bar);
  }
  bar.innerHTML = `
    <button type="button" class="cms-item-btn cms-edit-btn" data-edit-project-id="${escapeHTML(projectId)}" title="Edit Project">
      <ion-icon name="create-outline"></ion-icon>
      <span>Edit</span>
    </button>
    <button type="button" class="cms-item-btn cms-delete-btn" data-delete-project-id="${escapeHTML(projectId)}" title="Delete Project">
      <ion-icon name="trash-outline"></ion-icon>
      <span>Delete</span>
    </button>
  `;
};

// Update an existing project card DOM (both built-in and custom)
const updateProjectCardDOM = function (cardEl, project) {
  if (!cardEl) return;
  cardEl.setAttribute("data-category", (project.category || "web development").toLowerCase().trim());

  const badge = cardEl.querySelector(".project-category-badge");
  if (badge) badge.innerText = project.category;

  const statusPill = cardEl.querySelector(".project-status-pill");
  if (statusPill) {
    const statusText = project.status || "Active";
    const isFeatured = statusText.toLowerCase() === "featured";
    statusPill.innerHTML = `<ion-icon name="${isFeatured ? "sparkles" : "checkmark-circle"}"></ion-icon> ${escapeHTML(statusText)}`;
  }

  const titleEl = cardEl.querySelector(".project-title");
  if (titleEl) titleEl.innerText = project.title;

  const svgLabel = cardEl.querySelector(".project-svg-thumb text");
  if (svgLabel) svgLabel.textContent = project.title;

  const descEl = cardEl.querySelector(".project-desc");
  if (descEl && project.desc) descEl.innerText = project.desc;

  const techList = cardEl.querySelector(".project-tech-list");
  if (techList) {
    techList.innerHTML = (project.techStack || [])
      .slice(0, 4)
      .map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`)
      .join("");
  }

  const githubLink = cardEl.querySelector('.project-links-group a[title="GitHub Code"]');
  if (githubLink) githubLink.href = project.githubUrl || "https://github.com/akhileshyadav117";

  const liveLink = cardEl.querySelector('.project-links-group a[title="Live Preview"]');
  if (liveLink) liveLink.href = project.liveUrl || project.githubUrl || "https://github.com/akhileshyadav117";

  attachProjectCmsActions(cardEl, project.id);
};

// Render dynamic project card into UI (or update if already exists)
const renderProjectItem = function (project) {
  const list = document.querySelector(".project-list");
  if (!list) return;

  PROJECTS_DATA[project.id] = project;

  const existingCard = list.querySelector(`.project-item[data-project-id="${project.id}"]`);
  if (existingCard) {
    updateProjectCardDOM(existingCard, project);
    return;
  }

  const li = document.createElement("li");
  li.className = "project-item active";
  li.setAttribute("data-filter-item", "");
  li.setAttribute("data-category", (project.category || "web development").toLowerCase().trim());
  li.setAttribute("data-project-id", project.id);

  const techBadges = (project.techStack || [])
    .slice(0, 4)
    .map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`)
    .join("");

  li.innerHTML = `
    <figure class="project-img" data-modal-trigger="${escapeHTML(project.id)}">
      <div class="project-item-icon-box">
        <ion-icon name="sparkles-outline"></ion-icon>
      </div>
      <svg class="project-svg-thumb" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="250" fill="#090D16"/>
        <circle cx="200" cy="110" r="46" fill="none" stroke="#00F0FF" stroke-width="2.5"/>
        <circle cx="200" cy="110" r="28" fill="none" stroke="#0072FF" stroke-width="2" stroke-dasharray="6 3"/>
        <circle cx="200" cy="110" r="12" fill="#00F0FF"/>
        <text x="50%" y="87%" dominant-baseline="middle" text-anchor="middle" fill="#E2E8F0" font-family="Outfit" font-weight="600" font-size="16">${escapeHTML(project.title)}</text>
      </svg>
    </figure>
    
    <div class="project-card-header">
      <span class="project-category-badge">${escapeHTML(project.category)}</span>
      <span class="project-status-pill"><ion-icon name="checkmark-circle"></ion-icon> ${escapeHTML(project.status || "Active")}</span>
    </div>
    
    <h3 class="project-title">${escapeHTML(project.title)}</h3>
    <p class="project-desc">${escapeHTML(project.desc || project.overview || "")}</p>
    
    <div class="project-tech-list">
      ${techBadges}
    </div>

    <div class="project-card-actions">
      <button class="project-modal-trigger-btn" data-modal-trigger="${escapeHTML(project.id)}">
        <span>Qualifications</span>
        <ion-icon name="information-circle-outline"></ion-icon>
      </button>
      <div class="project-links-group">
        <a href="${escapeHTML(project.githubUrl || "https://github.com/akhileshyadav117")}" target="_blank" rel="noopener noreferrer" class="project-icon-link" title="GitHub Code">
          <ion-icon name="logo-github"></ion-icon>
        </a>
        <a href="${escapeHTML(project.liveUrl || project.githubUrl || "https://github.com/akhileshyadav117")}" target="_blank" rel="noopener noreferrer" class="project-icon-link" title="Live Preview">
          <ion-icon name="open-outline"></ion-icon>
        </a>
      </div>
    </div>
  `;

  attachProjectCmsActions(li, project.id);
  list.appendChild(li);
};

// Open Project Modal in Edit mode
const openEditProjectModal = function (projectId) {
  if (!isCmsUnlocked()) return;
  const project = PROJECTS_DATA[projectId];
  const cardEl = document.querySelector(`.project-item[data-project-id="${projectId}"]`);
  if (!project && !cardEl) return;

  const cardDesc = cardEl && cardEl.querySelector(".project-desc")
    ? cardEl.querySelector(".project-desc").innerText.trim()
    : "";

  const data = Object.assign({ id: projectId }, project || {});
  document.getElementById("proj-edit-id").value = projectId;
  document.getElementById("proj-title").value = data.title || "";
  document.getElementById("proj-category").value = data.category || "Web Development";

  const statusSelect = document.getElementById("proj-status");
  if (statusSelect) {
    statusSelect.value = data.status || "Active";
  }

  document.getElementById("proj-role").value = data.role || "Lead Developer • 2025";
  document.getElementById("proj-desc").value = data.desc || cardDesc || data.overview || "";
  document.getElementById("proj-overview").value = data.overview || "";
  document.getElementById("proj-qualifications").value = (data.qualifications || []).join("\n");
  document.getElementById("proj-tech").value = (data.techStack || []).join(", ");
  document.getElementById("proj-github").value = data.githubUrl || "https://github.com/akhileshyadav117";
  document.getElementById("proj-live").value = data.liveUrl || data.githubUrl || "https://github.com/akhileshyadav117";

  const titleEl = document.getElementById("project-modal-title");
  if (titleEl) titleEl.innerText = "Edit Project";
  const subEl = document.getElementById("project-modal-subtitle");
  if (subEl) subEl.innerText = "Update project details, qualifications, tech stack & links";
  const submitLabel = document.getElementById("project-submit-label");
  if (submitLabel) submitLabel.innerText = "Save Project Changes";

  openCmsModal(projectCreatorModal);
};

// Delete Project (custom or built-in)
const deleteProjectById = function (projectId) {
  if (!isCmsUnlocked()) return;
  const project = PROJECTS_DATA[projectId];
  const cardEl = document.querySelector(`.project-item[data-project-id="${projectId}"]`);
  const title = (project && project.title) || (cardEl && cardEl.querySelector(".project-title")?.innerText) || "this project";

  if (!confirm(`Delete "${title}"?`)) return;

  const customProjects = readStorageJSON(STORAGE_KEYS.PROJECTS, []);
  const customIndex = customProjects.findIndex(p => p.id === projectId);

  if (customIndex !== -1) {
    customProjects.splice(customIndex, 1);
    writeStorageJSON(STORAGE_KEYS.PROJECTS, customProjects);
  } else {
    const deletedProjects = readStorageJSON(STORAGE_KEYS.DELETED_PROJECTS, []);
    if (!deletedProjects.includes(projectId)) {
      deletedProjects.push(projectId);
      writeStorageJSON(STORAGE_KEYS.DELETED_PROJECTS, deletedProjects);
    }
    const editedProjects = readStorageJSON(STORAGE_KEYS.EDITED_PROJECTS, {});
    if (editedProjects[projectId]) {
      delete editedProjects[projectId];
      writeStorageJSON(STORAGE_KEYS.EDITED_PROJECTS, editedProjects);
    }
  }

  delete PROJECTS_DATA[projectId];
  if (cardEl) cardEl.remove();
  updateCmsExportPreview();
  showToast(`Project "${title}" removed.`);
};

// Load and render stored items on startup
const initStoredCmsItems = function () {
  try {
    syncCmsUnlockBodyClass();

    // 1. Built-in Skills (apply deletions/edits & attach CMS controls)
    const deletedSkills = readStorageJSON(STORAGE_KEYS.DELETED_SKILLS, []);
    const editedSkills = readStorageJSON(STORAGE_KEYS.EDITED_SKILLS, {});
    document.querySelectorAll("#skills-list-container .skills-item[data-skill-id]").forEach(function (li) {
      const id = li.getAttribute("data-skill-id");
      if (deletedSkills.includes(id)) {
        li.remove();
        return;
      }
      const skillData = editedSkills[id]
        ? Object.assign({ id: id }, editedSkills[id])
        : extractSkillFromElement(li);
      applySkillToElement(li, skillData);
    });

    // 2. Custom Skills (ensure each has an id for editing/deleting)
    const savedSkills = readStorageJSON(STORAGE_KEYS.SKILLS, []);
    let skillsMigrated = false;
    savedSkills.forEach(function (skill, idx) {
      if (!skill.id) {
        skill.id = "custom-skill-" + Date.now() + "-" + idx;
        skillsMigrated = true;
      }
      renderSkillItem(skill);
    });
    if (skillsMigrated) writeStorageJSON(STORAGE_KEYS.SKILLS, savedSkills);

    // 3. Built-in Projects (apply deletions/edits & attach CMS controls)
    const deletedProjects = readStorageJSON(STORAGE_KEYS.DELETED_PROJECTS, []);
    const editedProjects = readStorageJSON(STORAGE_KEYS.EDITED_PROJECTS, {});
    document.querySelectorAll(".project-list .project-item[data-project-id]").forEach(function (cardEl) {
      const id = cardEl.getAttribute("data-project-id");
      if (deletedProjects.includes(id)) {
        delete PROJECTS_DATA[id];
        cardEl.remove();
        return;
      }
      if (editedProjects[id]) {
        const merged = Object.assign({ id: id }, PROJECTS_DATA[id] || {}, editedProjects[id]);
        PROJECTS_DATA[id] = merged;
        updateProjectCardDOM(cardEl, merged);
      } else {
        attachProjectCmsActions(cardEl, id);
      }
    });

    // 4. Custom Projects
    const savedProjects = readStorageJSON(STORAGE_KEYS.PROJECTS, []);
    savedProjects.forEach(renderProjectItem);

    filterFunc(activeFilterCategory);
    checkUrlCmsTrigger();
  } catch (err) {
    console.error("Failed loading local portfolio items", err);
  }
};

// Form Add / Edit Skill submission (Auth-guarded)
const formAddSkill = document.getElementById("form-add-skill");
if (formAddSkill) {
  formAddSkill.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!isCmsUnlocked()) {
      openCmsLoginModal();
      return;
    }

    const editId = document.getElementById("skill-edit-id").value.trim();
    const name = document.getElementById("skill-name").value.trim();
    const status = document.getElementById("skill-status").value.trim() || "Completed";
    const percent = parseInt(document.getElementById("skill-percent").value, 10) || 90;

    if (!name) return;

    if (editId) {
      const updatedSkill = { id: editId, name: name, status: status, percent: percent };
      const customSkills = readStorageJSON(STORAGE_KEYS.SKILLS, []);
      const customIdx = customSkills.findIndex(s => s.id === editId);

      if (customIdx !== -1) {
        customSkills[customIdx] = updatedSkill;
        writeStorageJSON(STORAGE_KEYS.SKILLS, customSkills);
      } else {
        const editedSkills = readStorageJSON(STORAGE_KEYS.EDITED_SKILLS, {});
        editedSkills[editId] = { name: name, status: status, percent: percent };
        writeStorageJSON(STORAGE_KEYS.EDITED_SKILLS, editedSkills);
      }

      renderSkillItem(updatedSkill);
      resetSkillModalForm();
      closeCmsModal(skillModal);
      updateCmsExportPreview();
      showToast(`Skill "${name}" updated!`);
    } else {
      const newSkill = {
        id: "custom-skill-" + Date.now(),
        name: name,
        status: status,
        percent: percent
      };
      const savedSkills = readStorageJSON(STORAGE_KEYS.SKILLS, []);
      savedSkills.push(newSkill);
      writeStorageJSON(STORAGE_KEYS.SKILLS, savedSkills);

      renderSkillItem(newSkill);
      resetSkillModalForm();
      closeCmsModal(skillModal);
      updateCmsExportPreview();
      showToast(`Skill "${name}" added live to portfolio!`);
    }
  });
}

// Form Add / Edit Project submission (Auth-guarded)
const formAddProject = document.getElementById("form-add-project");
if (formAddProject) {
  formAddProject.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!isCmsUnlocked()) {
      openCmsLoginModal();
      return;
    }

    const editId = document.getElementById("proj-edit-id").value.trim();
    const title = document.getElementById("proj-title").value.trim();
    const category = document.getElementById("proj-category").value;
    const status = (document.getElementById("proj-status") && document.getElementById("proj-status").value) || "Active";
    const role = document.getElementById("proj-role").value.trim() || "Lead Developer • 2025";
    const desc = document.getElementById("proj-desc").value.trim();
    const overview = document.getElementById("proj-overview").value.trim() || desc;
    const qualRaw = document.getElementById("proj-qualifications").value.trim();
    const techRaw = document.getElementById("proj-tech").value.trim();
    const githubUrl = document.getElementById("proj-github").value.trim() || "https://github.com/akhileshyadav117";
    const liveUrl = document.getElementById("proj-live").value.trim() || githubUrl;

    if (!title || !desc) return;

    const qualifications = qualRaw
      ? qualRaw.split("\n").map(q => q.trim()).filter(q => q.length > 0)
      : [desc];
    const techStack = techRaw
      ? techRaw.split(",").map(t => t.trim()).filter(t => t.length > 0)
      : ["JavaScript", "Web Tech"];

    if (editId) {
      const updatedProject = {
        id: editId,
        title: title,
        category: category,
        status: status,
        role: role,
        desc: desc,
        overview: overview,
        qualifications: qualifications,
        techStack: techStack,
        githubUrl: githubUrl,
        liveUrl: liveUrl
      };

      const customProjects = readStorageJSON(STORAGE_KEYS.PROJECTS, []);
      const customIdx = customProjects.findIndex(p => p.id === editId);

      if (customIdx !== -1) {
        customProjects[customIdx] = updatedProject;
        writeStorageJSON(STORAGE_KEYS.PROJECTS, customProjects);
      } else {
        const editedProjects = readStorageJSON(STORAGE_KEYS.EDITED_PROJECTS, {});
        editedProjects[editId] = updatedProject;
        writeStorageJSON(STORAGE_KEYS.EDITED_PROJECTS, editedProjects);
      }

      renderProjectItem(updatedProject);
      filterFunc(activeFilterCategory);
      resetProjectModalForm();
      closeCmsModal(projectCreatorModal);
      updateCmsExportPreview();
      showToast(`Project "${title}" updated!`);
    } else {
      const id = "custom-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();
      const newProject = {
        id: id,
        title: title,
        category: category,
        status: status,
        role: role,
        desc: desc,
        overview: overview,
        qualifications: qualifications,
        techStack: techStack,
        githubUrl: githubUrl,
        liveUrl: liveUrl
      };

      const savedProjects = readStorageJSON(STORAGE_KEYS.PROJECTS, []);
      savedProjects.push(newProject);
      writeStorageJSON(STORAGE_KEYS.PROJECTS, savedProjects);

      renderProjectItem(newProject);
      filterFunc(activeFilterCategory);
      resetProjectModalForm();
      closeCmsModal(projectCreatorModal);
      updateCmsExportPreview();
      showToast(`Project "${title}" added live with full qualifications!`);
    }
  });
}

// Update CMS Export JSON preview
const updateCmsExportPreview = function () {
  const preview = document.getElementById("cms-export-preview");
  if (!preview) return;
  const exportData = {
    customSkills: readStorageJSON(STORAGE_KEYS.SKILLS, []),
    editedSkills: readStorageJSON(STORAGE_KEYS.EDITED_SKILLS, {}),
    deletedSkills: readStorageJSON(STORAGE_KEYS.DELETED_SKILLS, []),
    customProjects: readStorageJSON(STORAGE_KEYS.PROJECTS, []),
    editedProjects: readStorageJSON(STORAGE_KEYS.EDITED_PROJECTS, {}),
    deletedProjects: readStorageJSON(STORAGE_KEYS.DELETED_PROJECTS, [])
  };

  preview.innerText = JSON.stringify(exportData, null, 2);
};

// Copy CMS export JSON button (Auth-guarded)
const btnCopyCmsData = document.getElementById("btn-copy-cms-data");
if (btnCopyCmsData) {
  btnCopyCmsData.addEventListener("click", function () {
    if (!isCmsUnlocked()) return openCmsLoginModal();
    const preview = document.getElementById("cms-export-preview");
    if (!preview) return;
    navigator.clipboard.writeText(preview.innerText).then(function () {
      showToast("CMS Data copied to clipboard!");
    });
  });
}

// Clear all local CMS changes (Auth-guarded)
const btnClearCmsData = document.getElementById("btn-clear-cms-data");
if (btnClearCmsData) {
  btnClearCmsData.addEventListener("click", function () {
    if (!isCmsUnlocked()) return openCmsLoginModal();
    if (confirm("Reset all locally added, edited, and deleted skills & projects back to defaults?")) {
      Object.values(STORAGE_KEYS).forEach(function (key) {
        localStorage.removeItem(key);
      });
      location.reload();
    }
  });
}

// Initialize on DOM load
initStoredCmsItems();


