const sets = [
  {
    title: "Precast Basics",
    tagline: "ARE YOU A PRECAST CHAMPION?",
    questions: [
      ["What does the word precast mean?", ["Concrete cast at the construction site", "Concrete cast before reaching the construction site", "Concrete mixed with plastic", "Concrete without cement"], 1],
      ["What are the main ingredients of concrete?", ["Cement, sand, aggregates and water", "Wood, sand and water", "Cement and plastic", "Soil and water"], 0],
      ["Which is a major advantage of precast construction?", ["More construction waste", "Longer construction time", "Faster construction", "More labour requirement"], 2],
      ["Can precast concrete panels be used for boundary walls?", ["No", "Yes", "Only indoors", "Only underwater"], 1],
      ["Where are precast products generally manufactured?", ["In a factory or casting yard", "Only on roads", "Inside offices", "Underwater"], 0],
      ["What is the purpose of reinforcement in RCC products?", ["To change the colour", "To increase weight only", "To improve tensile resistance", "To make concrete softer"], 2],
      ["Can precast concrete products be made in different designs?", ["No", "Yes", "Only in square shapes", "Only in round shapes"], 1],
    ],
  },
  {
    title: "Construction Knowledge",
    tagline: "HOW MUCH DO YOU KNOW ABOUT CONSTRUCTION?",
    questions: [
      ["What is the full form of RCC?", ["Ready Concrete Construction", "Reinforced Cement Concrete", "Rapid Cement Compound", "Reinforced Concrete Coating"], 1],
      ["Which material is commonly used to reinforce RCC?", ["Glass", "Wood", "Steel", "Plastic"], 2],
      ["What is the purpose of curing concrete?", ["To help concrete gain strength", "To change its colour", "To make it lighter", "To remove cement"], 0],
      ["Which of these can be made using precast concrete?", ["Boundary walls", "Sheds", "Toilet blocks", "All of the above"], 3],
      ["What is a mould used for in precast manufacturing?", ["To transport concrete", "To give concrete its required shape", "To paint concrete", "To break concrete"], 1],
      ["What does M20 indicate in concrete?", ["A concrete grade", "A type of cement bag", "A machine model", "A wall design"], 0],
      ["Which method is commonly used to compact concrete in precast production?", ["Painting", "Heating", "Vibration", "Freezing"], 2],
    ],
  },
  {
    title: "Smart Construction Challenge",
    tagline: "ARE YOU READY TO BUILD SMARTER?",
    questions: [
      ["Which construction method can help reduce on-site construction time?", ["Traditional brickwork only", "Precast construction", "Manual stone cutting", "Unplanned construction"], 1],
      ["What is one benefit of manufacturing precast products in a controlled yard?", ["Better control over production quality", "More weather interruptions", "No need for supervision", "No need for curing"], 0],
      ["Which of these is important for good-quality concrete?", ["Proper mix proportions", "Proper compaction", "Proper curing", "All of the above"], 3],
      ["What is a boundary wall mainly used for?", ["Cooking food", "Protecting and enclosing a property", "Storing water", "Generating electricity"], 1],
      ["Which of these can help make construction more time-efficient?", ["Delaying material supply", "Repeatedly changing designs", "Using ready-manufactured precast components", "Avoiding planning"], 2],
      ["What is the main purpose of a concrete vibrator?", ["To remove air voids and compact concrete", "To dry concrete instantly", "To paint the surface", "To cut reinforcement"], 0],
      ["Which factor should a customer consider before choosing a boundary wall?", ["Cost", "Quality", "Installation time", "All of the above"], 3],
    ],
  },
  {
    title: "Precast Products & Applications",
    tagline: "WHERE CAN PRECAST TAKE YOU?",
    questions: [
      ["Which item is commonly manufactured using precast concrete?", ["RCC manhole cover", "Paper bag", "Mobile phone", "Wool blanket"], 0],
      ["What is a common precast solution for carrying storm water?", ["Concrete drainage channel", "Timber shelf", "Glass panel", "Plastic chair"], 0],
      ["What is a main use of a precast boundary wall panel?", ["Enclosing a property", "Heating a room", "Filtering drinking water", "Supporting a mobile phone"], 0],
      ["When are precast components usually installed at the project site?", ["After they are cast and ready for delivery", "Before they are designed", "While still being mixed", "Before the mould is made"], 0],
      ["Which precast product provides access to an underground inspection chamber?", ["Manhole cover", "Roof tile", "Window frame", "Door handle"], 0],
      ["Which is an example of a larger precast building component?", ["Toilet block", "Paper carton", "Fabric roll", "Plastic bottle"], 0],
      ["Can precast concrete be used in drainage systems?", ["Yes, for products such as pipes and channels", "No, concrete cannot be used near water", "Only for indoor walls", "Only during dry weather"], 0],
    ],
  },
  {
    title: "Quality & Production",
    tagline: "GOOD CONCRETE STARTS WITH GOOD PROCESS.",
    questions: [
      ["What helps a precast yard produce consistent components?", ["Controlled production procedures", "Changing ingredients at random", "Skipping measurements", "Using unclean moulds"], 0],
      ["Which method is commonly used to compact fresh concrete in a precast mould?", ["Vibration", "Painting", "Freezing", "Sanding"], 0],
      ["What should a concrete mix design set out?", ["The proportions of the mix materials", "The colour of the mould only", "The crane route", "The delivery driver’s schedule"], 0],
      ["Why is concrete kept moist during curing?", ["To support proper strength development", "To make it set instantly", "To remove the aggregates", "To soften the reinforcement"], 0],
      ["What does a mould control during precast production?", ["The shape and dimensions of the component", "The weather outside", "The truck speed", "The colour of the crane"], 0],
      ["When should a precast component be checked against its requirements?", ["During production and before dispatch", "Only after the project is finished", "Never, if it looks smooth", "Only when it rains"], 0],
      ["Why does reinforcement need to be placed as specified?", ["So it is in the intended position within the concrete", "So the concrete changes colour", "So the mould can be skipped", "So curing is unnecessary"], 0],
    ],
  },
  {
    title: "Site Safety & Planning",
    tagline: "PLAN THE LIFT. PROTECT THE CREW.",
    questions: [
      ["What should be confirmed before lifting a precast unit?", ["The lift plan, unit weight, and lifting points", "The paint colour", "The lunch schedule", "The office furniture layout"], 0],
      ["Who should operate lifting equipment on site?", ["A trained and authorized operator", "Any available visitor", "The newest person on site", "No one; the load should be pushed"], 0],
      ["What helps protect people during a precast lift?", ["Keep people clear of the suspended load", "Stand under the load to guide it", "Walk beneath the crane boom", "Remove the warning barriers"], 0],
      ["Why coordinate delivery timing with installation planning?", ["To have components ready when the site can receive them", "To leave components blocking the access road", "To avoid checking the delivery", "To send the wrong components first"], 0],
      ["What should be checked before installing a precast wall panel?", ["That its foundation and support points are ready", "That the lawn has been watered", "That the component is repainted", "That the crane is moved away"], 0],
      ["Why follow the approved connection details when joining precast units?", ["To assemble the units as designed", "To make each joint different", "To avoid using the drawings", "To reduce the panel dimensions"], 0],
      ["What is a benefit of coordinating design, production, delivery, and installation?", ["A smoother and more efficient construction process", "More unplanned site work", "Extra handling for every component", "Less communication between teams"], 0],
    ],
  },
];

const letters = ["A", "B", "C", "D"];
const recordKey = "precast-quiz-qualifying-scores";
const $ = id => document.getElementById(id);

let setIndex = 0, questionIndex = 0, score = 0, selected = null, locked = false, player = "", answers = [], timerSeconds = 50, timerInterval = null;

function stopTimer() {
  if (timerInterval !== null) window.clearInterval(timerInterval);
  timerInterval = null;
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
  const correct = sets[setIndex].questions[questionIndex][2];
  $("answer-list").querySelectorAll(".answer-option").forEach((button, i) => {
    button.disabled = true;
    if (i === correct) button.classList.add("correct");
  });
  $("feedback").textContent = `Time is up. The correct answer is ${letters[correct]}.`;
  $("feedback").className = "feedback bad";
  $("next-button").disabled = false;
}

function showView(id) {
  document.querySelectorAll(".view").forEach(view => view.classList.add("hidden"));
  $(id).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function startGame() {
  stopTimer();
  setIndex = Math.floor(Math.random() * sets.length);
  sets[setIndex].questions = shuffle(sets[setIndex].questions.map(([prompt, options, answer]) => {
    const choices = shuffle(options.map((text, originalIndex) => ({ text, correct: originalIndex === answer })));
    return [prompt, choices.map(choice => choice.text), choices.findIndex(choice => choice.correct)];
  }));
  questionIndex = 0;
  score = 0;
  answers = [];
  $("set-number").textContent = `SET ${setIndex + 1} OF ${sets.length}`;
  $("set-title").textContent = sets[setIndex].title;
  $("set-tagline").textContent = sets[setIndex].tagline;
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
  const [prompt, choices] = sets[setIndex].questions[questionIndex];
  $("question-current").textContent = questionIndex + 1;
  $("question-number").textContent = String(questionIndex + 1).padStart(2, "0");
  $("question-text").textContent = prompt;
  $("progress-fill").style.width = `${questionIndex / 7 * 100}%`;
  $("feedback").className = "feedback";
  $("feedback").textContent = "Choose your answer";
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
  const correct = sets[setIndex].questions[questionIndex][2];
  const buttons = [...$("answer-list").querySelectorAll(".answer-option")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === correct) button.classList.add("correct");
    else if (i === selected) button.classList.add("wrong");
  });
  if (choice === correct) {
    score++;
    $("feedback").textContent = "That’s right — nice one.";
    $("feedback").classList.add("good");
  } else {
    $("feedback").textContent = `The correct answer is ${letters[correct]}.`;
    $("feedback").classList.add("bad");
  }
  $("score-side").textContent = score;
  $("next-button").disabled = false;
}

function finishGame() {
  stopTimer();
  showView("result");
  const faces = ["😭", "😞", "😟", "😕", "🙂", "😄", "🤩", "🥳"];
  $("result-face").textContent = faces[score];
  $("result-face").setAttribute("aria-label", `${faces[score]} for ${score} correct answers`);
  $("score-final").textContent = score;
  $("accuracy").textContent = `${Math.round(score / 7 * 100)}%`;
  $("result-title").textContent = score === 7 ? "Perfect score." : score >= 5 ? "You’re a champion." : score >= 3 ? "Great effort." : "Keep building.";
  $("result-message").textContent = `${player ? `${player}, you` : "You"} got ${score} out of 7 right in ${sets[setIndex].title}.`;
  $("score-rounds").innerHTML = `<div class="score-round"><span>${sets[setIndex].title}</span><b>${score} / 7</b></div>`;

  let records = [];
  try { records = JSON.parse(localStorage.getItem(recordKey) || "[]"); } catch { records = []; }
  records = records.filter(record => record.total === 7 && record.score >= 5);
  if (score >= 5) {
    records.unshift({ name: player || "Player", score, total: 7, set: sets[setIndex].title, date: new Date().toLocaleDateString() });
    records = records.slice(0, 20);
    try { localStorage.setItem(recordKey, JSON.stringify(records)); } catch { /* The result still appears if storage is unavailable. */ }
    $("record-note").textContent = "Your qualifying score has been saved on this device.";
    $("record-note").classList.add("qualified");
    celebrate();
  } else {
    $("record-note").textContent = "Get 5 or more right to qualify and join the score list.";
    $("record-note").classList.remove("qualified");
    clearCelebration();
  }
  $("record-list").innerHTML = records.length
    ? records.slice(0, 5).map(record => `<div class="saved-record"><span>${escapeText(record.name)} <small>${escapeText(record.set || "Precast quiz")} · ${escapeText(record.date || "")}</small></span><b>${record.score}/${record.total || 7}</b></div>`).join("")
    : '<div class="no-records">Scores of 5/7 or better appear here.</div>';
}

function escapeText(value) {
  const node = document.createElement("span");
  node.textContent = String(value);
  return node.innerHTML;
}

function clearCelebration() { $("celebration-layer").replaceChildren(); }

function celebrate() {
  clearCelebration();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = $("celebration-layer");
  const leftPopper = document.createElement("span");
  leftPopper.className = "party-popper popper-left";
  leftPopper.textContent = "🎉";
  const rightPopper = document.createElement("span");
  rightPopper.className = "party-popper popper-right";
  rightPopper.textContent = "🎊";
  layer.append(leftPopper, rightPopper);
  const colors = ["#ff9f0a", "#30c759", "#0a84ff", "#ff375f", "#bf5af2", "#ffd60a"];
  for (let i = 0; i < 72; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}vw`);
    piece.style.setProperty("--drift", `${(Math.random() - .5) * 260}px`);
    piece.style.setProperty("--delay", `${Math.random() * .75}s`);
    piece.style.setProperty("--duration", `${2.2 + Math.random() * 2.3}s`);
    piece.style.setProperty("--piece-color", colors[i % colors.length]);
    piece.style.setProperty("--rotation", `${Math.random() * 700 - 350}deg`);
    piece.classList.toggle("round", i % 3 === 0);
    layer.append(piece);
  }
  window.setTimeout(clearCelebration, 5500);
}

$("start-form").addEventListener("submit", event => {
  event.preventDefault();
  player = $("player-name").value.trim();
  startGame();
});
$("next-button").addEventListener("click", () => {
  answers[questionIndex] = selected;
  if (questionIndex === 6) finishGame();
  else { questionIndex++; renderQuestion(); }
});
$("restart-button").addEventListener("click", () => { clearCelebration(); showView("welcome"); });
$("quit-button").addEventListener("click", () => { stopTimer(); showView("welcome"); });
