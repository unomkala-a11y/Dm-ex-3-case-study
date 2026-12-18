// MobiWash - main.js
// Handles login, error modal, and sidebar toggle
let modal = document.querySelector(".modal");
modal.style.display = "none";
// Validates login - stops form, checks admin/password, redirects or shows modal
function validateLogin() {
  event.preventDefault();
  let username = document.getElementById("uname").value;
  let password = document.getElementById("pwd").value;
  if (username === "admin" && password === "password") {
    window.location.href = "index.html";
  } else {
    modal.style.display = "block";
  }
}
// Hides the error modal when TRY AGAIN is clicked
function dismissModal() {
  modal.style.display = "none";
}
// Opens/closes sidebar and rotates the toggle button
function toggleNav() {
  let navSidebar = document.querySelector(".nav-sidebar");
  let btnToggleNav = document.querySelector(".btn-toggle-nav");
  navSidebar.classList.toggle("open");
  btnToggleNav.classList.toggle("rotated");
}
