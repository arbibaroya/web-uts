
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Membuka dan menutup menu
menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("active");

  const icon = menuToggle.querySelector("i");

  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

// Menutup menu setelah diklik
document.querySelectorAll("#navMenu a").forEach(function(link) {
  link.addEventListener("click", function() {
    navMenu.classList.remove("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});
