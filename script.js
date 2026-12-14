// Show Success Alert of Sign in button and go to home page

function showAlert() {
  const alertBox = document.getElementById("successAlert");

  alertBox.classList.remove("d-none");

  setTimeout(function () {
    window.location.href = "dashboard.html";
  }, 3000);
}

// Show Success Message of Request reset link

function showMess() {
  const successMess = document.getElementById("successMess");
  successMess.classList.remove("d-none");
}

// Create Account

function createAccount() {
  const alertBox = document.getElementById("successAlert");
  const getName = document.getElementById("get-name");

  const userName = getName.value.trim();

  // Save Name
  localStorage.setItem("userName", userName);

  // Show Success Alert
  alertBox.classList.remove("d-none");

  // Go to Dashboard
  setTimeout(function () {
    window.location.href = "dashboard.html";
  }, 3000);
}

// Show Name in Dashboard

function getName() {
  const setName = document.getElementById("set-name");
  const userName = localStorage.getItem("userName");

  if (setName && userName) {
    setName.textContent = userName;
  }
}

// Run Function
getName();

// Search Bar Section

const searchInput = document.querySelector("#searchInput");
const courseCount = document.querySelector("#courseCount");

const courseCards = document.querySelectorAll(
  "#cards-section .row > .col-md-4",
);

// Category Section

const categoryFilter = document.querySelector("#categoryFilter");

// Sort Section

const sortFilter = document.querySelector("#topic");

// Save Original Order

const originalCards = [...courseCards];

// Filter Courses Function

function filterCourses() {
  if (!searchInput || !categoryFilter || !courseCount) return;

  const searchValue = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  courseCards.forEach((card) => {
    const cardText = card.textContent.toLowerCase();

    const category = card
      .querySelector(".categories")
      .textContent.trim()
      .toLowerCase();

    const matchesSearch = cardText.includes(searchValue);

    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });

  // Update Available Courses

  const visibleCards = [...courseCards].filter(
    (card) => card.style.display !== "none",
  );

  courseCount.textContent = `${visibleCards.length} learning paths available`;
}

// Search Event

if (searchInput) {
  searchInput.addEventListener("input", filterCourses);
}

// Category Event

if (categoryFilter) {
  categoryFilter.addEventListener("change", filterCourses);
}

// Sort Section

if (sortFilter) {
  sortFilter.addEventListener("change", function () {
    const cards = [...courseCards];

    // Sort by Name A to Z

    if (sortFilter.value === "name") {
      cards.sort((a, b) =>
        a
          .querySelector(".card-title")
          .textContent.trim()
          .localeCompare(b.querySelector(".card-title").textContent.trim()),
      );
    }

    // Sort by Price Low to High

    if (sortFilter.value === "price") {
      cards.sort(
        (a, b) =>
          parseFloat(
            a.querySelector(".course-price").textContent.replace("$", ""),
          ) -
          parseFloat(
            b.querySelector(".course-price").textContent.replace("$", ""),
          ),
      );
    }

    // Recommended: Original Order

    if (sortFilter.value === "default") {
      cards.splice(0, cards.length, ...originalCards);
    }

    // Update Cards Order

    const cardsContainer = document.querySelector("#cards-section .row");

    cards.forEach((card) => {
      cardsContainer.appendChild(card);
    });
  });
}

// Clear Filters Section

const clearFilters = document.querySelector("#clearFilters");

if (clearFilters) {
  clearFilters.addEventListener("click", function (e) {
    e.preventDefault();

    searchInput.value = "";

    categoryFilter.value = "all";

    sortFilter.value = "default";

    originalCards.forEach((card) => {
      card.style.display = "";

      document.querySelector("#cards-section .row").appendChild(card);
    });

    // Update Course Count

    courseCount.textContent = `${courseCards.length} learning paths available`;
  });
}
