const skills = [
  {
    name: "Python",
    symbol: "Py",
    desc: "Writing clear code and building practical solutions.",
    level: 82,
  },
  {
    name: "HTML",
    symbol: "5",
    desc: "Structuring accessible and meaningful web pages.",
    level: 85,
  },
  {
    name: "CSS",
    symbol: "✦",
    desc: "Designing responsive layouts and polished interfaces.",
    level: 80,
  },
  {
    name: "JavaScript",
    symbol: "JS",
    desc: "Adding interaction and behaviour to web experiences.",
    level: 65,
  },
  {
    name: "Java",
    symbol: "J",
    desc: "Strengthening programming fundamentals and OOP concepts.",
    level: 55,
  },
  {
    name: "Data Structures",
    symbol: "DS",
    desc: "Practising core data structures and algorithmic thinking.",
    level: 62,
  },
  {
    name: "Problem Solving",
    symbol: "⌘",
    desc: "Breaking complex tasks into smaller, testable steps.",
    level: 75,
  },
  {
    name: "Git & GitHub",
    symbol: "GH",
    desc: "Tracking changes and sharing development work.",
    level: 65,
  },
  {
    name: "FastAPI",
    symbol: "API",
    desc: "Exploring Python APIs and backend application structure.",
    level: 50,
  },
  {
    name: "SQL",
    symbol: "DB",
    desc: "Learning to organize, query, and understand structured data.",
    level: 55,
  },
  {
    name: "Responsive UI",
    symbol: "UI",
    desc: "Creating interfaces that adapt to different screen sizes.",
    level: 78,
  },
  {
    name: "Teamwork",
    symbol: "✳",
    desc: "Collaborating, communicating, and learning together.",
    level: 85,
  },
];
let index = 0,
  soundOn = true,
  audioCtx = null;
const $ = (id) => document.getElementById(id);
function tone() {
  if (!soundOn) return;
  try {
    audioCtx =
      audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator(),
      gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      990,
      audioCtx.currentTime + 0.055,
    );
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, audioCtx.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.13);
  } catch (e) {}
}
function renderSkill(play = true) {
  const s = skills[index],
    prev = skills[(index - 1 + skills.length) % skills.length],
    next = skills[(index + 1) % skills.length];
  $("skillNumber").textContent = String(index + 1).padStart(2, "0");
  const logoFiles = {
    Python: "python",
    HTML: "html",
    CSS: "css",
    JavaScript: "javascript",
    Java: "java",
    "Git & GitHub": "github",
    FastAPI: "fastapi",
    SQL: "sql",
    "Data Structures": "data-structures",
    "Problem Solving": "problem-solving",
    "Responsive UI": "responsive-ui",
    Teamwork: "teamwork",
  };
  if (logoFiles[s.name]) {
    $("skillSymbol").classList.toggle("github-logo", s.name === "Git & GitHub");
    const logoExt = s.name === "Git & GitHub" ? "png" : "svg";
    $("skillSymbol").innerHTML =
      '<img class="skill-logo-image" src="assets/skill-' +
      logoFiles[s.name] +
      "." +
      logoExt +
      '" alt="' +
      s.name +
      ' logo">';
  } else {
    $("skillSymbol").classList.remove("github-logo");
    $("skillSymbol").textContent = s.symbol;
  }
  $("skillName").textContent = s.name;
  $("skillDesc").textContent = s.desc;
  $("skillMeter").style.width = s.level + "%";
  $("skillCurrent").textContent = s.name;
  $("skillCount").textContent =
    String(index + 1).padStart(2, "0") +
    " / " +
    String(skills.length).padStart(2, "0");
  $("skillPrev").textContent = prev.name;
  $("skillPrevNo").textContent = String((index || skills.length) - 0).padStart(
    2,
    "0",
  );
  $("skillNext").textContent = next.name;
  $("skillNextNo").textContent = String(
    index + 2 > skills.length ? 1 : index + 2,
  ).padStart(2, "0");
  document
    .querySelectorAll(".skill-dots button")
    .forEach((b, i) => b.classList.toggle("active", i === index));
  if (play) tone();
}
skills.forEach((s, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", "Show " + s.name);
  b.addEventListener("click", () => {
    index = i;
    renderSkill();
  });
  $("skillDots").appendChild(b);
});
$("prevSkill").onclick = () => {
  index = (index - 1 + skills.length) % skills.length;
  renderSkill();
};
$("nextSkill").onclick = () => {
  index = (index + 1) % skills.length;
  renderSkill();
};
renderSkill(false);
$("soundToggle").onclick = () => {
  soundOn = !soundOn;
  $("soundToggle").classList.toggle("muted", !soundOn);
  $("soundIcon").textContent = soundOn ? "♫" : "♪";
  $("soundLabel").textContent = soundOn ? "SOUND ON" : "SOUND OFF";
  $("soundToggle").setAttribute("aria-pressed", String(soundOn));
  $("soundToggle").setAttribute(
    "aria-label",
    soundOn ? "Turn sound off" : "Turn sound on",
  );
  if (soundOn) tone();
};
$("menu").onclick = () => {
  const open = $("nav").classList.toggle("open");
  $("menu").setAttribute("aria-expanded", String(open));
  $("menu").setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  $("menu").textContent = open ? "×" : "☰";
};
document.querySelectorAll("#nav a").forEach((a) =>
  a.addEventListener("click", () => {
    $("nav").classList.remove("open");
    $("menu").setAttribute("aria-expanded", "false");
    $("menu").setAttribute("aria-label", "Open navigation");
    $("menu").textContent = "☰";
  }),
);
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max ? (scrollY / max) * 100 : 0) + "%";
});
let touchX = 0;
const stage = $("skillFeature");
stage.addEventListener(
  "touchstart",
  (e) => (touchX = e.changedTouches[0].screenX),
  { passive: true },
);
stage.addEventListener(
  "touchend",
  (e) => {
    let dx = e.changedTouches[0].screenX - touchX;
    if (Math.abs(dx) > 45) {
      index = (index + (dx < 0 ? 1 : -1) + skills.length) % skills.length;
      renderSkill();
    }
  },
  { passive: true },
);
$("year").textContent = new Date().getFullYear();
