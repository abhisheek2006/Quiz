const sets = [
  {
    title: "Precast Basics",
    questions: [
      ["What does the word precast mean?", ["Concrete cast at the construction site", "Concrete cast before reaching the construction site", "Concrete mixed with plastic", "Concrete without cement"], 1],
      ["What are the main ingredients of concrete?", ["Cement, sand, aggregates and water", "Wood, sand and water", "Cement and plastic", "Soil and water"], 0],
      ["Which is a major advantage of precast construction?", ["More construction waste", "Longer construction time", "Faster construction", "More labour requirement"], 2],
      ["Can precast concrete panels be used for boundary walls?", ["No", "Yes", "Only indoors", "Only underwater"], 1],
      ["Where are precast products generally manufactured?", ["In a factory or casting yard", "Only on roads", "Inside offices", "Underwater"], 0],
      ["If a concrete member is under tension, how does steel reinforcement help?", ["It makes the concrete softer", "It improves the member’s resistance to tension", "It changes the concrete colour", "It replaces the cement"], 1],
      ["A project needs many identical wall panels and less work at the site. Why might precast suit it?", ["Panels can be produced repeatedly in moulds, then installed at the site", "Every panel must be shaped by hand at the site", "Precast removes the need for foundations", "Precast panels do not need to be transported"], 0],
    ],
  },
  {
    title: "Construction Knowledge",
    questions: [
      ["What is the full form of RCC?", ["Ready Concrete Construction", "Reinforced Cement Concrete", "Rapid Cement Compound", "Reinforced Concrete Coating"], 1],
      ["Which material is commonly used to reinforce RCC?", ["Glass", "Wood", "Steel", "Plastic"], 2],
      ["What is the purpose of curing concrete?", ["To help concrete gain strength", "To change its colour", "To make it lighter", "To remove cement"], 0],
      ["Which of these can be made using precast concrete?", ["Boundary walls", "Sheds", "Toilet blocks", "All of the above"], 3],
      ["What is a mould used for in precast manufacturing?", ["To transport concrete", "To give concrete its required shape", "To paint concrete", "To break concrete"], 1],
      ["What does M20 indicate in concrete?", ["A concrete grade", "A type of cement bag", "A machine model", "A wall design"], 0],
      ["A new precast unit has many small voids on its surface after the mould is removed. Which production step should be reviewed first?", ["Concrete compaction during casting", "The paint colour", "The delivery route", "The office lighting"], 0],
    ],
  },
  {
    title: "Smart Construction Challenge",
    questions: [
      ["Which construction method can help reduce on-site construction time?", ["Traditional brickwork only", "Precast construction", "Manual stone cutting", "Unplanned construction"], 1],
      ["What is one benefit of manufacturing precast products in a controlled yard?", ["Better control over production quality", "More weather interruptions", "No need for supervision", "No need for curing"], 0],
      ["Which of these is important for good-quality concrete?", ["Proper mix proportions", "Proper compaction", "Proper curing", "All of the above"], 3],
      ["What is a boundary wall mainly used for?", ["Cooking food", "Protecting and enclosing a property", "Storing water", "Generating electricity"], 1],
      ["Which of these can help make construction more time-efficient?", ["Delaying material supply", "Repeatedly changing designs", "Using ready-manufactured precast components", "Avoiding planning"], 2],
      ["What is the main purpose of a concrete vibrator?", ["To remove air voids and compact concrete", "To dry concrete instantly", "To paint the surface", "To cut reinforcement"], 0],
      ["A boundary wall must meet a budget, last well, and be installed on schedule. What is the best way to compare proposals?", ["Choose only the lowest initial price", "Compare quality, total cost, and installation time against the project needs", "Choose only the tallest wall", "Ignore the installation schedule"], 1],
    ],
  },
  {
    title: "Precast Products & Applications",
    questions: [
      ["Which item is commonly manufactured using precast concrete?", ["RCC manhole cover", "Paper bag", "Mobile phone", "Wool blanket"], 0],
      ["What is a common precast solution for carrying storm water?", ["Concrete drainage channel", "Timber shelf", "Glass panel", "Plastic chair"], 0],
      ["What is a main use of a precast boundary wall panel?", ["Enclosing a property", "Heating a room", "Filtering drinking water", "Supporting a mobile phone"], 0],
      ["When are precast components usually installed at the project site?", ["After they are cast and ready for delivery", "Before they are designed", "While still being mixed", "Before the mould is made"], 0],
      ["Which component can be precast for use in a building?", ["Stair flight", "Paper carton", "Fabric roll", "Plastic bottle"], 0],
      ["A site needs a prefabricated sanitation facility delivered ready to place. Which product fits best?", ["Precast toilet block", "Loose sand pile", "Glass window", "Wooden shelf"], 0],
      ["A drainage route needs to carry water and provide an inspection point. Which precast combination best fits?", ["Drainage channel or pipe with an inspection chamber and cover", "Boundary panel with a roof tile", "Stair flight with a window frame", "Wall panel with a door handle"], 0],
    ],
  },
  {
    title: "Quality & Production",
    questions: [
      ["What helps a precast yard produce consistent components?", ["Controlled production procedures", "Changing ingredients at random", "Skipping measurements", "Using unclean moulds"], 0],
      ["Which method is commonly used to compact fresh concrete in a precast mould?", ["Vibration", "Painting", "Freezing", "Sanding"], 0],
      ["What should a concrete mix design set out?", ["The proportions of the mix materials", "The colour of the mould only", "The crane route", "The delivery driver’s schedule"], 0],
      ["Why is concrete kept moist during curing?", ["To support proper strength development", "To make it set instantly", "To remove the aggregates", "To soften the reinforcement"], 0],
      ["What does a mould control during precast production?", ["The shape and dimensions of the component", "The weather outside", "The truck speed", "The colour of the crane"], 0],
      ["When should a precast component be checked against its requirements?", ["During production and before dispatch", "Only after the project is finished", "Never, if it looks smooth", "Only when it rains"], 0],
      ["A reinforced precast member cracks under load even though its outside dimensions are correct. Which check is most relevant?", ["Check reinforcement size and position against the approved design", "Check only the surface colour", "Check the truck’s fuel level", "Check the mould’s paint brand"], 0],
    ],
  },
  {
    title: "Site Safety & Planning",
    questions: [
      ["What should be confirmed before lifting a precast unit?", ["The lift plan, unit weight, and lifting points", "The paint colour", "The lunch schedule", "The office furniture layout"], 0],
      ["Who should operate lifting equipment on site?", ["A trained and authorized operator", "Any available visitor", "The newest person on site", "No one; the load should be pushed"], 0],
      ["What helps protect people during a precast lift?", ["Keep people clear of the suspended load", "Stand under the load to guide it", "Walk beneath the crane boom", "Remove the warning barriers"], 0],
      ["Why coordinate delivery timing with installation planning?", ["To have components ready when the site can receive them", "To leave components blocking the access road", "To avoid checking the delivery", "To send the wrong components first"], 0],
      ["What should be checked before installing a precast wall panel?", ["That its foundation and support points are ready", "That the lawn has been watered", "That the component is repainted", "That the crane is moved away"], 0],
      ["Why follow the approved connection details when joining precast units?", ["To assemble the units as designed", "To make each joint different", "To avoid using the drawings", "To reduce the panel dimensions"], 0],
      ["Panels arrive before the foundation and crew are ready. What is the safest next step?", ["Store them in a planned safe area and schedule lifting after site readiness is confirmed", "Lift them onto an unfinished foundation", "Leave them across the site access road", "Ask workers to stand beneath the suspended panels"], 0],
    ],
  },
];

const letters = ["A", "B", "C", "D"];
const recordKey = "precast-quiz-qualifying-scores";
const $ = id => document.getElementById(id);

let setIndex = 0, questionIndex = 0, score = 0, correctStreak = 0, selected = null, locked = false, answers = [], currentQuestions = [], timerSeconds = 50, timerInterval = null;

function stopTimer() {
  if (timerInterval !== null) window.clearInterval(timerInterval);
  timerInterval = null;
}

function setBotMood(mood) {
  $("bot-face").dataset.mood = mood;
}

function setBotStatus(status) {
  $("bot-status").textContent = status;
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
  setBotMood("encourage");
  setBotStatus("TIME’S UP · KEEP GOING");
  $("feedback").textContent = "Time’s up, but that’s okay! Take a breath and keep going—you’ve got this.";
  $("feedback").className = "feedback bot-bubble bad";
  $("floating-bot").classList.add("has-message");
  score = calculateScore();
  $("score-side").textContent = score;
  $("next-button").disabled = false;
}

function showView(id) {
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
  currentQuestions = shuffle(sets[setIndex].questions.map(([prompt, options, answer], originalIndex) => {
    const choices = shuffle(options.map((text, originalIndex) => ({ text, correct: originalIndex === answer })));
    const difficulty = originalIndex < 5 ? "EASY" : originalIndex === 5 ? "MEDIUM" : "HARD";
    return [prompt, choices.map(choice => choice.text), choices.findIndex(choice => choice.correct), difficulty];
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
  selected = null;
  locked = false;
  timerSeconds = 50;
  updateTimerDisplay();
  const [prompt, choices, , difficulty] = currentQuestions[questionIndex];
  $("question-current").textContent = questionIndex + 1;
  $("question-number").textContent = String(questionIndex + 1).padStart(2, "0");
  const difficultyTag = $("question-difficulty");
  difficultyTag.textContent = difficulty;
  difficultyTag.className = `difficulty-tag ${difficulty.toLowerCase()}`;
  difficultyTag.hidden = difficulty === "HARD";
  $("question-text").textContent = prompt;
  $("progress-fill").style.width = `${questionIndex / 7 * 100}%`;
  $("feedback").className = "feedback bot-bubble";
  $("feedback").textContent = "Pick an answer. I’m cheering for you!";
  setBotMood("ready");
  setBotStatus("READY WHEN YOU ARE");
  $("floating-bot").classList.remove("has-message");
  $("next-button").disabled = true;
  $("next-button").innerHTML = questionIndex === 6 ? 'See my score <span>→</span>' : 'Continue <span>→</span>';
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
    setBotMood("celebrate");
    setBotStatus(correctStreak >= 2 ? `🔥 ${correctStreak} IN A ROW!` : "✨ CORRECT ANSWER!");
    $("feedback").textContent = correctStreak >= 4
      ? `Amazing! ${correctStreak} correct in a row — unstoppable!`
      : correctStreak === 3
        ? "Three in a row! You’re building like a champion!"
        : correctStreak === 2
          ? "Two in a row! You’ve got this!"
          : "That’s right — great job! Keep it going!";
    $("feedback").classList.add("good");
    if (correctStreak === 4) celebrate();
  } else {
    correctStreak = 0;
    setBotMood("encourage");
    setBotStatus("YOU’VE GOT THIS");
    $("feedback").textContent = "Not quite, and that’s okay! Every try helps you learn. Keep going—you’ve got this.";
    $("feedback").classList.add("bad");
  }
  $("floating-bot").classList.add("has-message");
  $("score-side").textContent = score;
  $("next-button").disabled = false;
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
  $("certificate-marks").textContent = `${score} / 7`;
  $("certificate-date").textContent = certificateDate;
  const faces = ["😭", "😞", "😟", "😕", "🙂", "😄", "🤩", "🥳"];
  $("result-face").textContent = faces[score];
  $("result-face").setAttribute("aria-label", `${faces[score]} for ${score} correct answers`);
  $("score-final").textContent = score;
  $("accuracy").textContent = `${Math.round(score / 7 * 100)}%`;
  $("result-title").textContent = score === 0 ? "Better luck next time." : score === 7 ? "Perfect score." : score >= 5 ? "You’re a champion." : score >= 3 ? "Great effort." : "Keep building.";
  $("result-message").textContent = score === 0
    ? "Better luck next time! Give it another try."
    : score < 3
      ? `You got ${score} out of 7 right. Get 3 or more to earn your certificate.`
      : `You got ${score} out of 7 right.`;

  let records = [];
  try { records = JSON.parse(localStorage.getItem(recordKey) || "[]"); } catch { records = []; }
  records = records.filter(record => record.total === 7 && record.score >= 5);
  if (score >= 5) {
    records.unshift({ name: "Player", score, total: 7, set: sets[setIndex].title, date: new Date().toLocaleDateString() });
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
$("next-button").addEventListener("click", () => {
  if (questionIndex === 6) finishGame();
  else { questionIndex++; renderQuestion(); }
});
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
