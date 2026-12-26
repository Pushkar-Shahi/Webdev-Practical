// Run in the document head before the stylesheet loads.
try {
  document.documentElement.dataset.theme =
    JSON.parse(localStorage.getItem("theme-v1")) || "light";
} catch {
  document.documentElement.dataset.theme = "light";
}
