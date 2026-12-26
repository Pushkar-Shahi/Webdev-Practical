const $ = (id) => document.getElementById(id);
let tasks = [],
  filter = "All",
  nextId = 0;
function render() {
  $("list").replaceChildren();
  tasks
    .filter((t) => filter === "All" || t.done === (filter === "Done"))
    .forEach((t) => {
      const li = document.createElement("li");
      li.dataset.id = t.id;
      li.className = t.priority + (t.done ? " done" : "");
      if (t.due && !t.done && new Date(t.due + "T23:59:59") < new Date())
        li.classList.add("overdue");
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = t.done;
      check.ariaLabel = "Complete task";
      const text = document.createElement("span");
      text.textContent = t.text + (t.due ? " (" + t.due + ")" : "");
      const del = document.createElement("button");
      del.textContent = "×";
      del.ariaLabel = "Delete task";
      li.append(check, text, del);
      $("list").append(li);
    });
  $("left").textContent = tasks.filter((t) => !t.done).length + " tasks left";
  document
    .querySelectorAll("[data-filter]")
    .forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
}
$("taskForm").onsubmit = (e) => {
  e.preventDefault();
  const text = $("task").value.trim();
  if (!text) return;
  tasks.push({
    id: ++nextId,
    text,
    done: false,
    due: $("due").value,
    priority: $("priority").value,
  });
  $("task").value = "";
  render();
};
$("list").onclick = (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const t = tasks.find((x) => x.id === +li.dataset.id);
  if (e.target.matches("input")) t.done = e.target.checked;
  else if (e.target.matches("button")) tasks = tasks.filter((x) => x !== t);
  else return;
  render();
};
$("list").ondblclick = (e) => {
  if (!e.target.matches("span")) return;
  const t = tasks.find((x) => x.id === +e.target.parentElement.dataset.id);
  const text = prompt("Edit task", t.text);
  if (text?.trim()) {
    t.text = text.trim();
    render();
  }
};
$("filters").onclick = (e) => {
  if (e.target.dataset.filter) {
    filter = e.target.dataset.filter;
    render();
  }
};
$("clear").onclick = () => {
  tasks = tasks.filter((t) => !t.done);
  render();
};
render();
let z = 0;
$("newNote").onclick = () => {
  const n = document.createElement("article");
  n.className = "note";
  const colors = ["#fef3c7", "#dbeafe", "#dcfce7", "#fce7f3"];
  n.style.background = colors[Math.floor(Math.random() * colors.length)];
  n.style.rotate = Math.random() * 6 - 3 + "deg";
  const handle = document.createElement("div");
  handle.className = "handle";
  handle.textContent = "Drag";
  const del = document.createElement("button");
  del.textContent = "×";
  del.ariaLabel = "Delete note";
  const text = document.createElement("p");
  text.textContent = "New note";
  text.contentEditable = "true";
  handle.append(del);
  n.append(handle, text);
  $("board").append(n);
  const focus = () => (n.style.zIndex = ++z);
  focus();
  n.onpointerdown = focus;
  del.onclick = () => n.remove();
  function move(x, y) {
    n.style.left =
      Math.max(0, Math.min($("board").clientWidth - n.offsetWidth, x)) + "px";
    n.style.top =
      Math.max(0, Math.min($("board").clientHeight - n.offsetHeight, y)) + "px";
  }
  move(12 + (z % 3) * 90, 12 + (z % 4) * 46);
  handle.onpointerdown = (e) => {
    if (e.target === del) return;
    const x = e.clientX - n.offsetLeft,
      y = e.clientY - n.offsetTop;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (ev) => move(ev.clientX - x, ev.clientY - y);
    handle.onpointerup = handle.onpointercancel = () =>
      (handle.onpointermove = null);
  };
};
