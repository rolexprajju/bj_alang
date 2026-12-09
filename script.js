
// =====================================
// AI LANGUAGE BUDDY - MAIN JAVASCRIPT
// =====================================

const languages = {
  Hindi: {
    flag: "🇮🇳", code: "hi-IN",
    words: [
      ["नमस्ते","Hello"],["धन्यवाद","Thank you"],
      ["पानी","Water"],["किताब","Book"],
      ["दोस्त","Friend"],["विद्यालय","School"],
      ["सुंदर","Beautiful"],["परिवार","Family"]
    ],
    sentences: ["आप कैसे हैं?","मेरा नाम प्रज्वल है।","मुझे नई भाषाएँ सीखना पसंद है।"],
    casual: ["नमस्ते! आप कैसे हैं?","आज आपका दिन कैसा रहा?","आपको क्या पसंद है?"],
    formal: ["सुप्रभात। आपका स्वागत है।","कृपया अपना परिचय दीजिए।","आपसे मिलकर खुशी हुई।"]
  },
  Kannada: {
    flag: "🇮🇳", code: "kn-IN",
    words: [
      ["ನಮಸ್ಕಾರ","Hello"],["ಧನ್ಯವಾದಗಳು","Thank you"],
      ["ನೀರು","Water"],["ಪುಸ್ತಕ","Book"],
      ["ಸ್ನೇಹಿತ","Friend"],["ಶಾಲೆ","School"],
      ["ಸುಂದರ","Beautiful"],["ಕುಟುಂಬ","Family"]
    ],
    sentences: ["ನೀವು ಹೇಗಿದ್ದೀರಿ?","ನನ್ನ ಹೆಸರು ಪ್ರಜ್ವಲ್.","ನನಗೆ ಹೊಸ ಭಾಷೆಗಳನ್ನು ಕಲಿಯಲು ಇಷ್ಟ."],
    casual: ["ನಮಸ್ಕಾರ! ಹೇಗಿದ್ದೀರಾ?","ನಿಮ್ಮ ದಿನ ಹೇಗಿತ್ತು?","ನಿಮಗೆ ಏನು ಇಷ್ಟ?"],
    formal: ["ಶುಭೋದಯ. ನಿಮಗೆ ಸ್ವಾಗತ.","ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪರಿಚಯ ಮಾಡಿಕೊಳ್ಳಿ.","ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿದ್ದು ಸಂತೋಷ."]
  },
  Tamil: {
    flag: "🇮🇳", code: "ta-IN",
    words: [
      ["வணக்கம்","Hello"],["நன்றி","Thank you"],
      ["தண்ணீர்","Water"],["புத்தகம்","Book"],
      ["நண்பர்","Friend"],["பள்ளி","School"],
      ["அழகான","Beautiful"],["குடும்பம்","Family"]
    ],
    sentences: ["நீங்கள் எப்படி இருக்கிறீர்கள்?","என் பெயர் பிரஜ்வல்.","எனக்கு புதிய மொழிகளைக் கற்கப் பிடிக்கும்."],
    casual: ["வணக்கம்! எப்படி இருக்கிறீர்கள்?","உங்கள் நாள் எப்படி இருந்தது?","உங்களுக்கு என்ன பிடிக்கும்?"],
    formal: ["காலை வணக்கம். வரவேற்கிறோம்.","தயவுசெய்து உங்களை அறிமுகப்படுத்துங்கள்.","உங்களைச் சந்தித்ததில் மகிழ்ச்சி."]
  },
  Telugu: {
    flag: "🇮🇳", code: "te-IN",
    words: [
      ["నమస్కారం","Hello"],["ధన్యవాదాలు","Thank you"],
      ["నీరు","Water"],["పుస్తకం","Book"],
      ["స్నేహితుడు","Friend"],["పాఠశాల","School"],
      ["అందమైన","Beautiful"],["కుటుంబం","Family"]
    ],
    sentences: ["మీరు ఎలా ఉన్నారు?","నా పేరు ప్రజ్వల్.","నాకు కొత్త భాషలు నేర్చుకోవడం ఇష్టం."],
    casual: ["నమస్కారం! ఎలా ఉన్నారు?","ఈ రోజు ఎలా గడిచింది?","మీకు ఏమి ఇష్టం?"],
    formal: ["శుభోదయం. స్వాగతం.","దయచేసి మిమ్మల్ని మీరు పరిచయం చేసుకోండి.","మిమ్మల్ని కలవడం సంతోషంగా ఉంది."]
  },
  Malayalam: {
    flag: "🇮🇳", code: "ml-IN",
    words: [
      ["നമസ്കാരം","Hello"],["നന്ദി","Thank you"],
      ["വെള്ളം","Water"],["പുസ്തകം","Book"],
      ["സുഹൃത്ത്","Friend"],["സ്കൂൾ","School"],
      ["സുന്ദരം","Beautiful"],["കുടുംബം","Family"]
    ],
    sentences: ["സുഖമാണോ?","എന്റെ പേര് പ്രജ്വൽ എന്നാണ്.","എനിക്ക് പുതിയ ഭാഷകൾ പഠിക്കാൻ ഇഷ്ടമാണ്."],
    casual: ["നമസ്കാരം! സുഖമാണോ?","ഇന്ന് നിങ്ങളുടെ ദിവസം എങ്ങനെയിരുന്നു?","നിങ്ങൾക്ക് എന്താണ് ഇഷ്ടം?"],
    formal: ["സുപ്രഭാതം. സ്വാഗതം.","ദയവായി സ്വയം പരിചയപ്പെടുത്തുക.","നിങ്ങളെ കണ്ടതിൽ സന്തോഷം."]
  }
};

// Question bank: each question has four possible answers.
const questionBank = [
  {q:"What does Namaste mean?",a:["Hello","Goodbye","Water","Book"],correct:0},
  {q:"What is the Kannada word for water?",a:["ಪುಸ್ತಕ","ನೀರು","ಶಾಲೆ","ಮನೆ"],correct:1},
  {q:"What is the Tamil word for thank you?",a:["வணக்கம்","நன்றி","பள்ளி","நீர்"],correct:1},
  {q:"Which word means book in Telugu?",a:["నీరు","స్నేహితుడు","పుస్తకం","కుటుంబం"],correct:2},
  {q:"What is the Malayalam word for friend?",a:["വെള്ളം","സുഹൃത്ത്","സ്കൂൾ","നന്ദി"],correct:1},
  {q:"What is the Hindi word for school?",a:["विद्यालय","पानी","दोस्त","किताब"],correct:0},
  {q:"Which is the Kannada word for hello?",a:["ನೀರು","ನಮಸ್ಕಾರ","ಪುಸ್ತಕ","ಕುಟುಂಬ"],correct:1},
  {q:"What does Beautiful mean in Tamil?",a:["தண்ணீர்","அழகான","நண்பர்","பள்ளி"],correct:1},
  {q:"Which Telugu word means family?",a:["పాఠశాల","అందమైన","కుటుంబం","నీరు"],correct:2},
  {q:"What does നന്ദി mean?",a:["Hello","Thank you","Friend","School"],correct:1},
  {q:"What does ಧನ್ಯವಾದಗಳು mean?",a:["Good morning","Thank you","Water","Friend"],correct:1},
  {q:"What does பள்ளி mean?",a:["School","Family","Water","Book"],correct:0},
  {q:"What does స్నేహితుడు mean?",a:["Beautiful","Friend","Book","School"],correct:1},
  {q:"What does परिवार mean?",a:["Friend","Water","Family","Book"],correct:2},
  {q:"What does ಪುಸ್ತಕ mean?",a:["Book","Hello","School","Beautiful"],correct:0}
];

const lessons = {
  Beginner: [
    ["Basic Greetings","Learn hello, goodbye and thank you."],
    ["Numbers","Learn numbers from 1 to 20."],
    ["Daily Words","Learn useful everyday vocabulary."],
    ["Family","Learn names of family members."],
    ["Colours","Learn common colour names."]
  ],
  Intermediate: [
    ["Daily Conversations","Speak about everyday activities."],
    ["Food and Travel","Learn useful travel vocabulary."],
    ["Sentence Formation","Build simple sentences."],
    ["Grammar Basics","Practice sentence structure."],
    ["Describing People","Learn descriptive vocabulary."]
  ],
  Advanced: [
    ["Professional Speaking","Practice workplace communication."],
    ["Public Speaking","Learn presentation expressions."],
    ["Complex Sentences","Build longer sentences."],
    ["Formal Writing","Practice professional language."],
    ["Debate and Discussion","Express and support opinions."]
  ]
};

// Student data
let student = null;
let currentLevel = "Beginner";
let currentQuiz = [];
let quizIndex = 0;
let quizScore = 0;
let testIndex = 0;
let testScore = 0;
let testQuestions = [];
let wordIndex = 0;
let currentSpeech = null;

let progress = {
  xp: 0,
  lessons: 0,
  scores: 0,
  correct: 0,
  activities: 0,
  streak: 1,
  achievements: []
};

// =====================================
// LOGIN AND STORAGE
// =====================================

function login() {
  const name = document.getElementById("studentName").value.trim();

  if (!name) {
    alert("Please enter your name!");
    return;
  }

  student = name;
  localStorage.setItem("languageBuddyStudent", name);

  const saved = localStorage.getItem("languageBuddyProgress_" + name);

  progress = saved ? JSON.parse(saved) : {
    xp: 0, lessons: 0, scores: 0, correct: 0,
    activities: 0, streak: 1, achievements: []
  };

  startApp();
}

function startApp() {
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  document.getElementById("welcome").textContent = "Welcome, " + student + "! 👋";

  initializeLanguages();
  renderLanguageCards();
  renderLessons();
  updateDashboard();
  showPage("dashboard");
}

function logout() {
  if (!confirm("Are you sure you want to logout?")) return;
  student = null;
  localStorage.removeItem("languageBuddyStudent");
  document.getElementById("app").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("studentName").value = "";
}

function saveProgress() {
  if (!student) return;
  localStorage.setItem(
    "languageBuddyProgress_" + student,
    JSON.stringify(progress)
  );
  updateDashboard();
}

// =====================================
// CLOCK
// =====================================

function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent =
    now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.classList.add("hidden");
  });

  const target = document.getElementById(page);
  if (!target) return;

  target.classList.remove("hidden");

  document.querySelectorAll(".nav").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  updateDashboard();
}

document.querySelectorAll(".nav").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

// =====================================
// LANGUAGE SETUP
// =====================================

function initializeLanguages() {
  const selects = [
    "learnLanguage", "quizLanguage",
    "testLanguage", "speakLanguage", "chatLanguage"
  ];

  selects.forEach(id => {
    const select = document.getElementById(id);
    select.innerHTML = "";

    Object.keys(languages).forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = languages[name].flag + " " + name;
      select.appendChild(option);
    });
  });
}

function renderLanguageCards() {
  const container = document.getElementById("languageCards");
  container.innerHTML = "";

  Object.keys(languages).forEach(name => {
    const card = document.createElement("button");
    card.className = "language-card";

    const flag = document.createElement("span");
    flag.textContent = languages[name].flag;

    const info = document.createElement("div");
    const title = document.createElement("b");
    title.textContent = name;

    const subtitle = document.createElement("small");
    subtitle.textContent = "Start learning";

    info.append(title, subtitle);
    card.append(flag, info);

    card.addEventListener("click", () => {
      document.getElementById("learnLanguage").value = name;
      showPage("learn");
      renderLessons();
    });

    container.appendChild(card);
  });
}

// =====================================
// LEARNING LEVELS
// =====================================

function setLevel(level) {
  currentLevel = level;

  document.querySelectorAll(".level").forEach(button => {
    button.classList.toggle(
      "selected",
      button.textContent.includes(level)
    );
  });

  renderLessons();
}

function renderLessons() {
  const container = document.getElementById("lessonList");
  const language = document.getElementById("learnLanguage").value;

  document.getElementById("lessonHeading").textContent =
    currentLevel + " Lessons - " + language;

  container.innerHTML = "";

  lessons[currentLevel].forEach((lesson, index) => {
    const card = document.createElement("div");
    card.className = "lesson";

    const heading = document.createElement("h3");
    heading.textContent = "📖 " + lesson[0];

    const description = document.createElement("p");
    description.textContent = lesson[1];

    const button = document.createElement("button");
    button.textContent = "Complete Lesson";

    button.addEventListener("click", () => {
      completeLesson(language, lesson[0]);
    });

    card.append(heading, description, button);
    container.appendChild(card);
  });
}

function completeLesson(language, lessonName) {
  progress.lessons++;
  progress.xp += 10;
  progress.activities++;

  awardAchievements();
  saveProgress();

  alert(
    "🎉 Lesson completed!\n" +
    lessonName + "\nLanguage: " + language +
    "\nYou earned 10 XP!"
  );
}

// =====================================
// QUIZ SYSTEM
// =====================================

function createQuestions(level) {
  let pool = [...questionBank];

  // Intermediate and advanced modes use mixed questions.
  if (level === "Intermediate") pool.reverse();
  if (level === "Advanced") {
    pool = pool.filter((q, i) => i % 2 === 0);
  }

  // Randomize question order
  return pool.sort(() => Math.random() - 0.5).slice(0, 10);
}

function startQuiz() {
  currentQuiz = createQuestions(
    document.getElementById("quizLevel").value
  );

  quizIndex = 0;
  quizScore = 0;
  showQuizQuestion();
}

function showQuizQuestion() {
  const area = document.getElementById("quizArea");

  if (quizIndex >= currentQuiz.length) {
    area.innerHTML = `
      <h2>🏆 Quiz Completed!</h2>
      <h1>${quizScore}/${currentQuiz.length}</h1>
      <p>You earned ${quizScore * 10} XP!</p>
      <button onclick="startQuiz()">Play Again</button>
    `;

    progress.scores += quizScore;
    progress.correct += quizScore;
    progress.xp += quizScore * 10;
    progress.activities++;

    awardAchievements();
    saveProgress();
    return;
  }

  const question = currentQuiz[quizIndex];

  area.innerHTML = `
    <p>Question ${quizIndex + 1} of ${currentQuiz.length}</p>
    <h2>${question.q}</h2>
    <div id="quizOptions"></div>
    <p id="quizFeedback"></p>
  `;

  const options = document.getElementById("quizOptions");

  question.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = answer;

    button.addEventListener("click", () => {
      checkQuizAnswer(index, button);
    });

    options.appendChild(button);
  });
}

function checkQuizAnswer(index, button) {
  const question = currentQuiz[quizIndex];
  const buttons = document.querySelectorAll(".quiz-option");

  if (buttons[0].disabled) return;

  buttons.forEach(b => b.disabled = true);

  const feedback = document.getElementById("quizFeedback");

  if (index === question.correct) {
    quizScore++;
    feedback.textContent = "✅ Correct answer!";
  } else {
    feedback.textContent =
      "❌ Correct answer: " + question.a[question.correct];
  }

  const next = document.createElement("button");
  next.textContent = "Next Question →";
  next.onclick = () => {
    quizIndex++;
    showQuizQuestion();
  };

  document.getElementById("quizArea").appendChild(next);
}

// =====================================
// TEN QUESTION TEST
// =====================================

function startTest() {
  testQuestions = createQuestions("Beginner");
  testIndex = 0;
  testScore = 0;
  showTestQuestion();
}

function showTestQuestion() {
  const area = document.getElementById("testArea");

  if (testIndex >= testQuestions.length) {
    area.innerHTML = `
      <h2>Test Completed! 🎉</h2>
      <h1>${testScore}/10</h1>
      <p>Your result: ${testScore >= 7 ? "Great work!" : "Keep practicing!"}</p>
      <button onclick="startTest()">Retake Test</button>
    `;

    progress.scores += testScore;
    progress.correct += testScore;
    progress.xp += testScore * 5;
    progress.activities++;

    awardAchievements();
    saveProgress();
    return;
  }

  const q = testQuestions[testIndex];

  area.innerHTML = `
    <h3>Question ${testIndex + 1}/10</h3>
    <h2>${q.q}</h2>
    <div id="testOptions"></div>
    <p id="testFeedback"></p>
  `;

  q.a.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = answer;

    btn.onclick = () => {
      if (document.getElementById("testOptions").dataset.answered) return;

      document.getElementById("testOptions").dataset.answered = "true";

      if (index === q.correct) {
        testScore++;
        document.getElementById("testFeedback").textContent = "✅ Correct!";
      } else {
        document.getElementById("testFeedback").textContent =
          "❌ Correct answer: " + q.a[q.correct];
      }

      document.querySelectorAll("#testOptions button")
        .forEach(b => b.disabled = true);

      const next = document.createElement("button");
      next.textContent = "Next →";
      next.onclick = () => {
        testIndex++;
        showTestQuestion();
      };

      area.appendChild(next);
    };

    document.getElementById("testOptions").appendChild(btn);
  });
}

// =====================================
// PRONUNCIATION PRACTICE
// =====================================

function getSpeakData() {
  return languages[document.getElementById("speakLanguage").value];
}

function renderWord() {
  const data = getSpeakData();
  const word = data.words[wordIndex % data.words.length];

  document.getElementById("speakWord").textContent = word[0];
  document.getElementById("speakMeaning").textContent =
    "English meaning: " + word[1];

  document.getElementById("sentence").textContent =
    data.sentences[wordIndex % data.sentences.length];

  document.getElementById("speechResult").textContent =
    "Listen and repeat the word.";
}

function speakText(text, languageCode) {
  if (!("speechSynthesis" in window)) {
    alert("Speech synthesis is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageCode;
  utterance.rate = 0.85;

  window.speechSynthesis.speak(utterance);
}

function speakCurrent() {
  const data = getSpeakData();
  speakText(data.words[wordIndex % data.words.length][0], data.code);
}

function speakSentence() {
  const data = getSpeakData();
  const sentence = data.sentences[wordIndex % data.sentences.length];
  speakText(sentence, data.code);
}

function nextWord() {
  wordIndex++;
  renderWord();
}

function recognizeSpeech(callback) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech recognition is not supported in this browser. Try Chrome.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = getSpeakData().code;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  callback("Listening...");

  recognition.onresult = event => {
    const result = event.results[0][0].transcript;
    callback("You said: " + result);
    progress.activities++;
    progress.xp += 2;
    saveProgress();
  };

  recognition.onerror = event => {
    callback("Speech recognition error: " + event.error);
  };

  recognition.onend = () => {};
  recognition.start();
}

function startSpeaking() {
  recognizeSpeech(result => {
    document.getElementById("speechResult").textContent = result;
  });
}

function listenSentence() {
  recognizeSpeech(result => {
    document.getElementById("sentenceResult").textContent = result;
  });
}

document.getElementById("speakLanguage").addEventListener("change", () => {
  wordIndex = 0;
  renderWord();
});

// =====================================
// CASUAL AND FORMAL CONVERSATION
// =====================================

function addMessage(message, type) {
  const chat = document.getElementById("chatMessages");
  const div = document.createElement("div");

  div.className = type === "user" ? "user-message" : "bot-message";
  div.textContent = message;

  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  const language = document.getElementById("chatLanguage").value;
  const type = document.getElementById("chatType").value;

  setTimeout(() => {
    const response = getBuddyResponse(message, language, type);
    addMessage(response, "bot");

    progress.xp += 2;
    saveProgress();
  }, 400);
}

function getBuddyResponse(message, language, type) {
  const data = languages[language];
  const lower = message.toLowerCase();

  const greetings = ["hello", "hi", "hey", "namaste"];
  const thanks = ["thank", "thanks"];
  const identity = ["who are you", "your name"];
  const question = ["how are you", "how are u"];

  if (greetings.some(word => lower.includes(word))) {
    return data[type][0] + " 😊";
  }

  if (thanks.some(word => lower.includes(word))) {
    return "You're welcome! " +
      (language === "Hindi" ? "आपका स्वागत है।" :
       language === "Kannada" ? "ಸ್ವಾಗತ." :
       language === "Tamil" ? "வரவேற்கிறோம்." :
       language === "Telugu" ? "స్వాగతం." :
       "സ്വാഗതം.");
  }

  if (identity.some(word => lower.includes(word))) {
    return "I am your AI Language Buddy! 🤖 I can help you practice " +
      language + ".";
  }

  if (question.some(word => lower.includes(word))) {
    return data[type][1];
  }

  if (lower.includes("practice") || lower.includes("learn")) {
    return "Great! Let's practice " + language +
      ". Today's sentence: " + data.sentences[0];
  }

  if (lower.includes("word")) {
    const word = data.words[Math.floor(Math.random() * data.words.length)];
    return "Today's vocabulary: " + word[0] + " = " + word[1];
  }

  const examples = type === "casual" ? data.casual : data.formal;

  return "Good attempt! 🌟 Let's practice this expression: " +
    examples[Math.floor(Math.random() * examples.length)] +
    " You can also ask me for a new word or a practice sentence.";
}

// =====================================
// PROGRESS AND ACHIEVEMENTS
// =====================================

function awardAchievements() {
  const rules = [
    {name:"First Steps 🌱", condition:progress.lessons >= 1},
    {name:"Quiz Explorer 🎯", condition:progress.scores >= 5},
    {name:"XP Champion ⭐", condition:progress.xp >= 100},
    {name:"Learning Star 🏆", condition:progress.lessons >= 5},
    {name:"Knowledge Master 👑", condition:progress.correct >= 20}
  ];

  rules.forEach(rule => {
    if (rule.condition && !progress.achievements.includes(rule.name)) {
      progress.achievements.push(rule.name);
    }
  });
}

function updateDashboard() {
  const set = (id, value) => {
    document.getElementById(id).textContent = value;
  };

  set("xp", progress.xp);
  set("totalXP", progress.xp);
  set("lessons", progress.lessons);
  set("scores", progress.scores);
  set("badges", progress.achievements.length);
  set("streak", progress.streak);

  set("progressXP", progress.xp);
  set("progressLessons", progress.lessons);
  set("correctAnswers", progress.correct);
  set("progressBadges", progress.achievements.length);

  const goal = Math.min(progress.activities, 5);
  const percentage = goal * 20;

  set("goalPercent", percentage + "%");
  set("goalCount", goal + " / 5");

  document.getElementById("progressBar").style.width =
    Math.min(progress.xp, 500) / 5 + "%";

  set("progressText", Math.min(progress.xp, 500) / 5 +
    "% of 500 XP milestone completed");

  const achievements = document.getElementById("achievementList");

  achievements.innerHTML = "";

  if (progress.achievements.length === 0) {
    achievements.textContent = "Complete lessons and quizzes to earn badges!";
  }

  progress.achievements.forEach(name => {
    const badge = document.createElement("div");
    badge.className = "achievement";
    badge.textContent = name;
    achievements.appendChild(badge);
  });
}

// =====================================
// PDF REPORT
// =====================================

function downloadReport() {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert("PDF library could not load. Check your internet connection.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();

  pdf.setFontSize(22);
  pdf.text("AI LANGUAGE BUDDY", 20, 25);

  pdf.setFontSize(15);
  pdf.text("Student Learning Report", 20, 40);

  pdf.setFontSize(12);
  pdf.text("Student Name: " + student, 20, 60);
  pdf.text("Date: " + new Date().toLocaleDateString(), 20, 72);

  pdf.text("Total XP: " + progress.xp, 20, 95);
  pdf.text("Lessons Completed: " + progress.lessons, 20, 107);
  pdf.text("Quiz Score: " + progress.scores, 20, 119);
  pdf.text("Correct Answers: " + progress.correct, 20, 131);
  pdf.text("Achievements: " + progress.achievements.length, 20, 143);

  pdf.text("Achievements Earned:", 20, 165);

  let y = 178;

  if (progress.achievements.length === 0) {
    pdf.text("No achievements yet. Keep learning!", 25, y);
  } else {
    progress.achievements.forEach(item => {
      if (y > 270) {
        pdf.addPage();
        y = 25;
      }
      pdf.text("- " + item, 25, y);
      y += 10;
    });
  }

  pdf.setFontSize(10);
  pdf.text("Keep learning and achieve your goals!", 20, 285);

  pdf.save("Language-Buddy-Report.pdf");
}

// =====================================
// AUTOMATIC START
// =====================================

document.getElementById("learnLanguage")
  .addEventListener("change", renderLessons);

document.getElementById("quizLanguage")
  .addEventListener("change", () => {
    document.getElementById("quizArea").innerHTML =
      "<h2>Language changed!</h2><p>Start a new quiz.</p><button onclick='startQuiz()'>Start Quiz</button>";
  });

const savedStudent = localStorage.getItem("languageBuddyStudent");

if (savedStudent) {
  student = savedStudent;

  const savedProgress = localStorage.getItem(
    "languageBuddyProgress_" + student
  );

  if (savedProgress) {
    progress = JSON.parse(savedProgress);
  }

  startApp();
} else {
  document.getElementById("loginScreen").classList.remove("hidden");
}
