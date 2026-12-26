const $ = (id) => document.getElementById(id);
const questions = [
  [
    "HTML stands for?",
    ["HyperText Markup Language", "High Text", "Home Tool", "None"],
    0,
  ],
  [
    "Which CSS property sets text colour?",
    ["font", "color", "margin", "display"],
    1,
  ],
  ["Which keyword declares a constant?", ["var", "let", "const", "int"], 2],
  ["Which event fires on a click?", ["load", "change", "input", "click"], 3],
  [
    "Which method parses JSON?",
    ["JSON.parse", "JSON.stringify", "fetch", "alert"],
    0,
  ],
  ["Which tag links CSS?", ["script", "link", "style", "div"], 1],
  [
    "Which CSS model uses rows and columns?",
    ["float", "inline", "grid", "none"],
    2,
  ],
  [
    "Which method selects by ID?",
    ["queryAll", "getTag", "select", "getElementById"],
    3,
  ],
];
let q,
  score,
  streak,
  left,
  duration,
  timer,
  locked,
  current = null;
let scores = [];
function screen(id) {
  ["startScreen", "quiz", "result"].forEach((x) =>
    $(x).classList.toggle("hidden", x !== id),
  );
}
function start() {
  clearInterval(timer);
  q = score = streak = 0;
  duration = +$("difficulty").value;
  screen("quiz");
  show();
}
function tick() {
  $("time").textContent = left + " s";
  $("bar").style.width = (100 * left) / duration + "%";
}
function show() {
  clearInterval(timer);
  if (q === questions.length) {
    screen("result");
    $("final").textContent = "Score: " + score;
    $("save").disabled = false;
    return;
  }
  locked = false;
  left = duration;
  const [text, options] = questions[q];
  $("question").textContent = "Q" + (q + 1) + "/8 - " + text;
  $("score").textContent = "Score: " + score;
  $("options").replaceChildren();
  options.forEach((s, i) => {
    const b = document.createElement("button");
    b.dataset.i = i;
    b.textContent = i + 1 + ". " + s;
    $("options").append(b);
  });
  tick();
  timer = setInterval(() => {
    left--;
    tick();
    if (!left) answer(-1);
  }, 1000);
}
function answer(i) {
  if (locked || $("quiz").classList.contains("hidden")) return;
  locked = true;
  clearInterval(timer);
  const right = questions[q][2],
    buttons = $("options").children;
  buttons[right].classList.add("right");
  if (i === right) {
    streak++;
    score += (10 + left) * (streak >= 3 ? 2 : 1);
  } else {
    streak = 0;
    if (i >= 0) buttons[i].classList.add("wrong");
  }
  if (navigator.vibrate) navigator.vibrate(i === right ? 50 : [50, 50, 50]);
  $("score").textContent = "Score: " + score;
  setTimeout(() => {
    q++;
    show();
  }, 1000);
}
$("options").onclick = (e) => {
  if (e.target.matches("button")) answer(+e.target.dataset.i);
};
$("start").onclick = $("again").onclick = start;
$("save").onclick = () => {
  const name = $("name").value.trim();
  if (!name) return;
  current = { name, score };
  scores.push(current);
  scores.sort((a, b) => b.score - a.score);
  scores = scores.slice(0, 5);
  $("leader").replaceChildren();
  scores.forEach((s, i) => {
    const li = document.createElement("li");
    li.textContent =
      (["🥇", "🥈", "🥉"][i] || "") + " " + s.name + " - " + s.score;
    if (s === current) li.className = "mine";
    $("leader").append(li);
  });
  $("save").disabled = true;
};
const groups = {
  Faces: [
    ["😀", "smile"],
    ["😎", "cool"],
    ["😂", "laugh"],
  ],
  Animals: [
    ["🐱", "cat"],
    ["🐶", "dog"],
    ["🦊", "fox"],
  ],
  Food: [
    ["🍕", "pizza"],
    ["🍎", "apple"],
    ["🍔", "burger"],
  ],
};
function emojis() {
  $("emojis").replaceChildren();
  groups[$("category").value]
    .filter((e) => e[1].includes($("search").value.toLowerCase()))
    .forEach(([emoji, name]) => {
      const b = document.createElement("button");
      b.textContent = emoji;
      b.title = name;
      b.onclick = () => ($("name").value += emoji);
      $("emojis").append(b);
    });
}
$("category").onchange = $("search").oninput = emojis;
$("toggle").onclick = () => $("picker").classList.toggle("hidden");
document.addEventListener("click", (e) => {
  if (!$("picker").contains(e.target) && e.target !== $("toggle"))
    $("picker").classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("picker").classList.add("hidden");
  if (/^[1-4]$/.test(e.key) && !e.target.matches("input,select"))
    answer(+e.key - 1);
});
emojis();
screen("startScreen");
