const els = {
  name: document.getElementById("name"),
  role: document.getElementById("role"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  location: document.getElementById("location"),
  website: document.getElementById("website"),
  github: document.getElementById("github"),
  summary: document.getElementById("summary"),
  skills: document.getElementById("skills"),
  experience: document.getElementById("experience"),
  education: document.getElementById("education"),
  languages: document.getElementById("languages"),
};

const out = {
  name: document.getElementById("outName"),
  role: document.getElementById("outRole"),
  contact: document.getElementById("outContact"),
  summary: document.getElementById("outSummary"),
  skills: document.getElementById("outSkills"),
  exp: document.getElementById("outExperience"),
  edu: document.getElementById("outEducation"),
  lang: document.getElementById("outLanguages"),
  resume: document.getElementById("resume"),
};

// Bulletsni chiqarish
function toBullets(text) {
  if (!text || !text.trim()) return [];
  return text
    .split(/\n+/)
    .map(s => s.replace(/^[-–—•]\s?/, "").trim())
    .filter(Boolean);
}

function fillBullets(container, value) {
  container.innerHTML = "";
  const items = toBullets(value);
  if (!items.length) {
    const d = document.createElement("div");
    d.className = "item";
    d.textContent = "—";
    container.appendChild(d);
    return;
  }
  items.forEach(txt => {
    const d = document.createElement("div");
    d.className = "item";
    d.textContent = txt;
    container.appendChild(d);
  });
}

// Render funksiyasi
function render() {
  const name = els.name.value.trim() || "Your Name";
  const role = els.role.value.trim() || "Your Role";
  const email = els.email.value.trim();
  const phone = els.phone.value.trim();
  const location = els.location.value.trim();
  const website = els.website.value.trim();
  const github = els.github.value.trim();

  out.name.textContent = name;
  out.role.textContent = role;

  const parts = [email, phone, location, website, github].filter(Boolean);
  out.contact.textContent = parts.join(" · ");

  out.summary.textContent =
    els.summary.value.trim() ||
    "Add a short 3–4 sentence summary highlighting your strongest achievements and goals.";

  // skills chips
  out.skills.innerHTML = "";
  const skills = els.skills.value.split(",").map(s => s.trim()).filter(Boolean);
  skills.forEach(skill => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = skill;
    out.skills.appendChild(chip);
  });

  // bullets
  fillBullets(out.exp, els.experience.value);
  fillBullets(out.edu, els.education.value);
  fillBullets(out.lang, els.languages.value);
}

// Tugmalar
document.getElementById("generateBtn").addEventListener("click", render);

document.getElementById("clearBtn").addEventListener("click", () => {
  Object.values(els).forEach(el => {
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.value = "";
  });
  render();
});

// PDF yuklab olish
document.getElementById("downloadBtn").addEventListener("click", () => {
  const opt = {
    margin: 0.5,
    filename: "resume.pdf",
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };
  html2pdf().from(out.resume).set(opt).save();
});

// ✅ Copy fallback
document.getElementById("copyText").addEventListener("click", () => {
  const text = `${out.name.textContent} — ${out.role.textContent}
${out.contact.textContent}

SUMMARY
${out.summary.textContent}

SKILLS
${[...out.skills.querySelectorAll(".chip")]
    .map(c => c.textContent)
    .join(", ")}

EXPERIENCE
${[...out.exp.children].map(d => "- " + d.textContent).join("\n")}

EDUCATION
${[...out.edu.children].map(d => "- " + d.textContent).join("\n")}

LANGUAGES
${[...out.lang.children].map(d => "- " + d.textContent).join("\n")}`;

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => alert("Copied ✅"));
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    alert("Copied ✅");
  }
});

// Demo Data
document.getElementById("demoBtn").addEventListener("click", () => {
  els.name.value = "Javohir Ganiyev";
  els.role.value = "Frontend Developer";
  els.email.value = "javohir.dev@example.com";
  els.phone.value = "+998 90 123 45 67";
  els.location.value = "Tashkent, Uzbekistan";
  els.website.value = "https://javohir.dev";
  els.github.value = "github.com/javohir";
  els.summary.value =
    "Frontend developer with a passion for clean UI and fast, accessible web apps. 1+ years building responsive interfaces with React, REST APIs and Git. Seeking to deliver delightful UX and measurable impact.";
  els.skills.value =
    "HTML, CSS, JavaScript, React, Git, REST API, Tailwind, Figma";
  els.experience.value =
    "— 2024–2025: Frontend Developer (Freelance)\n— Built SPA dashboards with React and fetch API\n— Implemented responsive design and performance optimization\n— Collaborated via Git/GitHub using PRs and code reviews";
  els.education.value =
    "— 2023: Frontend Bootcamp — IT Park\n— 2022: BSc, Software Engineering";
  els.languages.value =
    "— Uzbek (Native)\n— Russian (Intermediate)\n— English (B1)";
  render();
});

// Init
render();


  document.getElementById("copyText").addEventListener("click", () => {
    const text = `${out.name.textContent} — ${out.role.textContent}\n${out.contact.textContent}\n\nSUMMARY\n${out.summary.textContent}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy");
      document.body.removeChild(ta);
    }
  });
  
  
  

