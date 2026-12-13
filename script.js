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
