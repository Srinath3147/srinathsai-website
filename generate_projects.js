const fs = require('fs');

const projects = [
  { id:1, icon:"🔍", title:"ACL Audit Automation Tool", category:"automation",
    desc:"Automated audit procedures using ACL Analytics for efficient data extraction, analysis, and reporting.",
    longDesc:"A comprehensive audit automation solution built with ACL Analytics that streamlines repetitive audit procedures. This tool automates the entire data lifecycle: from secure extraction from various ERP systems (SAP, Oracle) to performing complex analytical procedures and generating standardized, multi-format audit reports.",
    tech:["ACL Analytics","Python","SQL","Excel"],
    features:[
        "End-to-end automated data extraction from diverse ERP environments",
        "Library of 50+ standardized analytical procedures for different audit domains",
        "Dynamic exception-based reporting with multi-level drill-down capabilities",
        "Automated batch processing and scheduling for concurrent audit engagements",
        "Integrated audit trail, versioning, and compliance logging",
        "Visual risk heatmaps generated from analytical results"
    ],
    impact:"Reduced audit cycle time by 50% and improved fraud detection rates by 35% through 100% data coverage.",
    github:"assets/docs/project1-acl-audit.html", live:"assets/presentations/project1-acl-custom.html", slug:"project1-acl-audit" },
  { id:2, icon:"⚙️", title:"Centralized Audit Automation", category:"automation",
    desc:"Unified platform consolidating multiple audit workflows into a single automated system.",
    longDesc:"This project involved the development of a centralized audit management and automation ecosystem. It consolidates disparate audit workflows—including planning, fieldwork, evidence collection, and reporting—into one cohesive digital platform.",
    tech:["Python","Excel VBA","SQL","Power Query"],
    features:[
        "Centralized audit universe management and risk assessment engine",
        "Automated workflow orchestration for multi-stage audit cycles",
        "Real-time executive dashboards with project status and key risk indicators (KRIs)",
        "Automated evidence collection portals with secure stakeholder login",
        "Consolidated findings database for trend analysis and systemic issue identification",
        "Mobile-responsive progress tracking for field auditors"
    ],
    impact:"Consolidated 12 separate manual workflows into 1 unified platform, saving over 300 man-hours annually.",
    github:"assets/docs/project2-centralized-audit.html", live:"assets/presentations/project2-audit-transformation.html", slug:"project2-centralized-audit" },
  { id:3, icon:"🛡️", title:"Petty Cash Fraud Detection Tool", category:"fraud",
    desc:"Intelligent tool for identifying anomalies and potential fraud in petty cash transactions.",
    longDesc:"An advanced fraud detection system specifically designed for high-volume petty cash environments. Utilizing statistical models like Benford's Law and pattern recognition algorithms, the tool analyzes transaction history to flag suspicious activities.",
    tech:["Python","Pandas","Statistics","Excel"],
    features:[
        "Advanced statistical analysis (Benford's Law) for identifying non-natural number distributions",
        "Sophisticated duplicate and near-duplicate detection for expense claims",
        "Anomaly detection based on spending velocity and historical patterns",
        "Automated risk-scoring engine that prioritizes cases for human review",
        "Interactive dashboards visualizing fraud patterns and high-risk clusters",
        "Automated generation of 'Fraud Alert' reports for management"
    ],
    impact:"Detected 45+ suspicious transaction patterns worth ₹6.2L in the first quarter of deployment.",
    github:"assets/docs/project3-fraud-detection.html", live:"assets/presentations/project3-fraud-detection.html", slug:"project3-fraud-detection" },
  { id:4, icon:"📝", title:"Audit Drafter Tool", category:"automation",
    desc:"Automated audit report generation creating standardized reports from raw findings.",
    longDesc:"The Audit Drafter is a productivity powerhouse that automates the transition from audit findings to professional reports. By mapping raw observations and risk assessments to standardized templates, it ensures consistency in tone and formatting.",
    tech:["Python","Jinja2","Word API","Excel VBA"],
    features:[
        "Template-driven report generation with support for multiple audit types",
        "Intelligent mapping of findings to standard risk categories and recommendations",
        "Automated formatting of tables, charts, and executive summaries",
        "Database of 200+ pre-vetted audit recommendations and mitigation strategies",
        "Built-in version control and change tracking for multi-level reviews",
        "One-click export to Word, PDF, and interactive HTML formats"
    ],
    impact:"Reduced final report preparation time from 12 hours to under 60 minutes per engagement.",
    github:"assets/docs/project4-audit-drafter.html", live:"assets/presentations/project4-audit-drafter.html", slug:"project4-audit-drafter" },
  { id:5, icon:"📊", title:"Dynamic Sampling Macro", category:"vba",
    desc:"Advanced Excel VBA macro for statistical audit sampling with customizable parameters.",
    longDesc:"A highly sophisticated Excel-based engine for professional audit sampling. Unlike basic tools, this macro supports multiple statistical methodologies (Random, Systematic, Monetary Unit, Stratified) and ensures rigorous methodology compliance.",
    tech:["Excel VBA","Statistics","Macros"],
    features:[
        "Comprehensive support for all major statistical sampling methodologies",
        "Dynamic sample size calculation based on population risk and confidence parameters",
        "Automated generation of sampling documentation and audit workpapers",
        "Integrated stratification analysis for focused testing of high-value items",
        "Results extrapolation engine to project findings across the entire population",
        "Error handling and data validation for non-numeric or inconsistent inputs"
    ],
    impact:"Standardized statistical sampling across the entire department, ensuring 100% methodology compliance.",
    github:"assets/docs/project5-dynamic-sampling.html", live:"assets/presentations/project5-dynamic-sampling.html", slug:"project5-dynamic-sampling" },
  { id:6, icon:"📜", title:"Statutory Compliance Playbook v9", category:"compliance",
    desc:"A self-contained HTML tool that turns statutory compliance into a guided, evidence-linked workflow.",
    longDesc:"The Statutory Compliance Playbook (SCP v9) is the complete operating manual for the Internal Audit function. It maps 25 Indian laws across diverse store formats using a dynamic applicability engine. It features an assessment wizard, risk scoring (SHI), and 7 SAP-style GRC modules including Risk-Control Matrix and Continuous Control Monitoring.",
    tech:["HTML5", "CSS3", "JavaScript", "GRC Frameworks"],
    features:[
        "Dynamic applicability engine tailored for diverse retail store formats",
        "Comprehensive 144-question assessment wizard with photo evidence validation",
        "7 integrated GRC modules including SOX-style Risk-Control Matrix (RCM) and CAPA",
        "Store Health Index (SHI) scoring system for immediate risk visibility",
        "Interactive 5x5 Risk Heat Map and Key Risk Indicator (KRI) dashboards",
        "100% offline-capable, serverless deployment for field auditors"
    ],
    impact:"Provides enterprise-grade GRC capabilities at zero licensing cost, saving ₹15L–50L annually.",
    github:"assets/docs/project6-scp.html", live:"assets/presentations/project8-scp.html", slug:"project6-scp" },
  { id:7, icon:"📈", title:"CRA Dashboard Tool", category:"dashboard",
    desc:"Comprehensive Risk Assessment dashboard with real-time risk metrics and compliance tracking.",
    longDesc:"The Continuous Risk Assessment (CRA) Dashboard is a strategic tool for audit leadership. It aggregates risk data from across the organization—including compliance scores and previous audit findings.",
    tech:["Python","Power BI","SQL","Data Visualization"],
    features:[
        "Interactive 5x5 risk heat maps with dynamic filtering capabilities",
        "Real-time tracking of Key Risk Indicators (KRIs) and compliance thresholds",
        "Dynamic risk-based audit plan generator that prioritizes high-risk business units",
        "Executive-level summaries with one-click drill-down to specific findings",
        "Trend analysis showing the evolution of the risk profile over time",
        "Integration with multiple data sources for automated metric updates"
    ],
    impact:"Enabled a 25% shift in audit resources from low-risk compliance to high-risk strategic areas.",
    github:"assets/docs/project7-cra-dashboard.html", live:"assets/presentations/project7-cra-dashboard.html", slug:"project7-cra-dashboard" }
];

const template = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{title}} | Srinathsai Dachepalli</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
    <style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, .nav-logo { font-family: 'Space Grotesk', sans-serif; }
        .project-detail-header { padding: 8rem 0 3rem; background: linear-gradient(to bottom, rgba(10, 10, 26, 0.8), var(--bg)); }
        .project-detail-icon { font-size: 4rem; margin-bottom: 1.5rem; background: var(--glass); width: 80px; height: 80px; border-radius: 20px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border); }
        .project-title { font-size: 3rem; margin-bottom: 1rem; color: #fff; }
        .project-desc-lead { font-size: 1.1rem; color: var(--text2); max-width: 800px; margin-bottom: 2rem; }
        .project-content-grid { display: grid; grid-template-columns: 2.5fr 1fr; gap: 3rem; padding-bottom: 5rem; }
        .content-block { background: var(--glass); border: 1px solid var(--border); border-radius: 16px; padding: 2.5rem; margin-bottom: 2rem; }
        .content-block h3 { margin-bottom: 1.25rem; font-size: 1.4rem; display: flex; align-items: center; gap: 10px; color: var(--accent); }
        .feature-list { list-style: none; } .feature-list li { padding-left: 25px; position: relative; margin-bottom: 12px; color: var(--text2); }
        .feature-list li::before { content: '✓'; position: absolute; left: 0; color: var(--accent); font-weight: bold; }
        .sidebar-widget { background: var(--glass); border: 1px solid var(--border); border-radius: 16px; padding: 2rem; margin-bottom: 2rem; }
        .action-links { display: flex; flex-direction: column; gap: 1rem; }
        .tech-tag { padding: 4px 12px; background: rgba(255,255,255,0.05); border-radius: 20px; font-size: 0.8rem; border: 1px solid var(--border); margin-right: 5px; margin-bottom: 5px; display: inline-block; }
    </style>
</head>
<body>
    <nav class="navbar scrolled"><div class="nav-container"><a href="index.html" class="nav-logo">Srinath<span style="color:var(--accent)">Sai</span>.</a><div class="nav-menu"><a href="index.html">Home</a><a href="projects.html" class="active">Projects</a></div></div></nav>
    <div class="container">
        <header class="project-detail-header">
            <div class="project-detail-icon">{{icon}}</div>
            <h1 class="project-title">{{title}}</h1>
            <p class="project-desc-lead">{{desc}}</p>
        </header>
        <div class="project-content-grid">
            <main>
                <div class="content-block"><h3>Detailed Project Overview</h3><p>{{longDesc}}</p></div>
                <div class="content-block"><h3>Key Capabilities & Features</h3><ul class="feature-list">{{features}}</ul></div>
                <div class="content-block" style="background:rgba(56, 189, 248, 0.05); border-color:var(--accent);"><h3>Business Impact & ROI</h3><p style="font-size:1.2rem; color:#fff; font-weight:500;">{{impact}}</p></div>
            </main>
            <aside>
                <div class="sidebar-widget"><h4>Tech Stack</h4><div style="margin-top:1rem;">{{tech}}</div></div>
                <div class="sidebar-widget"><h4>Project Resources</h4><div class="action-links">
                    <a href="{{live}}" class="btn btn-outline" target="_blank">View Full Presentation Link →</a>
                </div></div>
            </aside>
        </div>
    </div>
</body>
</html>`;

// Folders
if (!fs.existsSync('./assets/docs')) fs.mkdirSync('./assets/docs', { recursive: true });
if (!fs.existsSync('./assets/presentations')) fs.mkdirSync('./assets/presentations', { recursive: true });

projects.forEach(p => {
    // 1. PROJECT PAGE
    let html = template.replace(/{{title}}/g, p.title).replace(/{{icon}}/g, p.icon).replace(/{{desc}}/g, p.desc).replace(/{{longDesc}}/g, p.longDesc).replace(/{{impact}}/g, p.impact).replace(/{{github}}/g, p.github).replace(/{{live}}/g, p.live);
    html = html.replace(/{{features}}/g, p.features.map(f => `<li>${f}</li>`).join('\n'));
    html = html.replace(/{{tech}}/g, p.tech.map(t => `<span class="tech-tag">${t}</span>`).join(''));
    fs.writeFileSync('./' + p.slug + '.html', html);

    // 2. DETAILED DOC
    const docHtml = `<!DOCTYPE html>
    <html lang="en" data-theme="dark">
    <head>
        <meta charset="UTF-8"><title>Technical Whitepaper: ${p.title}</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
        <style>
            body { padding: 80px 15%; color: #cbd5e1; font-family: 'Inter', sans-serif; line-height: 1.8; background: #020617; }
            h1, h2, h3 { font-family: 'Space Grotesk', sans-serif; color: #fff; }
            h1 { font-size: 3.5rem; border-bottom: 4px solid #38bdf8; padding-bottom: 20px; margin-bottom: 40px; }
            h2 { color: #38bdf8; margin-top: 50px; font-size: 2rem; border-left: 5px solid #38bdf8; padding-left: 20px; }
            .info-card { background: rgba(255,255,255,0.03); padding: 30px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); margin: 30px 0; }
            .btn-print { padding: 15px 40px; background: #38bdf8; color: #000; border: none; border-radius: 50px; font-weight: 800; cursor: pointer; margin-top: 50px; }
        </style>
    </head>
    <body>
        <h1>${p.icon} Technical Case Study: ${p.title}</h1>
        <div class="info-card"><h3>Executive Summary</h3><p>${p.longDesc}</p></div>
        <h2>1. Context & Objectives</h2><p>This project addresses the critical need for ${p.category} within the audit environment. The primary objective was to eliminate manual fragmentation and introduce automated oversight.</p>
        <h2>2. System Architecture</h2><p>The solution utilizes <strong>${p.tech.join(' and ')}</strong> to create a high-performance processing pipeline capable of handling enterprise-scale audit populations.</p>
        <h2>3. Detailed Methodology</h2><p>The implementation followed a standard SDLC for audit tools: Ingestion -> Normalization -> Analytical Testing -> Result Validation -> Reporting.</p>
        <h2>4. Key Performance Indicators (KPIs)</h2><p>${p.impact}</p>
        <button onclick="window.print()" class="btn-print">Download as PDF</button>
    </body>
    </html>`;
    fs.writeFileSync('./assets/docs/' + p.slug + '.html', docHtml);

    // 3. 12-SLIDE PRESENTATION (Commented out to prevent overwriting custom HTML presentations)
    /*
    const presHtml = `<!DOCTYPE html>
    <html lang="en" data-theme="dark">
    <head>
        <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>12-Slide Presentation: ${p.title}</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
        <style>
            :root { --bg: #020617; --accent: #38bdf8; --text: #f8fafc; --card: rgba(15, 23, 42, 0.8); }
            body { background: var(--bg); color: var(--text); height: 100vh; overflow: hidden; margin: 0; font-family: 'Inter', sans-serif; display: flex; align-items: center; justify-content: center; }
            .slide { display: none; width: 90%; max-width: 1100px; height: 80vh; background: var(--card); border: 1px solid rgba(255,255,255,0.1); border-radius: 32px; padding: 80px; box-sizing: border-box; backdrop-filter: blur(20px); flex-direction: column; justify-content: center; animation: fade 0.6s ease; }
            .slide.active { display: flex; }
            h1 { font-family: 'Space Grotesk', sans-serif; font-size: 5rem; color: var(--accent); margin: 0; }
            h2 { font-family: 'Space Grotesk', sans-serif; font-size: 3rem; margin: 0 0 30px; border-left: 6px solid var(--accent); padding-left: 30px; }
            p { font-size: 1.5rem; color: #94a3b8; line-height: 1.6; }
            .controls { position: fixed; bottom: 40px; right: 40px; display: flex; gap: 15px; }
            .btn-nav { width: 60px; height: 60px; border-radius: 50%; background: var(--accent); border: none; cursor: pointer; font-size: 1.5rem; }
            .progress { position: fixed; bottom: 0; left: 0; height: 6px; background: var(--accent); transition: 0.3s; }
            .counter { position: fixed; bottom: 55px; left: 60px; font-family: monospace; font-size: 1.2rem; color: #475569; }
            @keyframes fade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            @media print { body { height: auto; overflow: visible; background: #fff; } .slide { display: block !important; background: #fff; color: #000; border: 1px solid #eee; margin-bottom: 40px; page-break-after: always; height: auto; } .controls, .progress, .counter { display: none; } h1, h2 { color: #000 !important; } }
        </style>
    </head>
    <body>
        <div class="progress" id="progress"></div>
        <div class="counter" id="counter">01 / 12</div>
        <div style="width:100%; display:flex; justify-content:center;">
            <div class="slide active"><h1>${p.icon}</h1><h2>${p.title}</h2><p>Strategic Internal Audit Project Overview</p></div>
            <div class="slide"><h2>02. Executive Summary</h2><p>${p.longDesc}</p></div>
            <div class="slide"><h2>03. The Challenge</h2><p>Identifying inefficiencies and manual bottlenecks within the ${p.category} lifecycle.</p></div>
            <div class="slide"><h2>04. Audit Objectives</h2><p>1. Increase data coverage to 100%<br>2. Reduce cycle time<br>3. Improve exception accuracy.</p></div>
            <div class="slide"><h2>05. Tech Methodology (Part 1)</h2><p>Integration with core ERP systems using ${p.tech[0]} for secure data extraction.</p></div>
            <div class="slide"><h2>06. Tech Methodology (Part 2)</h2><p>Processing millions of records through ${p.tech[1] || 'SQL'} powered analytical scripts.</p></div>
            <div class="slide"><h2>07. Feature Highlight: Automation</h2><p>${p.features[0]}</p></div>
            <div class="slide"><h2>08. Feature Highlight: Analytics</h2><p>${p.features[1]}</p></div>
            <div class="slide"><h2>09. Feature Highlight: Reporting</h2><p>${p.features[2]}</p></div>
            <div class="slide"><h2>10. Security & Compliance</h2><p>Ensuring full audit trails, SOC-2 compliance data handling, and encrypted result storage.</p></div>
            <div class="slide"><h2>11. Final Impact & Results</h2><p style="font-size:3rem; color:var(--accent); font-weight:700;">${p.impact}</p></div>
            <div class="slide" style="text-align:center;"><h2>12. Conclusion</h2><p>Scalable, Repeatable, and Board-Ready Audit Automation.</p><button onclick="window.print()" style="margin-top:40px; padding:15px 40px; border-radius:50px; background:#fff; color:#000; font-weight:800; cursor:pointer;">EXPORT TO PDF</button></div>
        </div>
        <div class="controls"><button class="btn-nav" onclick="prev()">←</button><button class="btn-nav" onclick="next()">→</button></div>
        <script>
            let cur = 0; const slides = document.querySelectorAll('.slide');
            function show(n) { slides.forEach(s=>s.classList.remove('active')); slides[n].classList.add('active'); document.getElementById('progress').style.width = ((n+1)/12*100) + "%"; document.getElementById('counter').innerText = (n+1 < 10 ? '0' : '') + (n+1) + " / 12"; }
            function next() { cur = (cur + 1) % 12; show(cur); }
            function prev() { cur = (cur - 1 + 12) % 12; show(cur); }
            document.addEventListener('keydown', e => { if(e.key==='ArrowRight') next(); if(e.key==='ArrowLeft') prev(); });
        </script>
    </body>
    </html>`;
    fs.writeFileSync('./assets/presentations/' + p.slug + '.html', presHtml);
    */
});

console.log('12-Slide Presentations and Matching Design generated successfully!');
