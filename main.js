// Shared JavaScript for every page: mobile menu and current year.

const menuButton = document.querySelector("#menuToggle");
const navigation = document.querySelector("#navLinks");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("show");

    const isOpen = navigation.classList.contains("show");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });
}

// Automatically display the current year in the footer.
const yearElement = document.querySelector("#currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
