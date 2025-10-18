// Inicializar animaciones
AOS.init({ once: true, duration: 800 });

// Navbar dinámica
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Menú móvil
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));

// Formulario
const form = document.getElementById("contact-form");
const msg = document.getElementById("form-message");
form.addEventListener("submit", e => {
  e.preventDefault();
  msg.textContent = "✅ ¡Gracias por contactarnos! Pronto te responderemos.";
  msg.className = "mt-4 p-4 rounded-lg bg-green-100 text-green-700 font-medium";
  msg.classList.remove("hidden");
  form.reset();
  setTimeout(() => msg.classList.add("hidden"), 5000);
});
