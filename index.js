const quotes = [
  "Be yourself; everyone else is already taken.",
  "Two things are infinite: the universe and human stupidity.",
  "So many books, so little time."
];
const btn = document.getElementById("btn");
const out = document.getElementById("quote");
btn.addEventListener("click", () => {
  const idx = Math.floor(Math.random() * quotes.length);
  out.textContent = quotes[idx];
});
