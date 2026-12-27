/* ===== PROJECT STATUS LIST =====
   To add a project, copy one entry and edit it.
   status : "active" | "hold" | "stopped" | "completed"
   year   : "2026", "2027", ...
   since  : optional, the year it started if carried over, e.g. "2026"
   page   : optional page id on this site, e.g. "atlas"
   tagline, color : optional
*/
/* ----- 1. TEXT: edit the words between the quotes ----- */
const SITE = {
  focus: "GeoAI, spatial intelligence, retrieval systems, and OS development",
  contact: "Have an idea or want to collaborate? Please feel free to reach out.",
  buildingLabel: "Currently building",
  showBuildingLine: true,   // false hides the line above the footer
};

/* ----- 2. PROJECTS: drives the Status page and the line above the footer ----- */
const PROJECTS = [
  /* Closed work (updates only, no code): remove the comment marks below and edit.
     Leave out "page" so it is not clickable. Change "tagline" when you have news.
  { name: "Project name", status: "active", year: "2027", color: "#64748b",
    tagline: "Closed work. Demo in progress." },
  */
  { name: "Wildfire and Flood Prediction", page: "wildfire", status: "active", year: "2027", color: "#ef4444",
    tagline: "Digital twin, research level" },
  { name: "SightRAG", status: "hold", year: "2026", page: "sightrag", color: "#00c896",
    tagline: "See, Search, Retrieve",
    desc: "Visual RAG for images, video, and live cameras. OCR, Grounding DINO, Person Re-ID, and ONNX or TensorRT acceleration.",
    tags: ["v0.5.2", "Apache 2.0"] },
  { name: "Sonarwise", status: "hold", year: "2026", page: "sonarwise", color: "#f97316",
    tagline: "Hear, Search, Retrieve",
    desc: "Audio perception engine. Transcription, speaker diarization, sound events, CLAP embeddings, and live streaming.",
    tags: ["v0.2.0", "Apache 2.0"] },
  { name: "DocQWise", status: "hold", year: "2026", page: "docqwise", color: "#16a34a",
    tagline: "Read, Extract, Retrieve",
    desc: "Document intelligence with RAG, GraphRAG, vision extraction, templates, and self-improving corrections.",
    tags: ["v0.4.1", "Apache 2.0"] },
  { name: "WavqWise", status: "hold", year: "2026", page: "wavqwise", color: "#8b5cf6",
    tagline: "Sense, Forecast, Alert",
    desc: "33+ temporal models from ARIMA to Chronos foundation models. Anomaly detection, EEG signals, and financial indicators.",
    tags: ["v0.1.9", "Apache 2.0"] },
  { name: "Adaptive Intelligence", status: "hold", year: "2026", page: "adaptive", color: "#eab308",
    tagline: "Learn, Remember, Adapt",
    desc: "Self-improving RAG with RL routing, context engineering, MCP tools, and agentic multi-round retrieval.",
    tags: ["v4.0.9", "Apache 2.0"] },
  { name: "LLMEvalKit", status: "hold", year: "2026", page: "llmevalkit", color: "#ec4899",
    tagline: "Evaluate, Score, Improve",
    desc: "79 metrics across 13 modules. Quality, hallucination, compliance, security, AI detection, and automated governance.",
    tags: ["v6.0.2", "MIT"] },
  { name: "AntGuard", status: "hold", year: "2026", page: "antguard", color: "#3b82f6",
    tagline: "Guard, Detect, Protect",
    desc: "System-level data privacy profiler. Real-time file, network, and process monitoring. Fully air-gapped without cloud dependencies.",
    tags: ["v0.2.0", "Apache 2.0"] },
  { name: "Ant Studio", status: "hold", year: "2026", page: "antstudio", color: "#f5a623",
    tagline: "Build, Run, Control",
    desc: "CLI and Python SDK that unifies all seven libraries, with built-in quality scoring and privacy auditing.",
    tags: ["v0.2.0", "Apache 2.0"] },
  { name: "Arikizu OS", status: "active", year: "2026", page: "arikizu", color: "#c75c2a", logo: "images/arikizu_logo.png",
    tagline: "Edge-First AI Runtime",
    desc: "Privacy-focused local AI runtime for Raspberry Pi, NVIDIA Jetson, and Linux. No cloud required.",
    tags: ["Edge AI", "Rust + Python", "Offline-first"] },
  { name: "Arikizu OS", status: "active", year: "2027", since: "2026", page: "arikizu", color: "#c75c2a", logo: "images/arikizu_logo.png",
    tagline: "Edge-First AI Runtime",
    desc: "Privacy-focused local AI runtime for Raspberry Pi, NVIDIA Jetson, and Linux. No cloud required.",
    tags: ["Edge AI", "Rust + Python", "Offline-first"] },
  { name: "Atlas Geo Intelligence", status: "completed", year: "2026", page: "atlas", color: "#e67e22",
    tagline: "Explore, Discover, Understand",
    desc: "Conversational geospatial AI with a 3D CesiumJS globe, voice AI, and geo tools.",
    tags: ["CesiumJS", "Local-first"] },
];

const CATEGORIES = [
  { title: "Active",    status: "active",    statuses: ["active"] },
  { title: "On Hold",   status: "hold",      statuses: ["hold", "stopped"] },
  { title: "Completed", status: "completed", statuses: ["completed"] },
];

function projectRow(p) {
  const tag = p.page ? "a" : "div";
  const link = p.page ? ` href="#${p.page}"` : "";
  const stopped = p.status === "stopped" ? '<span class="pj-badge pj-stopped">Stopped</span>' : "";
  return `<${tag} class="st-item"${link}>
    <span class="st-dot" style="background:${p.color || "#1a73e8"}"></span>
    <span class="st-name">${p.name}</span>
    <span class="st-sub">${p.tagline || ""}</span>${stopped}${p.since ? `<span class="st-since">Since ${p.since}</span>` : ""}
  </${tag}>`;
}

/* One dropdown per year, newest first. The current year is added automatically. */
function renderProjects() {
  const root = document.getElementById("project-list");
  if (!root) return;
  const now = String(new Date().getFullYear());
  const years = [...new Set([now, ...PROJECTS.map(p => p.year)])].sort().reverse();
  root.innerHTML = years.map(year => {
    const inYear = PROJECTS.filter(p => p.year === year);
    const groups = CATEGORIES.map(c => {
      const items = inYear.filter(p => c.statuses.includes(p.status));
      return `<details class="st-group"${year === years[0] && c.status === "active" ? " open" : ""}>
        <summary><span class="pj-badge pj-${c.status}">${c.title}</span><span class="st-count">${items.length}</span></summary>
        <div class="st-list">${items.length ? items.map(projectRow).join("") : '<p class="st-empty">Nothing here yet.</p>'}</div>
      </details>`;
    }).join("");
    return `<details class="st-year"${year === years[0] ? " open" : ""}>
      <summary>${year}</summary>
      <div class="st-body">${groups}</div>
    </details>`;
  }).join("");
}

/* Landing page line: active projects of the newest year */
function renderNowStrip() {
  const el = document.getElementById("now-strip");
  const newest = PROJECTS.map(p => p.year).sort().pop();
  const active = PROJECTS.filter(p => p.year === newest && p.status === "active");
  if (!el || !active.length || !SITE.showBuildingLine) return;
  el.innerHTML = '<span class="now-label"><span class="now-dot"></span>' + SITE.buildingLabel + '</span>' +
    active.map(p => `<span class="now-item">${p.name}</span>`).join("");
  el.hidden = false;
}

document.addEventListener("DOMContentLoaded", renderProjects);
document.addEventListener("DOMContentLoaded", renderNowStrip);

function renderSiteText() {
  const focus = document.getElementById("focus-text");
  const contact = document.getElementById("contact-text");
  if (focus) focus.textContent = SITE.focus;
  if (contact) contact.textContent = SITE.contact;
}
document.addEventListener("DOMContentLoaded", renderSiteText);
