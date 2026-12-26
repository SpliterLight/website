const root = document.documentElement;
function theme(value) {
  root.dataset.theme = value;
  document.querySelector("#theme").textContent = value === "dark" ? "☼" : "☾";
  try {
    localStorage.setItem("theme", value);
  } catch {}
}
let saved;
try {
  saved = localStorage.getItem("theme");
} catch {}
theme(
  saved ||
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"),
);
document.querySelector("#theme").onclick = () =>
  theme(root.dataset.theme === "dark" ? "light" : "dark");
