// Keep track of which portfolio screen is open.
let currentScreen = 0;
// These lists let one function update every screen and navigation button.
const screens = document.querySelectorAll(".screen");
const navLinks = document.querySelectorAll(".nav-link");

// Show one screen and update the navigation to match.
function updateScreen(screenNumber) {
  // The screen numbers start at 0, matching the buttons' data-screen values.
  currentScreen = screenNumber;

  screens.forEach(function (screen, index) {
    const isCurrent = index === currentScreen;
    // Hide every other screen so only the selected one is visible.
    screen.hidden = !isCurrent;
    screen.classList.toggle("is-active", isCurrent);
  });

  navLinks.forEach(function (link, index) {
    const isCurrent = index === currentScreen;
    link.classList.toggle("is-current", isCurrent);

    // Tell screen-reader users which navigation button is selected.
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
    // Read the screen number from this button's data-screen attribute.
    updateScreen(Number(link.dataset.screen));
  });
});

// The large "Explore" button uses data-go to open another screen.
document.querySelectorAll("[data-go]").forEach(function (button) {
  button.addEventListener("click", function () {
    updateScreen(Number(button.dataset.go));
  });
});

document.getElementById("previous-screen").addEventListener("click", function () {
  // The % operator wraps from the first screen back to the last one.
  updateScreen((currentScreen + screens.length - 1) % screens.length);
});

document.getElementById("next-screen").addEventListener("click", function () {
  // This also wraps from the last screen back to the first one.
  updateScreen((currentScreen + 1) % screens.length);
});

// Keyboard arrows make it easy to move through the five screens.
document.addEventListener("keydown", function (event) {
  // Let the browser use arrow keys normally while a dropdown is open.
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
  // Keep the browser on this screen instead of reloading the page.
  event.preventDefault();

  // Read the two values the visitor selected in the form.
  const goal = document.getElementById("goal").value;
  const focus = document.getElementById("focus").value;
  let nextStep = "";

  // This conditional picks a different suggestion for each goal.
  if (goal === "hardware") {
    nextStep = "Try sketching a simple circuit and looking up what each part does.";
  } else if (goal === "software") {
    nextStep = "Pick one small idea, build a rough first version, and ask someone to try it.";
  } else {
    nextStep = "Write down one class topic you want to review and ask a teacher about it.";
  }

  const focusTips = {
    research: "Quick tip: write down one question you want your research to answer.",
    projects: "Quick tip: keep a note of what worked and what you changed.",
    study: "Quick tip: explain one idea in your own words without looking at your notes."
  };

  // Update the page with the recommendation and the matching focus tip.
  // textContent adds plain text instead of treating the result as HTML.
  document.getElementById("output-title").textContent = "Try this next";
  document.getElementById("output-text").textContent = nextStep;
  document.getElementById("focus-note").textContent = focusTips[focus];
});

// Set the home screen when the page first opens.
updateScreen(0);
