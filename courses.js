// Course search and category filters using the DOM.

const filterButtons = document.querySelectorAll(".filter-btn");
const courseCards = document.querySelectorAll(".course-card");
const searchInput = document.querySelector("#courseSearch");
const emptyState = document.querySelector("#emptyState");

let selectedCategory = "all";

function filterCourses() {
  const searchText = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  courseCards.forEach(function (card) {
    const category = card.dataset.category;
    const searchableText = card.textContent.toLowerCase();

    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;
    const matchesSearch = searchableText.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.style.display = "flex";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  emptyState.style.display = visibleCount === 0 ? "block" : "none";
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedCategory = button.dataset.filter;
    filterCourses();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", filterCourses);
}
