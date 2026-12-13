// Keep track of which portfolio screen is open.
let currentScreen = 0;
const screens = document.querySelectorAll(".screen");
const navLinks = document.querySelectorAll(".nav-link");

// Show one screen and update the navigation to match.
function updateScreen(screenNumber) {
  currentScreen = screenNumber;

  screens.forEach(function (screen, index) {
    const isCurrent = index === currentScreen;
    screen.hidden = !isCurrent;
    screen.classList.toggle("is-active", isCurrent);
  });

  navLinks.forEach(function (link, index) {
    const isCurrent = index === currentScreen;
    link.classList.toggle("is-current", isCurrent);

    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// Let each navigation control open its matching screen.
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    updateScreen(Number(link.dataset.screen));
  });
});

document.querySelectorAll("[data-go]").forEach(function (button) {
  button.addEventListener("click", function () {
    updateScreen(Number(button.dataset.go));
  });
});

document.getElementById("previous-screen").addEventListener("click", function () {
  updateScreen((currentScreen + screens.length - 1) % screens.length);
});

document.getElementById("next-screen").addEventListener("click", function () {
  updateScreen((currentScreen + 1) % screens.length);
});

// Keyboard arrows make it easy to move through the five screens.
document.addEventListener("keydown", function (event) {
  if (event.target.tagName === "SELECT") {
    return;
  }

  if (event.key === "ArrowRight") {
    updateScreen((currentScreen + 1) % screens.length);
  } else if (event.key === "ArrowLeft") {
    updateScreen((currentScreen + screens.length - 1) % screens.length);
  }
});

// Turn the visitor's choices into a simple recommendation.
document.getElementById("path-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const goal = document.getElementById("goal").value;
  const focus = document.getElementById("focus").value;
  let nextStep = "";

  // This conditional picks a different suggestion for each goal.
  if (goal === "hardware") {
    nextStep = "Sketch a simple circuit, then look up what each part does.";
  } else if (goal === "software") {
    nextStep = "Pick one small idea, build a first version, and ask someone to try it.";
  } else {
    nextStep = "Write down one class topic to review and one question to ask a teacher.";
  }

  const focusTips = {
    research: "Study tip: write one question you want your research to answer.",
    projects: "Study tip: keep a short note about what worked and what you changed.",
    study: "Study tip: explain one idea in your own words, without looking at your notes."
  };

  document.getElementById("output-title").textContent = "Your next step";
  document.getElementById("output-text").textContent = nextStep;
  document.getElementById("focus-note").textContent = focusTips[focus];
});

// Set the home screen when the page first opens.
updateScreen(0);
