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

// Logic Kartu Dusun: klik dusun untuk menampilkan detailnya
document.addEventListener('DOMContentLoaded', function () {
    const dusunCards = document.querySelectorAll('.dusun-card');
    const dusunDetails = document.querySelectorAll('.dusun-detail');

    if (dusunCards.length > 0) {
        dusunCards.forEach(function (card) {
            card.addEventListener('click', function () {
                const targetDusun = this.getAttribute('data-dusun');

                dusunCards.forEach(function (c) {
                    c.classList.remove('active');
                });
                this.classList.add('active');

                dusunDetails.forEach(function (detail) {
                    if (detail.id === targetDusun) {
                        detail.classList.remove('dusun-hidden');
                    } else {
                        detail.classList.add('dusun-hidden');
                    }
                });
            });
        });
    }
});
