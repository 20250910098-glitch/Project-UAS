const hamburger = document.querySelector('.hamburger');
const navbarMenu = document.querySelector('.navbar-menu');

hamburger.addEventListener('click', function () {
    navbarMenu.classList.toggle('active');

    const isOpen = navbarMenu.classList.contains('active');

    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.textContent = isOpen ? '✕' : '☰';
});

// Tutup menu setelah link diklik
navbarMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navbarMenu.classList.remove('active');
        hamburger.textContent = '☰';
        hamburger.setAttribute('aria-expanded', 'false');
    });
});
