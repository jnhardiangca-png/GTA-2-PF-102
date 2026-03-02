let isMenuOpen = false;
let activeLink = "Home";

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-item");
const notification = document.getElementById("notification");

hamburger.addEventListener("click", () => {
  isMenuOpen = !isMenuOpen;
  navLinks.classList.toggle("open");
});

navItems.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    activeLink = link.textContent;

    navItems.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");

    navLinks.classList.remove("open");
    isMenuOpen = false;

    notification.textContent = "Opening " + activeLink + "...";
    notification.classList.add("show");

    setTimeout(() => {
      notification.classList.remove("show");
    }, 3000);
  });
});