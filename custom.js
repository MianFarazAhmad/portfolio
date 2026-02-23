
    const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("open");
    }
  });
}

function handleSubmit(event) {
  event.preventDefault();

  const statusEl = document.getElementById("form-status");
  if (!statusEl) return;

  statusEl.classList.remove("error", "success");
  statusEl.textContent = "This is a static demo form. Connect it to your backend or a service like Formspree / EmailJS to receive messages.";
}

window.handleSubmit = handleSubmit;

