const questions = [
  { category: "평가체계", text: "사전진단 → 평가 → 재평가 → 보충지도 → 결과환류의 전체 평가 흐름이 정해져 있다." },
  { category: "평가체계", text: "각 평가의 목적, 실시 시기, 대상, 평가도구, 담당자, 보관해야 할 증빙이 명확하게 정의되어 있다." },
  { category: "평가체계", text: "능력단위 또는 교과목별 평가기준과 실제 평가도구·결과자료가 서로 연결되어 있다." },
  { category: "평가결과 관리", text: "훈련생별 평가점수와 평가결과를 한 곳에서 확인할 수 있다." },
  { category: "평가결과 관리", text: "평가결과를 기준으로 훈련생의 강점·약점·보완 필요 영역을 일관된 기준으로 분석하고 있다." },
  { category: "평가결과 관리", text: "여러 평가의 결과를 종합해 과정·프로젝트·훈련생별 성장 변화나 성과를 확인할 수 있다." },
  { category: "증빙관리", text: "평가계획, 평가도구, 답안·결과, 보충지도, 결과보고 등 증빙자료의 저장 위치와 파일명 규칙이 정해져 있다." },
  { category: "증빙관리", text: "담당자가 바뀌더라도 필요한 평가자료를 짧은 시간 안에 찾을 수 있다." },
  { category: "증빙관리", text: "현장평가·기관평가 등을 앞두고 어떤 자료가 준비되어 있고 무엇이 누락되었는지 쉽게 점검할 수 있다." },
  { category: "결과환류", text: "평가 미달자·결석자·보충 필요 훈련생을 평가결과에서 바로 확인하여 후속조치로 연결할 수 있다." },
  { category: "결과환류", text: "보충지도 및 재평가 결과가 최초 평가결과와 연결되어 기록된다." },
  { category: "결과환류", text: "평가결과를 교수·학습 개선, 과정운영 개선, 기업피드백, 상담 등 다음 활동에 실제로 활용하고 있다." },
  { category: "AI·자동화", text: "평가결과 분석이나 종합평가 의견을 작성할 때 사용할 수 있는 표준 문장 구조·프롬프트·템플릿이 있다." },
  { category: "AI·자동화", text: "AI에 데이터를 입력하기 전에 개인정보 마스킹, 검토 책임자, 최종 확인 등 활용 기준이 정해져 있다." },
  { category: "AI·자동화", text: "반복적인 평가업무 중 사람이 판단해야 하는 일과 AI·자동화에 맡길 수 있는 일이 구분되어 있다." }
];

const categoryAdvice = {
  "평가체계": "평가 흐름·담당자·도구·증빙의 연결 관계부터 한 장으로 정리해 보세요.",
  "평가결과 관리": "훈련생별 결과를 한 곳에서 보고, 강점·약점 분석 기준을 먼저 통일하는 것이 좋습니다.",
  "증빙관리": "폴더·파일명·필수 증빙 기준을 표준화하고 누락 여부를 점검할 수 있는 QC 구조가 필요합니다.",
  "결과환류": "평가결과가 보충지도·재평가·상담·과정개선으로 이어지는 기록 구조를 먼저 만드세요.",
  "AI·자동화": "자동화보다 먼저 개인정보, Human-in-the-loop, 표준 프롬프트와 검토 책임을 정하는 것이 안전합니다."
};

const levelData = [
  {
    min: 15, max: 29, level: "LEVEL 1", title: "운영 정리 필요",
    summary: "평가자료는 존재하지만 담당자의 경험과 개인 작업에 의존하는 비중이 높은 단계입니다. AI를 바로 붙이기보다 먼저 업무 흐름과 증빙 구조를 정리하는 것이 효과적입니다."
  },
  {
    min: 30, max: 39, level: "LEVEL 2", title: "표준화 단계",
    summary: "기본적인 평가체계와 자료는 갖추어져 있지만 과정이나 담당자에 따라 운영방식이 달라질 가능성이 있습니다. 반복 업무를 공통 기준과 템플릿으로 묶는 것이 다음 단계입니다."
  },
  {
    min: 40, max: 49, level: "LEVEL 3", title: "AI 전환 준비",
    summary: "평가운영의 상당 부분이 정리되어 있어 AI와 자동화를 적용하기 좋은 단계입니다. 결과 집계·강약점 분석·보고서 초안·증빙 점검처럼 반복도가 높은 업무부터 적용해 보세요."
  },
  {
    min: 50, max: 60, level: "LEVEL 4", title: "AI 운영 단계",
    summary: "평가운영 기준과 데이터가 비교적 잘 구조화되어 있습니다. 이제 사전진단부터 환류·보고·증빙까지 하나의 데이터 흐름으로 연결하는 단계로 확장할 수 있습니다."
  }
];

let currentIndex = 0;
const answers = Array(questions.length).fill(null);

const intro = document.getElementById("intro");
const diagnosis = document.getElementById("diagnosis");
const result = document.getElementById("result");
const questionText = document.getElementById("questionText");
const questionKicker = document.getElementById("questionKicker");
const categoryLabel = document.getElementById("categoryLabel");
const currentNumber = document.getElementById("currentNumber");
const progressBar = document.getElementById("progressBar");
const answerButtons = Array.from(document.querySelectorAll("#answerGrid button"));
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

function renderQuestion() {
  const q = questions[currentIndex];
  questionText.textContent = q.text;
  questionKicker.textContent = `${String(currentIndex + 1).padStart(2, "0")} · ${q.category}`;
  categoryLabel.textContent = q.category;
  currentNumber.textContent = currentIndex + 1;
  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  answerButtons.forEach((button) => {
    const selected = Number(button.dataset.score) === answers[currentIndex];
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-checked", selected ? "true" : "false");
  });

  prevButton.disabled = currentIndex === 0;
  nextButton.disabled = answers[currentIndex] === null;
  nextButton.innerHTML = currentIndex === questions.length - 1 ? "결과 보기 <span>→</span>" : "다음 <span>→</span>";
}

function getAreaScores() {
  return questions.reduce((acc, q, index) => {
    acc[q.category] = (acc[q.category] || 0) + (answers[index] || 0);
    return acc;
  }, {});
}

function renderResult() {
  const total = answers.reduce((sum, value) => sum + value, 0);
  const level = levelData.find((item) => total >= item.min && total <= item.max);
  const areaScores = getAreaScores();
  const minScore = Math.min(...Object.values(areaScores));
  const priorities = Object.keys(areaScores).filter((key) => areaScores[key] === minScore);
  const priority = priorities[0];

  document.getElementById("levelLabel").textContent = level.level;
  document.getElementById("resultTitle").textContent = level.title;
  document.getElementById("resultSummary").textContent = level.summary;
  document.getElementById("totalScore").textContent = total;
  document.getElementById("priorityTitle").textContent = priorities.length > 1 ? priorities.join(" · ") : priority;
  document.getElementById("priorityAdvice").textContent = priorities.map((name) => categoryAdvice[name]).join(" ");
  document.getElementById("nextActionText").textContent = `${priority} 영역부터 작은 기준 하나를 표준화해 보세요. ON:DA.LAB은 이후 이 취약영역을 실제 Workflow·Template·AI Prompt로 연결하는 실무팩을 제공합니다.`;

  const areaList = document.getElementById("areaList");
  areaList.innerHTML = "";
  Object.entries(areaScores).forEach(([name, score]) => {
    const item = document.createElement("div");
    item.className = "area-item";
    item.innerHTML = `
      <div class="area-meta"><strong>${name}</strong><span>${score} / 12</span></div>
      <div class="area-track"><span style="width:${(score / 12) * 100}%"></span></div>
    `;
    areaList.appendChild(item);
  });

  diagnosis.classList.add("hidden");
  result.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

answerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    answers[currentIndex] = Number(button.dataset.score);
    renderQuestion();
  });
});

document.getElementById("startButton").addEventListener("click", () => {
  intro.classList.add("hidden");
  diagnosis.classList.remove("hidden");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

prevButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  }
});

nextButton.addEventListener("click", () => {
  if (answers[currentIndex] === null) return;
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    renderResult();
  }
});

document.getElementById("restartButton").addEventListener("click", () => {
  answers.fill(null);
  currentIndex = 0;
  result.classList.add("hidden");
  intro.classList.remove("hidden");
  document.getElementById("copyStatus").textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("copyButton").addEventListener("click", async () => {
  const total = answers.reduce((sum, value) => sum + value, 0);
  const level = levelData.find((item) => total >= item.min && total <= item.max);
  const areas = getAreaScores();
  const areaText = Object.entries(areas).map(([name, score]) => `${name} ${score}/12`).join(" · ");
  const text = `[ON:DA.LAB 평가운영 AI 준비도 진단]\n${level.level} ${level.title} · 총점 ${total}/60\n${areaText}\nhttps://1001careerdirector.github.io/ONDA.LAB/check/`;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("copyStatus").textContent = "진단 결과를 복사했습니다.";
  } catch (error) {
    document.getElementById("copyStatus").textContent = "이 브라우저에서는 자동 복사가 제한됩니다.";
  }
});
