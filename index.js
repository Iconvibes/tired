const roastLines = [
  "Are you really tired?",
  "Or just lazy?",
  "Go sleep.",
  "NEPA took your energy?",
  "Mondays were a mistake.",
  "Touch grass.",
  "Your bed misses you.",
  "Existing is hard.",
  "Sigh again.",
  "Close the tab.",
  "Be serious.",
  "Lagos will tire you.",
  "Brain is buffering...",
  "Error 404: Energy not found.",
  "Certified Tired Human",
];

const questions = [
  {
    q: "How did you sleep last night?",
    options: [
      { text: "8+ hours like a baby", points: 0 },
      { text: "4-7 hours, standard", points: 2 },
      { text: "What is sleep?", points: 4 },
      { text: "NEPA happened", points: 5 },
    ],
  },
  {
    q: "Current energy level?",
    options: [
      { text: "I could run a marathon", points: 0 },
      { text: "One coffee away from normal", points: 2 },
      { text: "I am the coffee", points: 4 },
      { text: "Blink and I’m gone", points: 5 },
    ],
  },
  {
    q: "How many times have you sighed today?",
    options: [
      { text: "0-2, I’m fine", points: 0 },
      { text: "3-10, it’s a Tuesday", points: 2 },
      { text: "I lost count", points: 4 },
      { text: "My sighs have sighs", points: 5 },
    ],
  },
  {
    q: "What's draining you most right now?",
    options: [
      { text: "Nothing really", points: 0 },
      { text: "Work/School", points: 2 },
      { text: "Nigerian Economy", points: 4 },
      { text: "Existing", points: 5 },
    ],
  },
  { q: "What's your name, tired human being?", options: null, isName: true }, // Name as last Q
];

const levels = [
  {
    min: 0,
    max: 6,
    title: "Certified Fraud",
    line: "You're lying. Go touch grass.",
  },
  {
    min: 7,
    max: 12,
    title: "Mildly Drained",
    line: "One more task and you're done.",
  },
  {
    min: 13,
    max: 17,
    title: "Standard Tired",
    line: "The official Lagos mood.",
  },
  {
    min: 18,
    max: 20,
    title: "Critically Tired",
    line: "Your ancestors are tired for you.",
  },
  {
    min: 21,
    max: 25,
    title: "Tired.com CEO",
    line: "Congratulations. Go sleep immediately.",
  },
];

let currentQ = 0;
let score = 0;
let userName = "";

// Elements
const g1 = document.getElementById("gate1"),
  g2 = document.getElementById("gate2"),
  g3 = document.getElementById("gate3");
const quizGate = document.getElementById("quizGate"),
  kicked = document.getElementById("kicked");
const quiz = document.getElementById("quiz"),
  questionBox = document.getElementById("questionBox"),
  certScreen = document.getElementById("certScreen");
const sighSfx = document.getElementById("sighSfx"),
  mehSfx = document.getElementById("mehSfx");

// Gate Logic
document.getElementById("btn1").onclick = () => {
  playSfx();
  dropTextRain("Click if you are tired");
  g1.classList.add("hidden");
  g2.classList.remove("hidden");
};
document.getElementById("btn2").onclick = () => {
  playSfx();
  dropTextRain("Are you really tired?");
  g2.classList.add("hidden");
  g3.classList.remove("hidden");
};
document.getElementById("btn3_tired").onclick = () => {
  playSfx();
  dropTextRain("Prove it!");
  g3.classList.add("hidden");
  quizGate.classList.remove("hidden");
};
document.getElementById("btn3_fun").onclick = () => {
  playSfx();
  g3.classList.add("hidden");
  quizGate.classList.remove("hidden");
};
document.getElementById("quizNo").onclick = () => {
  quizGate.classList.add("hidden");
  kicked.classList.remove("hidden");
};
document.getElementById("quizYes").onclick = () => {
  quizGate.classList.add("hidden");
  quiz.classList.remove("hidden");
  showQuestion();
};

function playSfx() {
  const sfx = Math.random() > 0.5 ? sighSfx : mehSfx;
  sfx.currentTime = 0;
  sfx.volume = 0.3;
  sfx.play().catch(() => {});
}

function dropTextRain(triggerText) {
  for (let i = 0; i < 50; i++) {
    const span = document.createElement("span");
    span.className = "falling-text";
    span.textContent =
      roastLines[Math.floor(Math.random() * roastLines.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = 4 + Math.random() * 3 + "s";
    span.style.animationDelay = Math.random() * 0.3 + "s";
    document.getElementById("fallContainer").appendChild(span);
    setTimeout(() => span.remove(), 9000);
  }
}

function showQuestion() {
  if (currentQ < 0) {
    currentQ = 0;
  }
  if (currentQ >= questions.length) {
    currentQ = questions.length - 1;
  }

  const q = questions[currentQ];
  document.getElementById("progressBar").style.width =
    `${(currentQ / questions.length) * 100}%`;
  document.getElementById("qCount").textContent =
    `Question ${currentQ + 1} of ${questions.length}`;

  if (!q) {
    questionBox.innerHTML = `
      <p class="text-center text-sm text-[#7A5C4A]">
        Oops, something went wrong with the quiz. Please refresh and try again.
      </p>
    `;
    return;
  }

  if (q.isName) {
    questionBox.innerHTML = `
          <h3 class="text-2xl font-semibold text-[#3B2F2F] mb-6">${q.q}</h3>
          <input id="nameInput" type="text" placeholder="Enter name..." class="w-full p-4 border-2 border-[#E8DCC6] rounded-xl focus:border-[#A0522D] outline-none text-[#3B2F2F]">
          <button onclick="submitName()" class="w-full mt-4 bg-[#5C4033] text-white p-4 rounded-xl font-semibold">Get Certificate</button>
        `;
    return;
  }

  questionBox.innerHTML = `
        <h3 class="text-2xl font-semibold text-[#3B2F2F] mb-6">${q.q}</h3>
        <div class="space-y-3">
          ${q.options
            .map(
              (opt) => `
            <button onclick="answer(${opt.points})" class="w-full text-left p-4 bg-[#FDF6EC] hover:bg-[#E8DCC6] rounded-xl transition font-medium text-[#3B2F2F]">
              ${opt.text}
            </button>
          `,
            )
            .join("")}
        </div>
      `;
}

window.answer = (points) => {
  playSfx();
  if (currentQ >= questions.length - 1) {
    return;
  }
  score += points;
  currentQ++;
  showQuestion();
};

window.submitName = () => {
  const name =
    document.getElementById("nameInput").value.trim() ||
    "Anonymous Tired Person";
  userName = name;
  showCertificate();
};

function showCertificate() {
  quiz.classList.add("hidden");
  certScreen.classList.remove("hidden");
  const level =
    levels.find((l) => score >= l.min && score <= l.max) || levels[2];
  console.log("showCertificate:", { userName, score, level });
  document.getElementById("certName").textContent = userName;
  document.getElementById("certLevel").textContent = level.title;
  document.getElementById("certReason").textContent = `"${level.line}"`;
  document.getElementById("certId").textContent = Math.floor(
    100000 + Math.random() * 900000,
  );
}

document.getElementById("downloadBtn").onclick = () => {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  html2canvas(document.getElementById("certificate"), {
    scale: 2,
    backgroundColor: "#fffdf9",
  })
    .then((canvas) => {
      const filename = `${userName.replace(/\s+/g, "_")}_Tired_Certificate.png`;

      if (isIOS) {
        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = dataUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        alert("On iOS, tap and hold the image to save it to your device.");
        return;
      }

      canvas.toBlob((blob) => {
        if (!blob) throw new Error("Unable to create image blob");
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = filename;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 10000);
      }, "image/png");
    })
    .catch((error) => {
      console.error("html2canvas failed:", error);
      alert("Unable to generate the certificate image. Please try again.");
    });
};

document.getElementById("restartBtn").onclick = () => location.reload();