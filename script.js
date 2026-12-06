// Show Success Alert of Sign in button

function showAlert() {
  const alertBox = document.getElementById("successAlert");

  alertBox.classList.remove("d-none");

  setTimeout(function () {
    window.location.href = "index.html";
  }, 1000);
}

// Show Success Massege of Request reset link

function showMess() {
  const successMess = document.getElementById("successMess");
  successMess.classList.remove("d-none");
}
