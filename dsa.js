document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     TOPICS + QUIZZES
  ===================== */
  const topics = [
    {
      key: "arrays",
      title: "Arrays",
      description: "Learn about arrays and indexing.",
      quiz: [
        { q: "Index of first element in array?", options: ["1", "0", "-1"], correct: 1 },
        { q: "Arrays store elements in?", options: ["Random", "Contiguous", "Linked"], correct: 1 },
        { q: "Fastest array operation?", options: ["Insert", "Delete", "Access"], correct: 2 }
      ]
    },
    {
      key: "strings",
      title: "Strings",
      description: "Learn string basics.",
      quiz: [
        { q: "Strings are usually?", options: ["Mutable", "Immutable", "Dynamic"], correct: 1 },
        { q: "Length of 'abc'?", options: ["2", "3", "4"], correct: 1 },
        { q: "Which stores text?", options: ["int", "string", "boolean"], correct: 1 }
      ]
    },
    {
      key: "recursion",
      title: "Recursion",
      description: "Learn recursion and base cases.",
      quiz: [
        { q: "Recursion means?", options: ["Loop", "Function calling itself", "Condition"], correct: 1 },
        { q: "Base case is?", options: ["Stop condition", "Recursive call", "Loop"], correct: 0 },
        { q: "Recursion uses?", options: ["Heap", "Stack", "Queue"], correct: 1 }
      ]
    }
  ];

  /* =====================
     DOM ELEMENTS
  ===================== */
  const subjectList = document.getElementById("subject-list");
  const subjectTitle = document.getElementById("subject-title");
  const subjectDesc = document.getElementById("subject-desc");
  const quizBox = document.getElementById("quiz");
  const quizQuestions = document.getElementById("quiz-questions");
  const submitBtn = document.getElementById("submit-quiz");
  const quizResult = document.getElementById("quiz-result");
  const timerEl = document.getElementById("timer");
  const completeBtn = document.getElementById("complete-btn");
  const statusMsg = document.getElementById("status-msg");
  const dashboardBtn = document.getElementById("dashboard-btn");

  /* =====================
     STATE
  ===================== */
  let progress = JSON.parse(localStorage.getItem("dsaProgress")) || {};
  let currentTopic = null;
  let currentIndex = null;
  let timerId = null;
  let time = 60;

  /* =====================
     RENDER SIDEBAR
  ===================== */
  renderSidebar();

  function renderSidebar() {
    subjectList.innerHTML = "";

    topics.forEach((topic, index) => {
      const li = document.createElement("li");
      li.innerText = topic.title;

      // Completed tick
      if (progress[topic.key]) {
        li.classList.add("completed");
      }

      // Locked flow
      if (index > 0 && !progress[topics[index - 1].key]) {
        li.classList.add("locked");
      } else {
        li.style.cursor = "pointer";
        li.onclick = () => loadTopic(index);
      }

      subjectList.appendChild(li);
    });
  }

  /* =====================
     LOAD TOPIC
  ===================== */
  function loadTopic(index) {
    currentIndex = index;
    currentTopic = topics[index];

    subjectTitle.innerText = currentTopic.title;
    subjectDesc.innerText = currentTopic.description;
    quizResult.innerText = "";
    statusMsg.innerText = "";

    submitBtn.disabled = false;
    completeBtn.disabled = true;

    renderQuiz();
    quizBox.style.display = "block";
    startTimer();
  }

  /* =====================
     RENDER QUIZ
  ===================== */
  function renderQuiz() {
    quizQuestions.innerHTML = "";

    currentTopic.quiz.forEach((item, i) => {
      const div = document.createElement("div");
      div.innerHTML = `<p>${i + 1}. ${item.q}</p>`;

      item.options.forEach((opt, j) => {
        div.innerHTML += `
          <label>
            <input type="radio" name="q${i}" value="${j}">
            ${opt}
          </label><br>
        `;
      });

      quizQuestions.appendChild(div);
    });
  }

  /* =====================
     TIMER
  ===================== */
  function startTimer() {
    clearInterval(timerId);
    time = 60;
    timerEl.innerText = "Time left: 60s";

    timerId = setInterval(() => {
      time--;
      timerEl.innerText = "Time left: " + time + "s";

      if (time <= 0) {
        clearInterval(timerId);
        submitBtn.disabled = true;
        statusMsg.innerText = "Time over. Retry topic.";
        statusMsg.style.color = "red";
      }
    }, 1000);
  }

  /* =====================
     SUBMIT QUIZ
  ===================== */
  submitBtn.onclick = () => {
    clearInterval(timerId);

    let score = 0;

    currentTopic.quiz.forEach((item, i) => {
      const selected = document.querySelector(`input[name="q${i}"]:checked`);
      if (selected && Number(selected.value) === item.correct) {
        score++;
      }
    });

    quizResult.innerText = `Score: ${score} / ${currentTopic.quiz.length}`;

    if (score === currentTopic.quiz.length) {
      quizResult.style.color = "green";
      statusMsg.innerText = "Quiz passed!";
      statusMsg.style.color = "green";
      completeBtn.disabled = false;

      // Save progress and unlock next topic
      progress[currentTopic.key] = true;
      localStorage.setItem("dsaProgress", JSON.stringify(progress));
      renderSidebar();

    } else {
      quizResult.style.color = "red";
      statusMsg.innerText = "Score full marks to unlock next topic.";
      statusMsg.style.color = "red";
    }

    submitBtn.disabled = true;
  };

  /* =====================
     COMPLETE TOPIC
  ===================== */
  completeBtn.onclick = () => {
    statusMsg.innerText = "Topic completed!";
    statusMsg.style.color = "green";
    completeBtn.disabled = true;
  };

  /* =====================
     DASHBOARD REDIRECT
  ===================== */
  if (dashboardBtn) {
    dashboardBtn.addEventListener("click", () => {
      window.location.href = "dashboard.html";
    });
  }

});
