function showAlert() {
  const alertBox = document.getElementById("successAlert");

  alertBox.classList.remove("d-none");

  setTimeout(function () {
    window.location.href = "index.html";
  }, 1000);
}
