"use strict";
const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");
toggleBtn.addEventListener("click", function () {
  sidebar.classList.toggle("collapsed");
  overlay.classList.toggle("active");
});
overlay.addEventListener("click", () => {
  sidebar.classList.add("collapsed");
  overlay.classList.remove("active");
});
