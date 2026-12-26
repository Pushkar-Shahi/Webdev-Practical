let t = document.getElementById("task"),
  o = document.getElementById("output");
o.textContent = localStorage.getItem("task") || "";
function save() {
  localStorage.setItem("task", t.value);
  o.textContent = t.value;
}
function reset() {
  localStorage.removeItem("task");
  t.value = o.textContent = "";
}
