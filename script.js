// Exhibition 001 — The Dress That Started a Riot
// Two interactions to learn from:
//   1. The hemline slider (data + a render function)
//   2. The myth-busting quiz (event listeners + state)
// Read each function until you can explain what it does out loud.
// That is the Odin Project learning loop for this exhibition.

// ------------------------------------------------------------------
// 1. THE HEMLINE SLIDER
// ------------------------------------------------------------------

// One object per decade. `hemY` is the vertical position of the hem
// inside the SVG (viewBox is 0 0 200 340). Smaller hemY = shorter skirt.
const DECADES = [
  { label: "1920s", hem: "Just below the knee", hemY: 250,
    fact: "Flapper hems rise to the knee — scandalous, then normal within a decade." },
  { label: "1930s", hem: "Mid-calf", hemY: 280,
    fact: "The Depression pulls hems back down. Longer skirts, less fabric to spare." },
  { label: "1940s", hem: "Just below the knee", hemY: 260,
    fact: "Wartime fabric rationing shortens skirts again — utility, not fashion, sets the length." },
  { label: "1950s", hem: "Full and calf-length", hemY: 295,
    fact: "Dior's New Look brings the long, full skirt back. Femininity, as defined by Paris." },
  { label: "1960s", hem: "Mid-thigh", hemY: 200,
    fact: "Mary Quant's King's Road shop puts the miniskirt on the street — and the world argues about it." },
  { label: "1970s", hem: "Maxi returns", hemY: 315,
    fact: "The maxi skirt answers back. Hemlines fall again — but the argument never really ends." },
];

// Grab the pieces of the page we need, once, by their IDs.
const slider = document.getElementById("decade-slider");
const skirt = document.getElementById("skirt");
const hemline = document.getElementById("hemline");
const legLeft = document.getElementById("leg-left");
const legRight = document.getElementById("leg-right");
const decadeLabel = document.getElementById("decade-label");
const hemLabel = document.getElementById("hem-label");
const factLabel = document.getElementById("fact-label");

// Redraw the figure for one decade. Called on load and on every slider move.
function renderDecade(index) {
  const d = DECADES[index];

  // The skirt is a trapezoid: narrow at the waist (y = 150), wider at the hem.
  // The wider the skirt is long, the more it flares.
  const flare = (d.hemY - 150) * 0.32;
  const bottomLeft = 84 - flare;
  const bottomRight = 116 + flare;
  skirt.setAttribute(
    "points",
    `84,150 116,150 ${bottomRight},${d.hemY} ${bottomLeft},${d.hemY}`
  );

  // The hemline marker sits exactly where the skirt ends.
  hemline.setAttribute("y1", d.hemY);
  hemline.setAttribute("y2", d.hemY);

  // The legs start where the skirt ends and run to the shoes (y = 330).
  legLeft.setAttribute("y1", d.hemY);
  legRight.setAttribute("y1", d.hemY);

  // Update the words next to the figure.
  decadeLabel.textContent = d.label;
  hemLabel.textContent = d.hem;
  factLabel.textContent = d.fact;
}

// Listen for the slider moving, then re-render.
slider.addEventListener("input", () => renderDecade(Number(slider.value)));

// Draw the starting decade (1960s, value 4) when the page loads.
renderDecade(Number(slider.value));

// ------------------------------------------------------------------
// 2. THE STORY CARDS
// ------------------------------------------------------------------

// Each card has a button. Clicking it shows or hides the story body
// and flips the + to a −. `hidden` is a built-in HTML attribute.
document.querySelectorAll(".story-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".story-card");
    const body = card.querySelector(".story-body");
    const plus = card.querySelector(".story-plus");
    const isOpen = !body.hidden;

    body.hidden = isOpen;               // hide if open, show if closed
    plus.textContent = isOpen ? "+" : "−";
    button.setAttribute("aria-expanded", String(!isOpen));
  });
});

// ------------------------------------------------------------------
// 3. THE MYTH-BUSTING QUIZ
// ------------------------------------------------------------------

let answered = 0;   // how many questions have been answered
let correct = 0;    // how many were right
const total = document.querySelectorAll(".quiz-question").length;
const scoreLine = document.getElementById("quiz-score");

document.querySelectorAll(".quiz-question").forEach((question) => {
  const rightAnswer = question.dataset.answer;      // the correct choice, from the HTML
  const feedback = question.querySelector(".quiz-feedback");
  const buttons = question.querySelectorAll("button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const isRight = button.dataset.choice === rightAnswer;

      // Lock the question so it can only be answered once.
      buttons.forEach((b) => { b.disabled = true; });

      if (isRight) {
        button.classList.add("correct");
        feedback.textContent = "Right.";
        correct += 1;
      } else {
        button.classList.add("wrong");
        // Also highlight the right answer, so the quiz teaches.
        question.querySelector(`[data-choice="${rightAnswer}"]`).classList.add("correct");
        feedback.textContent = "Not quite — the highlighted answer is the one.";
      }

      answered += 1;
      if (answered === total) {
        scoreLine.textContent = `You got ${correct} out of ${total}.`;
      }
    });
  });
});
