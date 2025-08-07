
const nav = document.getElementById("main-nav");
const header = document.getElementById("main-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
    header.classList.add("hidden");
  } else {
    nav.classList.remove("scrolled");
    header.classList.remove("hidden");
  }
});

  document.addEventListener("DOMContentLoaded", function () {
  const menuLinks = document.querySelectorAll(".menu li a");
  const currentPath = window.location.pathname; 

  menuLinks.forEach(link => {

    if (link.pathname === currentPath) {
      link.classList.add("active"); 
    }

    link.addEventListener("click", function () {
      menuLinks.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });
});

document.getElementById('search-toggle').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('search-bar').classList.toggle('hidden');
});

document.getElementById('clear-search').addEventListener('click', function() {
  document.getElementById('search-input').value = '';
});


