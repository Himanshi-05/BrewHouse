const hamburger = document.getElementById('hamburger');
const navbar = document.querySelector('.container-navbar');

hamburger.addEventListener('click', () => {
    navbar.classList.toggle('nav-mobile-open');
});