/* ============================================================
   Srinathsai Dachepalli — Centralized Data Configuration
   ============================================================ 
   EDIT THIS FILE TO UPDATE YOUR WEBSITE CONTENT!
   ============================================================ */

const config = {
  // --- Personal Information ---
  profile: {
    name: "Srinathsai",
    lastName: "Dachepalli",
    fullName: "Srinathsai Dachepalli",
    email: "s7ai@srinathsai.com",
    phone: "+91-9666690871",
    location: "Hyderabad, India 500045",
    roles: ["Internal Auditor", "Auditor & Analyst", "Automation Specialist"], // The typing animation uses this
    summary: "I am a results-oriented Internal Auditor skilled in risk assessment, control testing, and data analytics. My professional focus is on enhancing compliance with IFC and SOX standards while streamlining audit processes through data-driven automation.",
    aboutBio: "I am a results-oriented Internal Auditor skilled in risk assessment, control testing, and data analytics. My professional focus is on enhancing compliance with IFC and SOX standards while streamlining audit processes through data-driven automation. At Lifestyle International, I lead audit automation initiatives — developing Python-based tools for fraud detection, risk assessment dashboards, and automated sampling systems.",
    resumePassword: "SRINATH2026",
    resumeUrl: "assets/resume/resume.pdf"
  },

  // --- Skills ---
  // You can add or remove skills here. Use the data-width for the percentage bar.
  skills: {
    programming: [
      { name: "Python", icon: "🐍", level: 90 },
      { name: "HTML5", icon: "🌐", level: 85 },
      { name: "CSS3", icon: "🎨", level: 80 },
      { name: "JavaScript", icon: "⚡", level: 75 },
      { name: "SQL", icon: "🗄️", level: 82 },
      { name: "Excel VBA", icon: "📗", level: 92 }
    ],
    analytics: [
      { name: "Data Analytics", icon: "📊", level: 90 },
      { name: "Dashboarding", icon: "📈", level: 88 },
      { name: "Power BI", icon: "📉", level: 78 },
      { name: "Power Query", icon: "🔄", level: 88 },
      { name: "Data Visualization", icon: "📊", level: 85 },
      { name: "Audit Analytics", icon: "🔍", level: 93 }
    ],
    audit: [
      { name: "Internal Audit", icon: "🔍", level: 95 },
      { name: "IFC Controls", icon: "📋", level: 90 },
      { name: "SOX Compliance", icon: "✅", level: 88 },
      { name: "Risk Assessment", icon: "⚠️", level: 92 },
      { name: "Fraud Detection", icon: "🛡️", level: 87 },
      { name: "Control Testing", icon: "🧪", level: 90 }
    ],
    tools: [
      { name: "Tally ERP 9", icon: "📒", level: 90 },
      { name: "Google Workspace", icon: "🌐", level: 85 },
      { name: "Excel Advanced", icon: "📗", level: 95 },
      { name: "GitHub", icon: "🐙", level: 82 },
      { name: "VS Code", icon: "💻", level: 88 }
    ],
    soft: [
      { name: "Problem Solving", icon: "🧩", level: 92 },
      { name: "Communication", icon: "💬", level: 88 },
      { name: "Stakeholder Mgmt", icon: "🤝", level: 85 },
      { name: "Process Improvement", icon: "🔄", level: 90 },
      { name: "Automation Thinking", icon: "🤖", level: 93 }
    ]
  },

  // --- Experience ---
  experience: [
    {
      date: "Feb 2024 — Present",
      role: "Internal Auditor",
      company: "Lifestyle International Private Limited",
      details: [
        "Executed risk-based internal audits across retail stores and warehouses (Lifestyle, Homecenter, Funcity, Funbloc).",
        "Performed process walkthroughs, control testing, and root cause analysis for key business functions.",
        "Evaluated Internal Financial Controls (IFC) and identified control gaps with actionable recommendations.",
        "Led Control Self-Assessment (CSA) reviews and compliance monitoring across multiple locations.",
        "Developed Python-based audit tools for fraud detection and automated sampling frameworks.",
        "Designed Excel VBA dashboards and working papers, significantly reducing manual effort."
      ],
      tags: ["Internal Audit", "IFC", "SOX", "Python", "VBA", "Data Analytics"]
    },
    {
      date: "Jun 2023 — Jan 2024",
      role: "Internal Auditor",
      company: "Insofy Technologies",
      details: [
        "Conducted internal audits focused on process optimization and compliance integrity.",
        "Utilized data analytics tools to identify operational inefficiencies and suggest improvements.",
        "Collaborated with stakeholders to implement audit recommendations and track compliance.",
        "Performed risk assessment and control testing for various business processes."
      ],
      tags: ["Internal Audit", "Data Analytics", "Process Optimization"]
    },
    {
      date: "Aug 2020 — Jan 2024",
      role: "Audit Assistant",
      company: "Lomada & Associates, Chartered Accountants",
      details: [
        "Supported statutory and internal audits by documenting processes and generating reports.",
        "Gained experience in GST, taxation, and ensuring compliance with financial reporting standards.",
        "Prepared audit documentation for client financial statements to ensure accuracy and completeness."
      ],
      tags: ["Statutory Audit", "Taxation", "Compliance", "GST"]
    },
    {
      date: "Jun 2016 — Jul 2019",
      role: "Secretarial Executive",
      company: "SRV & Associates / KSR Corporates",
      details: [
        "Managed company incorporation, ROC filings, and MCA compliance for legal operational frameworks.",
        "Supported regulatory and corporate governance processes to uphold compliance and ethical standards.",
        "Conducted regular compliance audits to verify adherence to regulatory standards."
      ],
      tags: ["Corporate Law", "ROC Filings", "Compliance Audits"]
    }
  ],

  // --- Certifications ---
  certifications: [
    {
      name: "NISM Certifications",
      issuer: "National Institute of Securities Markets",
      icon: "🏦",
      badge: "Finance & Securities",
      details: "Mutual Funds | Equity Derivatives | Securities Operations | Risk Management | Currency Derivatives | Research Analyst"
    },
    {
      name: "AWS Solutions Architect",
      issuer: "Amazon Web Services",
      icon: "☁️",
      badge: "Cloud Architecture",
      details: ""
    }
  ],

  // --- Social Links ---
  social: {
    github: "https://github.com/",
    linkedin: "https://in.linkedin.com/in/srinath-d-6640b4b9"
  }
};
