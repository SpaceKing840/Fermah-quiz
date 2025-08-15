const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");
const questionBox = document.getElementById("question-box");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const progressFill = document.getElementById("progress-fill");
const finalScore = document.getElementById("final-score");
const resultMsg = document.getElementById("result-message");
const resultImage = document.getElementById("result-image");
const twitterShare = document.getElementById("twitter-share");
const downloadBtn = document.getElementById("download-btn");
const retryBtn = document.getElementById("retry-btn");

let current = 0;
let score = 0;

const questions = [
  {
    question: "What does zk stand for?",
    options: ["Zero knowledge", "Zero key", "Zero keeper ", "Zero kernel"],
    answer: "Zero knowledge",
  },
  {
    question: "In Fermah's unique architecture, what does CPD stand for?",
    options: [
      "Collateralized Position in Debt",
      "Confidential Position Delegation",
      "Confidential Proving Deployment",
      "Confidential Proving Delegation",
    ],
    answer: "Confidential Proving Delegation",
  },
  {
    question: "Which of the following is NOT a use case for ZK proofs",
    options: [
      "Private voting systems",
      "Anonymous payments",
      "Trustless identity verification",
      "Mining proof-of-work blocks faster",
    ],
    answer: "Mining proof-of-work blocks faster",
  },
  {
    question: "Who is Fermah's CEO and Founder?",
    options: [
      "Vannishree Rao",
      "Vanishre Rao",
      "Vanishree Rao",
      "Vanishrea Rao",
    ],
    answer: "Vanishree Rao",
  },
  {
    question: "Fermah recently announced their community on X which is called?",
    options: ["Fermacabal", "Fermafia", "Fermagang", "Fermachads"],
    answer: "Fermafia",
  },
  {
    question:
      "Which blockchain is well-known for pioneering privacy using ZK proofs?",
    options: ["Zcash", "Bitcoin", "Ethereum", "Solana"],
    answer: "Zcash",
  },
  {
    question: "Fermah is a universal ______ generation layer",
    options: ["Proof", "Privacy", "zk", "block"],
    answer: "Proof",
  },
];

questions.sort(() => Math.random() - 0.5); // Shuffle

startBtn.onclick = () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
};

function showQuestion() {
  const q = questions[current];
  questionBox.innerText = q.question;
  answerButtons.innerHTML = "";
  q.options.forEach((opt) => {
    const li = document.createElement("li");
    li.innerText = opt;
    li.onclick = () => selectAnswer(li, opt === q.answer);
    answerButtons.appendChild(li);
  });

  progressFill.style.width = `${(current / questions.length) * 100}%`;
  nextBtn.classList.add("hidden");
}

function selectAnswer(el, correct) {
  [...answerButtons.children].forEach(
    (btn) => (btn.style.pointerEvents = "none")
  );
  if (correct) {
    score++;
    el.style.background = "#2e7d32";
  } else {
    el.style.background = "#c62828";
  }
  nextBtn.classList.remove("hidden");
}

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const percentage = Math.round((score / questions.length) * 100);
  finalScore.innerText = percentage;

  const highScore = percentage >= 75;
  resultMsg.innerText = highScore
    ? "You did well!"
    : "Let's try again to get your Zero-Knowledge up.";
  resultImage.src = highScore
    ? "assets/certificate-high.png"
    : "assets/certificate-low.png";

  // Twitter share
  const tweetText = `I scored ${percentage}% in the Fermah ZK Quiz 🛡️
Can you beat that? @fermah_xyz`;
  twitterShare.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    tweetText
  )}`;

  downloadBtn.onclick = () => {
    const link = document.createElement("a");
    link.href = resultImage.src;
    link.download = highScore ? "you-did-well.png" : "try-again.png";
    link.click();
  };

  if (highScore) showConfetti();
}

retryBtn.onclick = () => {
  current = 0;
  score = 0;

  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");

  const confettiWrapper = document.querySelector(".confetti-wrapper");
  if (confettiWrapper) confettiWrapper.remove();
};

function showConfetti() {
  const wrapper = document.createElement("div");
  wrapper.className = "confetti-wrapper";

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.setProperty("--i", Math.random());
    piece.style.animationDelay = Math.random() + "s";
    wrapper.appendChild(piece);
  }

  resultScreen.appendChild(wrapper);
}
