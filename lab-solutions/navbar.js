// Toggle the mobile menu when the hamburger button is clicked.
const hamburgerMenu = document.getElementById("hamburger-menu");
const navLinks = document.getElementById("nav-links");

hamburgerMenu.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  hamburgerMenu.setAttribute("aria-expanded", isOpen ? "true" : "false");
});
