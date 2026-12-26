const sets = [
  {
    "title": "Set 1",
    "questions": [
      [
        "What is precast?",
        [
          "Ready-made concrete",
          "Wooden structure",
          "Plastic product",
          "Glass product"
        ],
        0
      ],
      [
        "Where are precast products made?",
        [
          "River",
          "Factory",
          "Forest",
          "Road"
        ],
        1
      ],
      [
        "What is concrete made of?",
        [
          "Wood and water",
          "Plastic and sand",
          "Cement, sand, stone and water",
          "Soil and oil"
        ],
        2
      ],
      [
        "What is a precast boundary wall made of?",
        [
          "Wood",
          "Bamboo",
          "Glass",
          "Concrete panels and columns"
        ],
        3
      ],
      [
        "What is a major benefit of precast?",
        [
          "Saves time",
          "Takes more time",
          "Needs no cement",
          "Needs no workers"
        ],
        0
      ]
    ]
  },
  {
    "title": "Set 2",
    "questions": [
      [
        "What marks a property's boundary?",
        [
          "Roof",
          "Boundary wall",
          "Floor",
          "Ceiling"
        ],
        1
      ],
      [
        "What reinforces RCC concrete?",
        [
          "Paper",
          "Wood",
          "Steel",
          "Cloth"
        ],
        2
      ],
      [
        "Why is water added to concrete?",
        [
          "For colour",
          "For smell",
          "For decoration",
          "For reaction with cement"
        ],
        3
      ],
      [
        "Why is concrete cured?",
        [
          "To gain strength",
          "To change colour",
          "To reduce weight",
          "To remove cement"
        ],
        0
      ],
      [
        "What holds precast wall panels?",
        [
          "Windows",
          "Columns",
          "Doors",
          "Pipes"
        ],
        1
      ]
    ]
  },
  {
    "title": "Set 3",
    "questions": [
      [
        "What is used to make concrete strong?",
        [
          "Plastic",
          "Stone chips",
          "Paper",
          "Cloth"
        ],
        1
      ],
      [
        "Which machine is used to mix concrete?",
        [
          "Crane",
          "Tractor",
          "Concrete mixer",
          "Excavator"
        ],
        2
      ],
      [
        "Where are precast panels cast?",
        [
          "Casting yard",
          "River",
          "Road",
          "Garden"
        ],
        0
      ],
      [
        "Can precast panels have different designs?",
        [
          "No",
          "Yes",
          "Only one design",
          "Only round designs"
        ],
        1
      ],
      [
        "What is one advantage of factory production?",
        [
          "More wastage",
          "Less control",
          "Better quality control",
          "No curing needed"
        ],
        2
      ]
    ]
  }
];

const letters = ["A", "B", "C", "D"];
const recordKey = "precast-quiz-qualifying-scores";
const $ = id => document.getElementById(id);

let setIndex = 0, questionIndex = 0, score = 0, correctStreak = 0, selected = null, locked = false, answers = [], currentQuestions = [], timerSeconds = 50, timerInterval = null, advanceTimer = null;

function stopTimer() {
  if (timerInterval !== null) window.clearInterval(timerInterval);
  timerInterval = null;
}

function stopAutoAdvance() {
  window.clearTimeout(advanceTimer);
  advanceTimer = null;
}

function advanceQuestion() {
  if (!locked || $("quiz").classList.contains("hidden")) return;
  stopAutoAdvance();
  if (questionIndex === currentQuestions.length - 1) finishGame();
  else { questionIndex++; renderQuestion(); }
}

function scheduleAutoAdvance() {
  stopAutoAdvance();
  advanceTimer = window.setTimeout(advanceQuestion, 5000);
}

function updateTimerDisplay() {
  $("timer").textContent = timerSeconds;
  $("timer-pill").style.setProperty("--timer-ratio", timerSeconds / 50);
  $("timer-pill").classList.toggle("is-warning", timerSeconds <= 10);
}

function expireQuestion() {
  if (locked) return;
  locked = true;
  stopTimer();
  answers[questionIndex] = null;
  correctStreak = 0;
  const correct = currentQuestions[questionIndex][2];
  $("answer-list").querySelectorAll(".answer-option").forEach((button, i) => {
    button.disabled = true;
    if (i === correct) button.classList.add("correct");
  });
  score = calculateScore();
  $("score-side").textContent = score;
  $("next-button").disabled = false;
  scheduleAutoAdvance();
}

function showView(id) {
  if (id !== "quiz") stopAutoAdvance();
  document.querySelectorAll(".view").forEach(view => view.classList.add("hidden"));
  $(id).classList.remove("hidden");
  document.body.classList.toggle("quiz-active", id === "quiz");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function calculateScore() {
  return currentQuestions.reduce((total, question, index) => total + (answers[index] === question[2] ? 1 : 0), 0);
}

function initializePhotoShuffle() {
  const photos = [...document.querySelectorAll(".product-gallery .project-photo")];
  if (photos.length <= 3) return;

  const deck = shuffle([...photos]);
  const visible = deck.splice(0, 3);
  const slots = ["board-slot-1", "board-slot-2", "board-slot-3"];
  let nextSlot = 0;

  photos.forEach(photo => { photo.hidden = true; });
  visible.forEach((photo, index) => {
    photo.hidden = false;
    photo.classList.add(slots[index], "is-visible");
  });

  window.setInterval(() => {
    const slot = nextSlot;
    nextSlot = (nextSlot + 1) % visible.length;
    const leaving = visible[slot];
    const entering = deck.shift();

    leaving.classList.remove("is-visible");
    leaving.classList.add("is-leaving");
    entering.hidden = false;
    entering.classList.add(slots[slot], "is-visible");
    void entering.offsetWidth;
    entering.classList.add("board-entering");
    visible[slot] = entering;
    deck.push(leaving);

    window.setTimeout(() => {
      leaving.hidden = true;
      leaving.classList.remove(slots[slot], "is-leaving");
    }, 430);
    window.setTimeout(() => entering.classList.remove("board-entering"), 700);
  }, 3600);
}

function startGame() {
  stopTimer();
  setIndex = Math.floor(Math.random() * sets.length);
  currentQuestions = shuffle(sets[setIndex].questions.map(([prompt, options, answer]) => {
    const choices = shuffle(options.map((text, originalIndex) => ({ text, correct: originalIndex === answer })));
    return [prompt, choices.map(choice => choice.text), choices.findIndex(choice => choice.correct)];
  }));
  questionIndex = 0;
  score = 0;
  correctStreak = 0;
  answers = Array(currentQuestions.length).fill(null);
  $("score-side").textContent = "0";
  showView("quiz");
  renderQuestion();
}

function renderQuestion() {
  stopTimer();
  stopAutoAdvance();
  selected = null;
  locked = false;
  timerSeconds = 50;
  updateTimerDisplay();
  const [prompt, choices] = currentQuestions[questionIndex];
  $("question-current").textContent = questionIndex + 1;
  $("question-number").textContent = String(questionIndex + 1).padStart(2, "0");
  $("question-text").textContent = prompt;
  $("progress-fill").style.width = `${questionIndex / currentQuestions.length * 100}%`;
  $("next-button").disabled = true;
  $("next-button").innerHTML = questionIndex === currentQuestions.length - 1 ? 'See my score <span>→</span>' : 'Continue <span>→</span>';
  $("answer-list").innerHTML = choices.map((choice, i) => `<button class="answer-option" type="button" data-choice="${i}"><span class="answer-letter">${letters[i]}</span><span class="answer-text">${choice}</span><span class="answer-check" aria-hidden="true"></span></button>`).join("");
  $("answer-list").querySelectorAll(".answer-option").forEach(button => button.addEventListener("click", () => choose(Number(button.dataset.choice))));
  timerInterval = window.setInterval(() => {
    timerSeconds--;
    updateTimerDisplay();
    if (timerSeconds <= 0) expireQuestion();
  }, 1000);
}

function choose(choice) {
  if (locked) return;
  selected = choice;
  locked = true;
  stopTimer();
  const correct = currentQuestions[questionIndex][2];
  answers[questionIndex] = choice;
  const buttons = [...$("answer-list").querySelectorAll(".answer-option")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === correct) button.classList.add("correct");
    else if (i === selected) button.classList.add("wrong");
  });
  score = calculateScore();
  if (choice === correct) {
    correctStreak++;
    if (correctStreak === 4) celebrate();
  } else {
    correctStreak = 0;
  }
  $("score-side").textContent = score;
  $("next-button").disabled = false;
  scheduleAutoAdvance();
}

function finishGame() {
  stopTimer();
  score = calculateScore();
  $("score-side").textContent = score;
  showView("result");
  $("certificate-section").classList.add("hidden");
  const completedAt = new Date();
  const certificateDate = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "long", year: "numeric" }).format(completedAt);
  $("certificate-name").textContent = "Quiz Participant";
  $("certificate-marks").textContent = `${score} / ${currentQuestions.length}`;
  $("certificate-date").textContent = certificateDate;
  const faces = ["😭", "😞", "😟", "🙂", "🤩", "🥳"];
  $("result-face").textContent = faces[score];
  $("result-face").setAttribute("aria-label", `${faces[score]} for ${score} correct answers`);
  $("score-final").textContent = score;
  $("accuracy").textContent = `${Math.round(score / currentQuestions.length * 100)}%`;
  $("result-title").textContent = score === 0 ? "Better luck next time." : score === currentQuestions.length ? "Perfect score." : score >= 5 ? "You’re a champion." : score >= 3 ? "Great effort." : "Keep building.";
  $("result-message").textContent = score === 0
    ? "Better luck next time! Give it another try."
    : score < 3
      ? `You got ${score} out of ${currentQuestions.length} right. Get 3 or more to earn your certificate.`
      : `You got ${score} out of ${currentQuestions.length} right.`;

  let records = [];
  try { records = JSON.parse(localStorage.getItem(recordKey) || "[]"); } catch { records = []; }
  records = records.filter(record => record.total === currentQuestions.length && record.score >= 5);
  if (score >= 5) {
    records.unshift({ name: "Player", score, total: currentQuestions.length, set: sets[setIndex].title, date: new Date().toLocaleDateString() });
    records = records.slice(0, 20);
    try { localStorage.setItem(recordKey, JSON.stringify(records)); } catch { /* The result still appears if storage is unavailable. */ }
    celebrate(true);
  } else {
    clearCelebration();
  }
}

let celebrationTimers = [];

function clearCelebration() {
  celebrationTimers.forEach(timer => window.clearTimeout(timer));
  celebrationTimers = [];
  $("celebration-layer").replaceChildren();
  document.querySelectorAll(".score-sparkle-shower").forEach(shower => shower.remove());
}

function showerScoreCard() {
  const card = document.querySelector(".score-card");
  const shower = document.createElement("div");
  shower.className = "score-sparkle-shower";
  shower.setAttribute("aria-hidden", "true");
  const colors = ["#ffbf22", "#f36a24", "#fff2b3", "#7899eb", "#ffffff"];
  for (let i = 0; i < 120; i++) {
    const sparkle = document.createElement("i");
    sparkle.className = "score-sparkle";
    sparkle.style.setProperty("--sparkle-x", `${Math.random() * 100}%`);
    sparkle.style.setProperty("--sparkle-size", `${5 + Math.random() * 8}px`);
    sparkle.style.setProperty("--sparkle-color", colors[i % colors.length]);
    sparkle.style.setProperty("--sparkle-delay", `${Math.random() * .9}s`);
    sparkle.style.setProperty("--sparkle-duration", `${1.5 + Math.random() * 1.2}s`);
    sparkle.style.setProperty("--sparkle-drift", `${(Math.random() - .5) * 48}px`);
    shower.append(sparkle);
  }
  card.append(shower);
}

function celebrate(scoreboard = false) {
  clearCelebration();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = $("celebration-layer");
  const colors = ["#f36a24", "#ffbf22", "#233f88", "#168d79", "#ff8d61", "#f9d977"];
  for (let i = 0; i < 280; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    const angle = Math.random() * Math.PI * 2;
    const distance = 70 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * .62;
    piece.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
    piece.style.setProperty("--drift", `${(Math.random() - .5) * 130}px`);
    piece.style.setProperty("--delay", `${Math.random() * .22}s`);
    piece.style.setProperty("--duration", `${2.2 + Math.random() * 1.1}s`);
    piece.style.setProperty("--piece-color", colors[i % colors.length]);
    piece.style.setProperty("--rotation", `${Math.random() * 700 - 350}deg`);
    piece.classList.toggle("round", i % 5 === 0);
    piece.classList.toggle("wide", i % 4 === 0);
    piece.classList.toggle("diamond", i % 7 === 0);
    layer.append(piece);
  }
  if (scoreboard) {
    celebrationTimers.push(window.setTimeout(() => {
      layer.replaceChildren();
      showerScoreCard();
    }, 3600));
  } else {
    celebrationTimers.push(window.setTimeout(clearCelebration, 3800));
  }
}

$("start-form").addEventListener("submit", event => {
  event.preventDefault();
  startGame();
});
initializePhotoShuffle();
$("next-button").addEventListener("click", advanceQuestion);
$("restart-button").addEventListener("click", () => { clearCelebration(); showView("welcome"); });
$("quit-button").addEventListener("click", () => { stopTimer(); showView("welcome"); });
document.addEventListener("keydown", event => {
  if (event.key === "F11") {
    event.preventDefault();
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    return;
  }
  if (event.key !== "F12") return;
  event.preventDefault();
  if (!$("result").classList.contains("hidden") && score >= 3) {
    $("certificate-section").classList.remove("hidden");
    requestAnimationFrame(() => {
      const certificate = $("certificate");
      certificate.scrollIntoView({ behavior: "smooth", block: "center" });
      certificate.focus({ preventScroll: true });
    });
  }
});
