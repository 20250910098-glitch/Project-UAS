// Toggle Hamburger Navbar Menu
const hamburger = document.querySelector('.hamburger');
const navbarMenu = document.querySelector('.navbar-menu');

if (hamburger && navbarMenu) {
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
}

// Logic Tab Infografis / Data Penduduk
document.addEventListener('DOMContentLoaded', function () {
    const tabCards = document.querySelectorAll('.infografis-card');
    const detailCards = document.querySelectorAll('.infografis-detail-card');

    if (tabCards.length > 0) {
        tabCards.forEach(function (card) {
            card.addEventListener('click', function () {
                const targetTab = this.getAttribute('data-tab');

                // Hilangkan state active dari semua kartu dan tambahkan ke yang diklik
                tabCards.forEach(function (c) {
                    c.classList.remove('active');
                });
                this.classList.add('active');

                // Sembunyikan detail card lain dan tampilkan detail card yang dipilih
                detailCards.forEach(function (detail) {
                    if (detail.id === targetTab) {
                        detail.classList.remove('tab-hidden');
                    } else {
                        detail.classList.add('tab-hidden');
                    }
                });
            });
        });
    }
});
