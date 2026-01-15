document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     LOGIN GUARD
  ========================= */
  const username = localStorage.getItem("username");

  if (!username) {
    window.location.href = "login.html";
    return;
  }

  /* =========================
     DOM ELEMENTS
  ========================= */
  const welcomeMsg = document.getElementById("welcome-msg");
  const logoutBtn = document.getElementById("logout-btn");
  const themeToggle = document.getElementById("toggle-theme");
  const courseCards = document.querySelectorAll(".course-card");

  /* =========================
     WELCOME MESSAGE
  ========================= */
  welcomeMsg.innerText = "Welcome, " + username;

  /* =========================
     THEME HANDLING
  ========================= */
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.innerText = "Light";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      themeToggle.innerText = "Light";
    } else {
      localStorage.setItem("theme", "light");
      themeToggle.innerText = "Dark";
    }
  });

 
  courseCards.forEach(card => {
    card.addEventListener("click", () => {
      const course = card.dataset.course;

      if (course === "dsa") {
        window.location.href = "dsa.html";
      }

      if (course === "webdev") {
        window.location.href = "webdev.html";
      }

      if (course === "aiml") {
        window.location.href = "aiml.html";
      }
    });
  });

  /* =========================
     LOGOUT
  ========================= */
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    window.location.href = "login.html";
  });

});
