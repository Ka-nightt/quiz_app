// ── Question Bank ─────────────────────────────────────────────────
const QUESTIONS = [
  // Science
  {
    q: "What is the chemical symbol for Gold?",
    options: ["Au", "Ag", "Fe", "Gd"],
    answer: 0,
    category: "science",
    difficulty: "easy",
  },
  {
    q: "How many bones are in the adult human body?",
    options: ["206", "186", "226", "246"],
    answer: 0,
    category: "science",
    difficulty: "easy",
  },
  {
    q: "What planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1,
    category: "science",
    difficulty: "easy",
  },
  {
    q: "What is the speed of light (approx)?",
    options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"],
    answer: 0,
    category: "science",
    difficulty: "medium",
  },
  {
    q: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"],
    answer: 2,
    category: "science",
    difficulty: "easy",
  },
  {
    q: "What gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: 2,
    category: "science",
    difficulty: "easy",
  },
  {
    q: "What is the atomic number of Carbon?",
    options: ["6", "8", "12", "14"],
    answer: 0,
    category: "science",
    difficulty: "medium",
  },
  {
    q: "Which planet has the most moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: 1,
    category: "science",
    difficulty: "hard",
  },

  // History
  {
    q: "In what year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    answer: 2,
    category: "history",
    difficulty: "easy",
  },
  {
    q: "Who was the first President of the United States?",
    options: [
      "Abraham Lincoln",
      "Thomas Jefferson",
      "George Washington",
      "John Adams",
    ],
    answer: 2,
    category: "history",
    difficulty: "easy",
  },
  {
    q: "The Great Wall of China was primarily built during which dynasty?",
    options: ["Han", "Ming", "Tang", "Qin"],
    answer: 1,
    category: "history",
    difficulty: "medium",
  },
  {
    q: "In what year did Kenya gain independence?",
    options: ["1960", "1961", "1962", "1963"],
    answer: 3,
    category: "history",
    difficulty: "medium",
  },
  {
    q: "Who wrote the 'I Have a Dream' speech?",
    options: [
      "Malcolm X",
      "Nelson Mandela",
      "Martin Luther King Jr.",
      "Barack Obama",
    ],
    answer: 2,
    category: "history",
    difficulty: "easy",
  },
  {
    q: "Which empire was ruled by Genghis Khan?",
    options: ["Ottoman", "Roman", "Mongol", "Persian"],
    answer: 2,
    category: "history",
    difficulty: "medium",
  },
  {
    q: "In what year did the Berlin Wall fall?",
    options: ["1987", "1988", "1989", "1990"],
    answer: 2,
    category: "history",
    difficulty: "medium",
  },

  // Technology
  {
    q: "What does 'HTML' stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Logic",
      "Home Tool Markup Language",
    ],
    answer: 0,
    category: "tech",
    difficulty: "easy",
  },
  {
    q: "Who is the co-founder of Apple Inc.?",
    options: ["Bill Gates", "Elon Musk", "Steve Jobs", "Mark Zuckerberg"],
    answer: 2,
    category: "tech",
    difficulty: "easy",
  },
  {
    q: "What does 'CPU' stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Core Processing Unit",
    ],
    answer: 0,
    category: "tech",
    difficulty: "easy",
  },
  {
    q: "Which programming language is known as the 'language of the web'?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: 2,
    category: "tech",
    difficulty: "easy",
  },
  {
    q: "What does 'DNS' stand for?",
    options: [
      "Digital Network Service",
      "Domain Name System",
      "Data Naming Standard",
      "Dynamic Net Search",
    ],
    answer: 1,
    category: "tech",
    difficulty: "medium",
  },
  {
    q: "Which company developed the Python programming language?",
    options: ["Google", "Microsoft", "CWI / Guido van Rossum", "Apple"],
    answer: 2,
    category: "tech",
    difficulty: "hard",
  },
  {
    q: "What is the base of binary code?",
    options: ["8", "10", "2", "16"],
    answer: 2,
    category: "tech",
    difficulty: "easy",
  },

  // Sports
  {
    q: "How many players are on a standard football (soccer) team?",
    options: ["9", "10", "11", "12"],
    answer: 2,
    category: "sports",
    difficulty: "easy",
  },
  {
    q: "In which country did the Olympic Games originate?",
    options: ["Italy", "Egypt", "Rome", "Greece"],
    answer: 3,
    category: "sports",
    difficulty: "easy",
  },
  {
    q: "How many Grand Slam tournaments are there in tennis?",
    options: ["2", "3", "4", "5"],
    answer: 2,
    category: "sports",
    difficulty: "easy",
  },
  {
    q: "What sport is played at Wimbledon?",
    options: ["Cricket", "Tennis", "Badminton", "Squash"],
    answer: 1,
    category: "sports",
    difficulty: "easy",
  },
  {
    q: "Which country has won the most FIFA World Cups?",
    options: ["Germany", "Argentina", "Brazil", "Italy"],
    answer: 2,
    category: "sports",
    difficulty: "medium",
  },
  {
    q: "How long is a standard marathon in km?",
    options: ["40 km", "42.195 km", "44 km", "45 km"],
    answer: 1,
    category: "sports",
    difficulty: "medium",
  },

  // Geography
  {
    q: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Brisbane", "Canberra"],
    answer: 3,
    category: "geography",
    difficulty: "medium",
  },
  {
    q: "Which is the longest river in the world?",
    options: ["Amazon", "Congo", "Mississippi", "Nile"],
    answer: 3,
    category: "geography",
    difficulty: "easy",
  },
  {
    q: "What is the smallest country in the world?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    answer: 2,
    category: "geography",
    difficulty: "medium",
  },
  {
    q: "Which African country has the largest population?",
    options: ["Kenya", "South Africa", "Ethiopia", "Nigeria"],
    answer: 3,
    category: "geography",
    difficulty: "medium",
  },
  {
    q: "What is the capital of Canada?",
    options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    answer: 2,
    category: "geography",
    difficulty: "medium",
  },
  {
    q: "Which ocean is the largest?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3,
    category: "geography",
    difficulty: "easy",
  },

  // Math
  {
    q: "What is the square root of 144?",
    options: ["10", "11", "12", "13"],
    answer: 2,
    category: "math",
    difficulty: "easy",
  },
  {
    q: "What is 15% of 200?",
    options: ["20", "25", "30", "35"],
    answer: 2,
    category: "math",
    difficulty: "easy",
  },
  {
    q: "What is π (pi) rounded to 2 decimal places?",
    options: ["3.12", "3.14", "3.16", "3.18"],
    answer: 1,
    category: "math",
    difficulty: "easy",
  },
  {
    q: "If x² = 81, what is x?",
    options: ["7", "8", "9", "10"],
    answer: 2,
    category: "math",
    difficulty: "easy",
  },
  {
    q: "What is the sum of angles in a triangle?",
    options: ["90°", "120°", "180°", "360°"],
    answer: 2,
    category: "math",
    difficulty: "easy",
  },
  {
    q: "What is 2 to the power of 10?",
    options: ["512", "1024", "2048", "256"],
    answer: 1,
    category: "math",
    difficulty: "medium",
  },

  // Entertainment
  {
    q: "Who played Iron Man in the Marvel Cinematic Universe?",
    options: [
      "Chris Evans",
      "Robert Downey Jr.",
      "Chris Hemsworth",
      "Mark Ruffalo",
    ],
    answer: 1,
    category: "entertainment",
    difficulty: "easy",
  },
  {
    q: "Which movie features the song 'Let It Go'?",
    options: ["Moana", "Brave", "Frozen", "Tangled"],
    answer: 2,
    category: "entertainment",
    difficulty: "easy",
  },
  {
    q: "What is the highest-grossing film of all time?",
    options: ["Titanic", "Avengers: Endgame", "Avatar", "The Lion King"],
    answer: 2,
    category: "entertainment",
    difficulty: "medium",
  },
  {
    q: "Which band performed 'Bohemian Rhapsody'?",
    options: ["The Beatles", "Led Zeppelin", "Queen", "The Rolling Stones"],
    answer: 2,
    category: "entertainment",
    difficulty: "easy",
  },
  {
    q: "Who wrote the Harry Potter series?",
    options: [
      "Suzanne Collins",
      "J.R.R. Tolkien",
      "J.K. Rowling",
      "C.S. Lewis",
    ],
    answer: 2,
    category: "entertainment",
    difficulty: "easy",
  },
];

// ── State ─────────────────────────────────────────────────────────
let state = {
  category: "all",
  difficulty: "all",
  count: 10,
  questions: [],
  current: 0,
  score: 0,
  timer: null,
  timeLeft: 15,
  answered: false,
  history: [],
};

// ── DOM ───────────────────────────────────────────────────────────
const screens = {
  home: id("homeScreen"),
  quiz: id("quizScreen"),
  results: id("resultsScreen"),
};
const categoryGrid = id("categoryGrid");
const difficultyGrid = id("difficultyGrid");
const countGrid = id("countGrid");

function id(i) {
  return document.getElementById(i);
}
function show(screen) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[screen].classList.add("active");
}

// ── Option buttons ────────────────────────────────────────────────
function setupOptionGrid(grid, stateKey) {
  grid.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      grid
        .querySelectorAll(".option-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state[stateKey] = btn.dataset.value;
    });
  });
}
setupOptionGrid(categoryGrid, "category");
setupOptionGrid(difficultyGrid, "difficulty");
setupOptionGrid(countGrid, "count");

// ── Theme ─────────────────────────────────────────────────────────
const themeToggle = id("themeToggle");
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeToggle.textContent = t === "dark" ? "🌙" : "☀️";
}
applyTheme(localStorage.getItem("quizzy-theme") || "dark");
themeToggle.addEventListener("click", () => {
  const next =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "light"
      : "dark";
  applyTheme(next);
  localStorage.setItem("quizzy-theme", next);
});

// ── Start ─────────────────────────────────────────────────────────
id("startBtn").addEventListener("click", startQuiz);

function startQuiz() {
  let pool = QUESTIONS;
  if (state.category !== "all")
    pool = pool.filter((q) => q.category === state.category);
  if (state.difficulty !== "all")
    pool = pool.filter((q) => q.difficulty === state.difficulty);

  if (pool.length === 0) {
    alert("No questions match your filters. Try different settings!");
    return;
  }

  // Shuffle and pick
  pool = [...pool].sort(() => Math.random() - 0.5);
  state.questions = pool.slice(0, Math.min(parseInt(state.count), pool.length));
  state.current = 0;
  state.score = 0;
  state.history = [];

  show("quiz");
  renderQuestion();
}

// ── Timer ─────────────────────────────────────────────────────────
function startTimer() {
  state.timeLeft = 15;
  clearInterval(state.timer);
  updateTimerUI();

  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerUI();
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      if (!state.answered) timeOut();
    }
  }, 1000);
}

function updateTimerUI() {
  const pct = (state.timeLeft / 15) * 100;
  id("timerBar").style.width = pct + "%";
  id("timerBar").style.background =
    state.timeLeft > 8
      ? "var(--accent)"
      : state.timeLeft > 4
        ? "var(--medium)"
        : "var(--hard)";
  id("timerNum").textContent = state.timeLeft;
  id("timerNum").style.color =
    state.timeLeft > 8
      ? "var(--accent)"
      : state.timeLeft > 4
        ? "var(--medium)"
        : "var(--hard)";
}

function timeOut() {
  state.answered = true;
  const q = state.questions[state.current];
  disableAnswers();
  revealAnswer(q.answer);
  showFeedback(
    false,
    `⏰ Time's up! The answer was: <strong>${q.options[q.answer]}</strong>`,
  );
  state.history.push({
    q: q.q,
    chosen: null,
    correct: q.answer,
    options: q.options,
    right: false,
  });
}

// ── Render Question ───────────────────────────────────────────────
function renderQuestion() {
  const q = state.questions[state.current];
  const tot = state.questions.length;

  id("qCounter").textContent = `${state.current + 1} / ${tot}`;
  id("qCategory").textContent =
    q.category.charAt(0).toUpperCase() + q.category.slice(1);
  id("questionText").textContent = q.q;
  id("progressBar").style.width = `${(state.current / tot) * 100}%`;
  id("scoreDisplay").textContent = state.score;

  const tag = id("difficultyTag");
  tag.textContent =
    q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);
  tag.className = `difficulty-tag ${q.difficulty}`;

  // Shuffle answer options display
  const indices = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  const grid = id("answersGrid");
  grid.innerHTML = "";

  indices.forEach((i) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = q.options[i];
    btn.dataset.index = i;
    btn.addEventListener("click", () => selectAnswer(i, q));
    grid.appendChild(btn);
  });

  id("feedback").classList.add("hidden");
  state.answered = false;
  startTimer();
}

// ── Answer Selection ──────────────────────────────────────────────
function selectAnswer(chosen, q) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timer);

  const correct = chosen === q.answer;
  if (correct) state.score++;

  disableAnswers();
  markAnswer(chosen, q.answer);

  const msg = correct
    ? `✅ Correct! Well done!`
    : `❌ Wrong! The correct answer was: <strong>${q.options[q.answer]}</strong>`;

  showFeedback(correct, msg);
  state.history.push({
    q: q.q,
    chosen,
    correct: q.answer,
    options: q.options,
    right: correct,
  });
}

function disableAnswers() {
  id("answersGrid")
    .querySelectorAll(".answer-btn")
    .forEach((b) => (b.disabled = true));
}

function markAnswer(chosen, correct) {
  id("answersGrid")
    .querySelectorAll(".answer-btn")
    .forEach((btn) => {
      const i = parseInt(btn.dataset.index);
      if (i === correct) btn.classList.add("correct");
      else if (i === chosen) {
        btn.classList.add("wrong");
        btn.classList.add("shake");
      }
    });
}

function revealAnswer(correct) {
  id("answersGrid")
    .querySelectorAll(".answer-btn")
    .forEach((btn) => {
      if (parseInt(btn.dataset.index) === correct) btn.classList.add("reveal");
    });
}

function showFeedback(correct, msg) {
  const fb = id("feedback");
  fb.classList.remove("hidden");
  id("feedbackIcon").textContent = correct ? "🎉" : "😬";
  id("feedbackText").innerHTML = msg;
  id("scoreDisplay").textContent = state.score;
}

// ── Next ──────────────────────────────────────────────────────────
id("nextBtn").addEventListener("click", () => {
  state.current++;
  if (state.current >= state.questions.length) showResults();
  else renderQuestion();
});

// ── Results ───────────────────────────────────────────────────────
function showResults() {
  clearInterval(state.timer);
  const total = state.questions.length;
  const score = state.score;
  const percent = Math.round((score / total) * 100);

  id("resultNum").textContent = score;
  id("resultTotal").textContent = `/ ${total}`;
  id("resultPercent").textContent = `${percent}% correct`;

  let emoji, title, message;
  if (percent === 100) {
    emoji = "🏆";
    title = "PERFECT!";
    message = "Flawless! You got every single question right. Absolute legend!";
  } else if (percent >= 80) {
    emoji = "🥇";
    title = "EXCELLENT!";
    message = "Outstanding performance! You really know your stuff.";
  } else if (percent >= 60) {
    emoji = "🥈";
    title = "GOOD JOB!";
    message = "Solid effort! A bit more practice and you'll be unstoppable.";
  } else if (percent >= 40) {
    emoji = "🥉";
    title = "NOT BAD!";
    message = "Keep going! Every quiz makes you smarter. Try again!";
  } else {
    emoji = "📚";
    title = "KEEP STUDYING!";
    message = "Tough round! But that's how we learn. Give it another shot!";
  }

  id("resultEmoji").textContent = emoji;
  id("resultTitle").textContent = title;
  id("resultMessage").textContent = message;

  // Breakdown
  const breakdown = id("resultsBreakdown");
  breakdown.innerHTML = "";
  state.history.forEach((h) => {
    const div = document.createElement("div");
    div.className = `breakdown-item ${h.right ? "breakdown-correct" : "breakdown-wrong"}`;
    div.innerHTML = `
      <div class="breakdown-icon">${h.right ? "✅" : "❌"}</div>
      <div>
        <div class="breakdown-q">${h.q}</div>
        <div class="breakdown-a">
          ${
            h.right
              ? h.options[h.correct]
              : `Your answer: ${h.chosen !== null ? h.options[h.chosen] : "No answer"} · Correct: ${h.options[h.correct]}`
          }
        </div>
      </div>`;
    breakdown.appendChild(div);
  });

  show("results");
}

// ── Retry / Home ──────────────────────────────────────────────────
id("retryBtn").addEventListener("click", startQuiz);
id("homeBtn").addEventListener("click", () => show("home"));
