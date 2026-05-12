/* ============================================================
   Srinathsai Dachepalli — Portfolio JS (Premium Edition)
   ============================================================ */

/* ===== PROJECT DATA ===== */
const projects = [
  { id:1, icon:"🔍", title:"ACL Audit Automation Tool", category:"automation",
    desc:"Automated audit procedures using ACL Analytics for efficient data extraction, analysis, and reporting across multiple engagements.",
    longDesc:"A comprehensive audit automation solution built with ACL Analytics that streamlines repetitive audit procedures. Automates data extraction from ERP systems, performs standardized analytical procedures, and generates formatted audit reports — reducing manual effort by over 50%.",
    tech:["ACL Analytics","Python","SQL","Excel"],
    features:["Automated data extraction from ERP systems","Standardized analytical procedures library","Exception-based reporting with drill-down","Batch processing for multiple entities","Audit trail and version control"],
    impact:"Reduced audit cycle time by 50% and improved detection rates by 35%.",
    github:"#", live:"#", featured:true, slug:"project1-acl-audit" },
  { id:2, icon:"⚙️", title:"Centralized Audit Automation", category:"automation",
    desc:"Unified platform consolidating multiple audit workflows into a single automated system, reducing manual effort by 60%.",
    longDesc:"A centralized platform bringing together disparate audit workflows into one cohesive system. Manages the entire audit lifecycle from planning through reporting with workflow templates, automated scheduling, and real-time progress tracking.",
    tech:["Python","Excel VBA","SQL","Power Query"],
    features:["Unified workflow management dashboard","Automated audit scheduling and tracking","Template-based audit programs","Cross-entity consolidation","Real-time progress monitoring"],
    impact:"Consolidated 12 separate workflows into 1 platform, saving 200+ hours annually.",
    github:"#", live:"#", featured:true, slug:"project2-centralized-audit" },
  { id:3, icon:"🛡️", title:"Petty Cash Fraud Detection Tool", category:"fraud",
    desc:"Intelligent tool for identifying anomalies and potential fraud in petty cash transactions using pattern recognition.",
    longDesc:"An advanced fraud detection system for petty cash transactions using statistical analysis and pattern recognition. Identifies suspicious transactions, duplicate entries, and unusual spending patterns with risk-scored alerts for audit review.",
    tech:["Python","Pandas","Statistics","Excel"],
    features:["Benford's Law analysis for digit distribution","Duplicate and near-duplicate detection","Spending pattern anomaly detection","Risk-scored transaction alerts","Visual fraud indicator dashboards"],
    impact:"Detected 23 fraudulent transactions worth ₹4.5L in the first quarter of deployment.",
    github:"#", live:"#", featured:true, slug:"project3-fraud-detection" },
  { id:4, icon:"📝", title:"Audit Drafter Tool", category:"automation",
    desc:"Automated audit report generation creating standardized reports from raw findings and observations.",
    longDesc:"Transforms raw audit findings into professionally formatted reports using template-based generation with customizable formats. Supports multiple report types and maintains consistent formatting across all deliverables.",
    tech:["Python","Jinja2","Word API","Excel VBA"],
    features:["Template-based report generation","Auto-formatting of findings and recommendations","Multi-format export (Word, PDF, Excel)","Findings database with search","Version tracking and change history"],
    impact:"Reduced report preparation time from 8 hours to 45 minutes per audit.",
    github:"#", live:"#", featured:false, slug:"project4-audit-drafter" },
  { id:5, icon:"📊", title:"Dynamic Sampling Macro", category:"vba",
    desc:"Advanced Excel VBA macro for statistical audit sampling with customizable parameters and confidence levels.",
    longDesc:"Implements multiple statistical sampling methodologies for audit testing — random, systematic, monetary unit, and stratified sampling with configurable confidence levels and tolerable misstatement thresholds.",
    tech:["Excel VBA","Statistics","Macros"],
    features:["Multiple sampling methodologies","Configurable confidence levels","Automated sample selection and documentation","Stratification analysis","Results extrapolation engine"],
    impact:"Standardized sampling across the audit team, ensuring 95% confidence level compliance.",
    github:"#", live:"#", featured:false, slug:"project5-dynamic-sampling" },
  { id:6, icon:"📦", title:"Negative Stock Analysis Tool", category:"analytics",
    desc:"Inventory analysis tool identifying and flagging negative stock entries to detect discrepancies.",
    longDesc:"Detects negative stock quantities — a common indicator of timing issues, data entry errors, or potential fraud. Analyzes stock movement data, identifies root causes, and generates detailed exception reports with trend analysis.",
    tech:["Python","Pandas","Excel","Data Analytics"],
    features:["Automated negative stock detection","Root cause analysis engine","Trend analysis and pattern detection","Multi-warehouse consolidation","Exception reporting with drill-down"],
    impact:"Identified ₹2.3Cr in stock discrepancies across 15 warehouse locations.",
    github:"#", live:"#", featured:false, slug:"project6-negative-stock" },
  { id:7, icon:"📈", title:"CRA Dashboard Tool", category:"dashboard",
    desc:"Comprehensive Risk Assessment dashboard with real-time risk metrics, heat maps, and compliance tracking.",
    longDesc:"An interactive CRA dashboard visualizing risk data across the organization with dynamic heat maps, risk scoring matrices, trend analysis, and compliance status tracking for data-driven audit planning.",
    tech:["Python","Power BI","SQL","Data Visualization"],
    features:["Interactive risk heat maps","Dynamic risk scoring matrix","Compliance status tracking","Trend analysis and forecasting","Executive summary auto-generation"],
    impact:"Enabled risk-based audit planning reducing audit resource allocation by 25%.",
    github:"#", live:"#", featured:true, slug:"project7-cra-dashboard" }
];

/* ===== PRELOADER ===== */
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("preloader")?.classList.add("hidden"), 2200);
});

/* ===== CUSTOM CURSOR ===== */
const dot = document.getElementById("cursor-dot");
const ring = document.getElementById("cursor-ring");
if (dot && ring) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.left = mx+"px"; dot.style.top = my+"px"; });
  (function movRing() { rx += (mx-rx)*.15; ry += (my-ry)*.15; ring.style.left = rx+"px"; ring.style.top = ry+"px"; requestAnimationFrame(movRing); })();
  document.querySelectorAll("a,button,.project-card").forEach(el => {
    el.addEventListener("mouseenter", () => { ring.style.width = "50px"; ring.style.height = "50px"; ring.style.opacity = ".3"; });
    el.addEventListener("mouseleave", () => { ring.style.width = "36px"; ring.style.height = "36px"; ring.style.opacity = ".5"; });
  });
}

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  if (progressBar) {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = pct + "%";
  }
});

/* ===== PARTICLES ===== */
(function() {
  const c = document.getElementById("particle-canvas");
  if (!c) return;
  const ctx = c.getContext("2d");
  let w, h, pts = [];
  function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
  resize(); addEventListener("resize", resize);
  class P { constructor() { this.x=Math.random()*w; this.y=Math.random()*h; this.vx=(Math.random()-.5)*.4; this.vy=(Math.random()-.5)*.4; this.r=Math.random()*1.8+.5; this.a=Math.random()*.4+.1; }
    update() { this.x+=this.vx; this.y+=this.vy; if(this.x<0||this.x>w)this.vx*=-1; if(this.y<0||this.y>h)this.vy*=-1; }
    draw() { ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fillStyle=`rgba(0,212,255,${this.a})`; ctx.fill(); }
  }
  const n = Math.min(70, Math.floor(w*h/18000));
  for(let i=0;i<n;i++) pts.push(new P());
  (function anim() {
    ctx.clearRect(0,0,w,h);
    pts.forEach(p=>{p.update();p.draw()});
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
      if(d<140){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(0,212,255,${.06*(1-d/140)})`;ctx.lineWidth=.5;ctx.stroke();}
    }
    requestAnimationFrame(anim);
  })();
})();

/* ===== DYNAMIC CONTENT RENDERING ===== */
function renderDynamicContent() {
  if (typeof config === 'undefined') return;

  // Hero & About
  const p = config.profile;
  const ids = {
    'hero-first-name': p.name,
    'hero-last-name': p.lastName,
    'hero-summary': p.summary,
    'about-subtitle': p.aboutBio.split('.')[0] + '.', // Use first sentence as subtitle
    'about-bio': p.aboutBio.split('.').map(s => s.trim() ? `<p>${s}.</p>` : '').join('')
  };
  Object.keys(ids).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = ids[id];
  });

  // Skills
  Object.keys(config.skills).forEach(cat => {
    const grid = document.getElementById(`grid-${cat}`);
    if (grid) {
      grid.innerHTML = config.skills[cat].map(s => `
        <div class="skill-card reveal-up">
          <div class="skill-icon">${s.icon}</div>
          <h4>${s.name}</h4>
          <div class="skill-bar"><div class="skill-fill" data-width="${s.level}"></div></div>
          <span class="skill-pct">${s.level}%</span>
        </div>
      `).join('');
    }
  });

  // Experience
  const expTimeline = document.getElementById('experience-timeline');
  if (expTimeline) {
    expTimeline.innerHTML = config.experience.map((exp, i) => `
      <div class="timeline-item ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-date">${exp.date}</div>
          <h3>${exp.role}</h3>
          <h4>${exp.company}</h4>
          <ul style="color:var(--text2); font-size:0.9rem; margin-top:1rem; padding-left:1.2rem;">
            ${exp.details.map(d => `<li>${d}</li>`).join('')}
          </ul>
          <div class="timeline-tags">
            ${exp.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  // Certifications
  const certGrid = document.getElementById('certifications-grid');
  if (certGrid) {
    certGrid.innerHTML = config.certifications.map(c => `
      <div class="cert-card reveal-up">
        <div class="cert-icon">${c.icon}</div>
        <h3>${c.name}</h3>
        <p>${c.issuer}</p>
        ${c.details ? `<div class="cert-details" style="font-size:0.8rem; color:var(--text2); margin-top:0.5rem;">${c.details}</div>` : ''}
      </div>
    `).join('');
  }

  // Social Links
  const socialRow = document.querySelector('.social-row');
  if (socialRow) {
    socialRow.innerHTML = `
      <a href="${config.social.github}" target="_blank" class="social-link">GH</a>
      <a href="${config.social.linkedin}" target="_blank" class="social-link">IN</a>
      <a href="mailto:${p.email}" class="social-link">✉</a>
    `;
  }
}

// Call rendering before other animations
renderDynamicContent();

/* ===== TYPING ===== */
(function() {
  // Render Hero
  const title = document.getElementById("hero-title");
  if (title) title.textContent = config.personalInfo.name;

  // Update Social Links Dynamically
  document.querySelectorAll('a[href*="linkedin.com/in/"]').forEach(a => a.href = config.social.linkedin);
  document.querySelectorAll('a[href*="github.com/"]').forEach(a => a.href = config.social.github);
  
  const el = document.getElementById("typed-text");
  if (!el || !config) return;
  const roles = config.profile.roles;
  let ri=0, ci=0, del=false;
  function type() {
    const cur = roles[ri];
    if(!del){el.textContent=cur.substring(0,ci+1);ci++;if(ci===cur.length){del=true;setTimeout(type,2200);return;}setTimeout(type,75);}
    else{el.textContent=cur.substring(0,ci-1);ci--;if(ci===0){del=false;ri=(ri+1)%roles.length;}setTimeout(type,35);}
  }
  setTimeout(type,1200);
})();

/* ===== NAVBAR ===== */
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link[data-section]");

window.addEventListener("scroll", () => {
  if(navbar) navbar.classList.toggle("scrolled", scrollY > 50);
  const sects = document.querySelectorAll("section[id]");
  let cur = "";
  sects.forEach(s => { if(scrollY >= s.offsetTop - 120) cur = s.id; });
  navLinks.forEach(l => l.classList.toggle("active", l.dataset.section === cur));
  const st = document.getElementById("scroll-top");
  if(st) st.classList.toggle("show", scrollY > 500);
});

if(navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("open");
    document.body.style.overflow = navMenu.classList.contains("open") ? "hidden" : "";
  });
}
document.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => {
  navToggle?.classList.remove("active"); navMenu?.classList.remove("open"); document.body.style.overflow = "";
}));

/* ===== THEME ===== */
const themeBtn = document.getElementById("theme-toggle");
document.documentElement.setAttribute("data-theme", localStorage.getItem("theme")||"dark");
themeBtn?.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* ===== SCROLL REVEAL ===== */
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){e.target.classList.add("revealed");revObs.unobserve(e.target);} });
}, {threshold:.12});
document.querySelectorAll(".reveal-left,.reveal-right,.reveal-up,.skill-card,.cert-card,.about-card,.timeline-item").forEach(el=>revObs.observe(el));

/* ===== SKILL BARS ===== */
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){e.target.style.width=e.target.dataset.width+"%";skillObs.unobserve(e.target);} });
}, {threshold:.3});
document.querySelectorAll(".skill-fill").forEach(el=>skillObs.observe(el));

/* ===== SKILL TABS ===== */
document.querySelectorAll(".skill-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".skill-tab").forEach(t=>t.classList.remove("active"));
    document.querySelectorAll(".skill-panel").forEach(p=>p.classList.remove("active"));
    tab.classList.add("active");
    const panel = document.getElementById("panel-"+tab.dataset.tab);
    if(panel){panel.classList.add("active");panel.querySelectorAll(".skill-fill").forEach(el=>{el.style.width="0";setTimeout(()=>{el.style.width=el.dataset.width+"%";},50);});}
  });
});

/* ===== COUNTERS ===== */
const cObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      const t=parseInt(e.target.dataset.count);let c=0;const s=Math.ceil(t/40);
      const ti=setInterval(()=>{c+=s;if(c>=t){c=t;clearInterval(ti);}e.target.textContent=c;},30);
      cObs.unobserve(e.target);
    }
  });
},{threshold:.5});
document.querySelectorAll(".stat-num,[data-count]").forEach(el=>cObs.observe(el));

/* ===== RENDER PROJECTS ===== */
function renderProjects(container, list) {
  if(!container) return;
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card reveal-up";
    card.dataset.category = p.category;
    card.innerHTML = `
      <div class="project-card-header" style="background:linear-gradient(135deg,hsl(${p.id*45},65%,35%),hsl(${p.id*45+50},55%,25%))">
        <span class="project-icon">${p.icon}</span>
      </div>
      <div class="project-card-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-tags">${p.tech.map(t=>`<span class="project-tag">${t}</span>`).join("")}</div>
        <div class="project-links">
          <span class="btn btn-primary" style="font-size:.85rem;">View Details →</span>
        </div>
      </div>`;
    card.addEventListener("click", () => window.location.href = p.slug + '.html');
    container.appendChild(card);
    revObs.observe(card);
  });
}

// Featured projects on index page
const featuredGrid = document.getElementById("featured-projects");
if(featuredGrid) renderProjects(featuredGrid, projects.filter(p=>p.featured));

// All projects on projects page
const allGrid = document.getElementById("all-projects-grid");
if(allGrid) renderProjects(allGrid, projects);

/* ===== PROJECT FILTERS & SEARCH ===== */
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    filterProjects();
  });
});
const searchInput = document.getElementById("project-search");
if(searchInput) searchInput.addEventListener("input", filterProjects);

function filterProjects() {
  const cat = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
  const q = (searchInput?.value || "").toLowerCase();
  const cards = document.querySelectorAll("#all-projects-grid .project-card");
  let visible = 0;
  cards.forEach(c => {
    const matchCat = cat==="all" || c.dataset.category===cat;
    const matchQ = !q || c.textContent.toLowerCase().includes(q);
    const show = matchCat && matchQ;
    c.style.display = show ? "" : "none";
    if(show) visible++;
  });
  const nr = document.getElementById("no-results");
  if(nr) nr.style.display = visible===0 ? "block" : "none";
}

/* ===== MODAL ===== */
const modal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");

function openModal(p) {
  if(!modal||!modalBody) return;
  modalBody.innerHTML = `<div class="modal-body">
    <h2>${p.icon} ${p.title}</h2>
    <p>${p.longDesc}</p>
    <div class="project-tags">${p.tech.map(t=>`<span class="project-tag">${t}</span>`).join("")}</div>
    <h4>Key Features</h4>
    <ul>${p.features.map(f=>`<li>${f}</li>`).join("")}</ul>
    <h4>Business Impact</h4>
    <p><strong>${p.impact}</strong></p>

  </div>`;
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal() { modal?.classList.remove("show"); document.body.style.overflow = ""; }
modal?.querySelector(".modal-close")?.addEventListener("click", closeModal);
modal?.querySelector(".modal-overlay")?.addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if(e.key==="Escape") closeModal(); });

/* ===== RESUME & EXPERIENCE ACCESS ===== */
const RPASS = "SRINATH2026";

function setupUnlock(prefix) {
  const btn = document.getElementById(`${prefix}-submit`);
  const inp = document.getElementById(`${prefix}-password`);
  const err = document.getElementById(`${prefix}-error`);
  const gate = document.getElementById(`${prefix}-gate`);
  const view = document.getElementById(prefix === 'resume' ? 'resume-viewer' : 'experience-content');

  function check() {
    if (!inp) return;
    if (inp.value.trim() === RPASS) {
      // Unlock both if one is correct
      document.querySelectorAll('[id$="-gate"]').forEach(g => g.style.display = "none");
      const resView = document.getElementById("resume-viewer");
      const expView = document.getElementById("experience-content");
      if (resView) resView.classList.add("show");
      if (expView) { expView.style.display = "block"; expView.classList.add("show"); }
      
      const iframe = document.getElementById("resume-iframe");
      if (iframe) iframe.src = "resume.html";
    } else {
      if (err) { 
        err.innerHTML = "Invalid code. Please contact me for access:<br>📞 <a href='tel:9666690871' style='color:var(--accent)'>9666690871</a> &nbsp;|&nbsp; ✉️ <a href='mailto:s7ai@srinathsai.com' style='color:var(--accent)'>s7ai@srinathsai.com</a>"; 
        inp.style.borderColor = "#ef4444"; 
      }
      if (gate) gate.style.animation = "shake .5s ease";
      setTimeout(() => { if (err) err.textContent = ""; if (inp) inp.style.borderColor = ""; if (gate) gate.style.animation = ""; }, 3500);
    }
  }

  btn?.addEventListener("click", check);
  inp?.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
}

setupUnlock('resume');
setupUnlock('experience');

/* ===== CONTACT FORM ===== */
// Handled natively by FormSubmit.co via the form action in index.html


/* ===== SCROLL TO TOP ===== */
document.getElementById("scroll-top")?.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", function(e) {
    e.preventDefault();
    const t=document.querySelector(this.getAttribute("href"));
    if(t) t.scrollIntoView({behavior:"smooth"});
  });
});
