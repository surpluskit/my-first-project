// script.js controls what the page DOES. Lines starting with // are notes for humans.

// 1. Find the button and the empty message area on the page
const button = document.getElementById("greet-button");
const message = document.getElementById("message");

// 2. Keep count of clicks
let clicks = 0;

// 3. When the button is clicked, run this code
button.addEventListener("click", function () {
  clicks = clicks + 1;
  // Use "click" for exactly 1, "clicks" for everything else
  const word = clicks === 1 ? "click" : "clicks";
  message.textContent = clicks + " " + word + " so far.";
});
