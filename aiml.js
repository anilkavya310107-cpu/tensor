document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     TOPICS + QUIZZES
  ===================== */
  const topics = {
    python: {
      title: "Python Basics",
      description: "Python is the most popular language for AI and ML.",
      quiz: [
        {
          q: "Which language is most used in AI?",
          options: ["Java", "Python", "C++"],
          correct: 1
        },
        {
          q: "Which Python library is used for ML?",
          options: ["NumPy", "Bootstrap", "React"],
          correct: 0
        },
        {
          q: "Python is known for?",
          options: ["Complex syntax", "Simple syntax", "Low readability"],
          correct: 1
        }
      ]
    },

    ml: {
      title: "Machine Learning Basics",
      description: "Machine Learning allows systems to learn from data.",
      quiz: [
        {
          q: "ML stands for?",
          options: ["Manual Learning", "Machine Learning", "Model Learning"],
          correct: 1
        },
        {
          q: "Machine Learning learns from?",
          options: ["Design", "Data", "UI"],
          correct: 1
        },
        {
          q: "Which is an ML algorithm?",
          options: ["Bubble Sort", "Linear Regression", "Stack"],
          correct: 1
        }
      ]
    },

    nn: {
      title: "Neural Networks",
      description: "Neural Networks are inspired by the human brain.",
      quiz: [
        {
          q: "Neural Networks are inspired by?",
          options: ["CPU", "Human Brain", "Internet"],
          correct: 1
        },
        {
          q: "Which is a layer in NN?",
          options: ["Input Layer", "Logic Layer", "Data Layer"],
          correct: 0
        },
        {
          q: "Deep Learning is based on?",
          options: ["Trees", "Neural Networks", "Sorting"],
          correct: 1
        }
      ]
    }
  };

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
  let currentTopic = null;
  let currentTopicKey = null;
  let time = 60;
  let timerId = null;

  // Load saved progress
  let progress = JSON.parse(localStorage.getItem("aimlProgress")) || {};

  /* =====================
     LOAD SUBJECTS
  ===================== */
  for (let key in topics) {
    const li = document.createElement("li");
    li.innerText = topics[key].title;
    li.dataset.key = key;
    li.style.cursor = "pointer";

    // Restore tick if completed
    if (progress[key]) {
      li.classList.add("completed");
    }

    li.addEventListener("click", () => loadTopic(key));
    subjectList.appendChild(li);
  }

  /* =====================
     LOAD TOPIC
  ===================== */
  function loadTopic(key) {
    currentTopicKey = key;
    currentTopic = topics[key];

    subjectTitle.innerText = currentTopic.title;
    subjectDesc.innerText = currentTopic.description;
    quizResult.innerText = "";
    statusMsg.innerText = "";

    completeBtn.disabled = true;
    submitBtn.disabled = false;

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
  submitBtn.addEventListener("click", () => {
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
      statusMsg.innerText = "Quiz passed. Topic unlocked.";
      statusMsg.style.color = "green";
      completeBtn.disabled = false;

      // ✅ Save tick
      saveCompletedTopic(currentTopicKey);

    } else {
      quizResult.style.color = "red";
      statusMsg.innerText = "Score full marks to unlock completion.";
      statusMsg.style.color = "red";
    }

    submitBtn.disabled = true;
  });

  /* =====================
     COMPLETE TOPIC
  ===================== */
  completeBtn.addEventListener("click", () => {
    statusMsg.innerText = "Topic completed!";
    statusMsg.style.color = "green";
    completeBtn.disabled = true;
  });

  /* =====================
     SAVE TICK
  ===================== */
  function saveCompletedTopic(key) {
    progress[key] = true;
    localStorage.setItem("aimlProgress", JSON.stringify(progress));

    const items = document.querySelectorAll("#subject-list li");
    items.forEach(li => {
      if (li.dataset.key === key) {
        li.classList.add("completed");
      }
    });
  }

  /* =====================
     BACK TO DASHBOARD
  ===================== */
  dashboardBtn.addEventListener("click", () => {
    window.location.href = "dashboard.html";
  });

});
