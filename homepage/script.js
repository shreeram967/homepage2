// Navbar shadow
window.addEventListener("scroll", () => {
  document.querySelector(".navbar").style.boxShadow =
    window.scrollY > 40 ? "0 10px 30px rgba(0,0,0,0.08)" : "none";
});

// Fade-in on scroll
const elements = document.querySelectorAll(".glass, .price-card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

elements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.6s ease";
  observer.observe(el);
});
