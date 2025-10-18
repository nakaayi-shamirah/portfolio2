// Smooth scroll to top button (bonus feature)
const scrollBtn = document.createElement('button');
scrollBtn.textContent = "⬆";
scrollBtn.className = "btn btn-warning position-fixed bottom-0 end-0 m-3";
scrollBtn.style.display = "none";
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});