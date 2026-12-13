// Show Success Alert of Sign in button and go to home page

function showAlert() {
  const alertBox = document.getElementById("successAlert");

  alertBox.classList.remove("d-none");

  setTimeout(function () {
    window.location.href = "dashboard.html";
  }, 3000);
}

// Show Success Massege of Request reset link

function showMess() {
  const successMess = document.getElementById("successMess");
  successMess.classList.remove("d-none");
}

// Show Success Alert of Create free account and go to dashboard page and show input name in dashbord page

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

// Search bar section

const searchInput = document.querySelector("#searchInput");

const courseCards = document.querySelectorAll(
  "#cards-section .row > .col-md-4",
);

// categories section
const categoryFilter = document.querySelector("#categoryFilter");

// Filter Courses Function
function filterCourses() {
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
}

// Search Event
if (searchInput) {
  searchInput.addEventListener("input", filterCourses);
}

// Category Event
if (categoryFilter) {
  categoryFilter.addEventListener("change", filterCourses);
}

// Sort section

// learning available section

//  Clear filters section
