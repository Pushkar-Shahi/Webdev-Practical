if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.remove("pending");
        observer.unobserve(entry.target);
      }
  });
  document.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("pending");
    observer.observe(el);
  });
}
window.addEventListener("load", () =>
  document.querySelector(".spinner").remove(),
);
