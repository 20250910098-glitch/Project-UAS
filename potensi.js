// ============================================================================
// Script Modul Potensi & Wisata Desa Cisantana (jQuery)
// Mengacu pada gaya penulisan pweb5 (Latihan_05_*.js / Tugas_05.js)
// dan pweb6 (Tugas_latihan.html): $(document).ready, function biasa,
// komentar bernomor, tanpa backtick, arrow function, atau ternary.
// ============================================================================

$(document).ready(function () {
    // 1. Data detail lengkap untuk isi modal pop-up (dikunci berdasarkan id kartu)
    const detailPotensi = {
        "curug-putri": {
            nama: "Curug Putri Palutungan",
            kategori: "Wisata Alam",
            sub: "Air Terjun & Hutan Pinus",
            deskripsi: "Curug Putri Palutungan merupakan salah satu Objek Daya Tarik Wisata Alam (ODTWA) unggulan di Dusun Palutungan, Desa Cisantana, Kecamatan Cigugur. Aliran air terjun yang jernih mengalir di antara tebing batu dan tegakan pinus kawasan Taman Nasional Gunung Ciremai.",
            lokasi: "Dusun Palutungan, Desa Cisantana, Kec. Cigugur, Kab. Kuningan",
            jam: "08.00 – 17.00 WIB",
            tiket: "Menyesuaikan tarif resmi pengelola",
            fasilitas: [
                "Area parkir kendaraan",
                "Mushola dan toilet",
                "Gazebo untuk beristirahat",
                "Warung kuliner warga lokal"
            ],
            gambar: "asset/img/potensi/curug-putri.jpg"
        },
        "sukageuri-view": {
            nama: "Sukageuri View",
            kategori: "Wisata Alam",
            sub: "Gardu Pandang & Sunrise",
            deskripsi: "Sukageuri View menawarkan panorama dataran tinggi Desa Cisantana (700–1.200 mdpl) dari titik pandang perbukitan yang tertata rapi. Pengunjung kerap datang sejak pagi untuk menikmati matahari terbit, berswafoto di anjungan kayu, dan bersantai di kedai kopi lereng gunung.",
            lokasi: "Jl. Palutungan, Desa Cisantana, Kec. Cigugur, Kab. Kuningan",
            jam: "06.00 – 18.00 WIB",
            tiket: "Menyesuaikan tarif resmi pengelola",
            fasilitas: [
                "Gardu pandang lereng Gunung Ciremai",
                "Spot swafoto anjungan kayu",
                "Kafe dan kedai kopi lokal",
                "Area parkir dan toilet"
            ],
            gambar: "asset/img/potensi/sukageuri-view.jpg"
        },
        "buper-palutungan": {
            nama: "Buper Palutungan",
            kategori: "Wisata Alam",
            sub: "Bumi Perkemahan Hutan Pinus",
            deskripsi: "Bumi Perkemahan (Buper) Palutungan di Dusun Palutungan menjadi pilihan favorit kegiatan berkemah di Kabupaten Kuningan. Hamparan tegakan pinus yang teduh, lahan berkontur rapi, dan akses dekat sumber mata air bersih menjadikannya ideal untuk wisata alam dan edukasi.",
            lokasi: "Dusun Palutungan, Desa Cisantana, Kec. Cigugur, Kab. Kuningan",
            jam: "24 Jam (Area Perkemahan)",
            tiket: "Menyesuaikan tarif resmi pengelola",
            fasilitas: [
                "Area tenda luas di hutan pinus",
                "Akses sumber air bersih",
                "Mushola dan toilet umum",
                "Area api unggun dan outbound"
            ],
            gambar: "asset/img/potensi/buper-palutungan.jpg"
        },
        "tenjo-laut": {
            nama: "Tenjo Laut & PPGC Cadas Poleng",
            kategori: "Wisata Alam",
            sub: "Hutan Pinus & Panorama Alam",
            deskripsi: "Tenjo Laut dan PPGC Cadas Poleng menghadirkan suasana hutan pinus yang tenang dengan beragam gardu pandang dan area rekreasi keluarga di ketinggian Desa Cisantana. Saat cuaca cerah, pengunjung dapat menyaksikan bentang hijau Kuningan hingga siluet Waduk Darma di kejauhan.",
            lokasi: "Kawasan Palutungan, Desa Cisantana, Kec. Cigugur, Kab. Kuningan",
            jam: "07.00 – 17.30 WIB",
            tiket: "Menyesuaikan tarif resmi pengelola",
            fasilitas: [
                "Gardu pandang lembah Kuningan",
                "Spot panorama Cadas Poleng",
                "Area berkemah keluarga",
                "Kantin dan area parkir"
            ],
            gambar: "asset/img/potensi/tenjo-laut.jpg"
        },
        "gua-maria": {
            nama: "Gua Maria Sawer Rahmat",
            kategori: "Wisata Religi",
            sub: "Situs Ziarah & Jalan Salib",
            deskripsi: "Gua Maria Sawer Rahmat berada di perbukitan hijau Desa Cisantana dengan rute Jalan Salib yang tertata di tengah pepohonan rindang. Tempat ini menjadi destinasi wisata religi yang ramai dikunjungi peziarah dari berbagai daerah sekaligus simbol harmoni dan kerukunan warga.",
            lokasi: "Kawasan Sawer Rahmat, Desa Cisantana, Kec. Cigugur, Kab. Kuningan",
            jam: "07.00 – 18.00 WIB",
            tiket: "Gratis / sumbangan sukarela",
            fasilitas: [
                "Jalur Jalan Salib yang rindang",
                "Pelataran doa yang tenang",
                "Pendopo istirahat peziarah",
                "Toilet dan area parkir"
            ],
            gambar: "asset/img/potensi/goa-maria.jpg"
        },
        "ekowisata-cisantana": {
            nama: "Ekowisata Cisantana (Curug Sawer & Embung)",
            kategori: "Wisata Alam",
            sub: "Mata Air Alami & Embung Desa",
            deskripsi: "Ekowisata Cisantana memadukan pesona Curug Sawer dan Embung Cisantana dengan terjaganya 7 mata air alami desa seperti Mata Air Ciputri, Dano, Mandala, dan Kopi Bojong. Kawasan ini menjadi ruang edukasi konservasi air dan lanskap pertanian hortikultura 519,98 Ha.",
            lokasi: "Desa Cisantana, Kec. Cigugur, Kab. Kuningan",
            jam: "07.00 – 17.00 WIB",
            tiket: "Menyesuaikan ketentuan desa",
            fasilitas: [
                "Embung Cisantana",
                "Aliran air terjun Curug Sawer",
                "Jalur ekowisata 7 mata air alami",
                "Ruang edukasi pertanian hortikultura"
            ],
            gambar: "asset/img/potensi/Ekowisata-Curug-Sawer.jpg"
        },
        "kesenian-sunda": {
            nama: "Kesenian Karinding, Gembyung, Angklung & Tari Jaipong",
            kategori: "Kesenian Lokal",
            sub: "Musik Tradisional & Seni Tari",
            deskripsi: "Masyarakat Desa Cisantana melestarikan kekayaan seni pertunjukan Sunda melalui Sanggar Seni Keris Paramenak, mulai dari instrumen bambu Karinding, Angklung, dan Calung hingga Karawitan/Degung, Kacapi Suling, Gembyung, Tari Jaipong, serta Pencak Silat dalam berbagai acara adat.",
            lokasi: "Sanggar Seni Keris Paramenak, Desa Cisantana",
            jam: "Berdasarkan jadwal pentas & acara adat",
            tiket: "Menyesuaikan agenda pentas desa",
            fasilitas: [
                "Pementasan Karinding, Angklung & Calung",
                "Karawitan/Degung & Kacapi Suling",
                "Gembyung, Tari Jaipong & Pencak Silat"
            ],
            gambar: "asset/img/potensi/kesenian-sunda.jpg"
        }
    };

    let detailModal = null;

    // 2. Helper untuk memilih class warna badge kategori
    function ambilKelasBadge(kategori) {
        if (kategori === "Kesenian Lokal") {
            return "badge rounded-pill badge-budaya";
        }
        if (kategori === "Wisata Religi") {
            return "badge rounded-pill badge-religi";
        }
        return "badge rounded-pill badge-alam";
    }

    // 3. Fungsi filter kartu berdasarkan kategori (menampilkan/menyembunyikan elemen HTML)
    function terapkanFilter(kategoriDipilih) {
        let jumlahTampil = 0;
        const totalKartu = $(".potensi-item").length;

        $(".potensi-item").each(function () {
            const $kartu = $(this);
            const kategoriKartu = $kartu.attr("data-category");

            if (kategoriDipilih === "all" || kategoriKartu === kategoriDipilih) {
                $kartu.removeClass("d-none");
                jumlahTampil = jumlahTampil + 1;
            } else {
                $kartu.addClass("d-none");
            }
        });

        $("#potensiCount").text("Menampilkan " + jumlahTampil + " dari " + totalKartu + " destinasi");

        if (jumlahTampil === 0) {
            $("#emptyState").removeClass("d-none");
        } else {
            $("#emptyState").addClass("d-none");
        }
    }

    // 4. Fungsi untuk mengisi dan membuka modal detail destinasi
    function bukaModalDetail(idDestinasi) {
        const data = detailPotensi[idDestinasi];
        if (!data) {
            return;
        }

        $("#detailImg").removeAttr("data-fallback");
        $("#detailImg").attr("src", data.gambar);
        $("#detailImg").attr("alt", data.nama);

        $("#detailCategory").attr("class", ambilKelasBadge(data.kategori));
        $("#detailCategory").text(data.kategori);
        $("#detailSub").text(data.sub);
        $("#detailModalLabel").text(data.nama);
        $("#detailDescription").text(data.deskripsi);
        $("#detailLocation").text(data.lokasi);
        $("#detailHours").text(data.jam);
        $("#detailTicket").text(data.tiket);

        const $daftarFasilitas = $("#detailFacilities").empty();
        for (let i = 0; i < data.fasilitas.length; i++) {
            $("<li>").text(data.fasilitas[i]).appendTo($daftarFasilitas);
        }

        const linkMaps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(data.nama + ", Desa Cisantana, Cigugur, Kuningan");
        $("#detailMapLink").attr("href", linkMaps);

        if (detailModal === null) {
            detailModal = new bootstrap.Modal(document.getElementById("detailModal"));
        }
        detailModal.show();
    }

    // 5. Event klik tombol filter kategori
    $(".potensi-filter").on("click", function () {
        const kategoriDipilih = $(this).attr("data-filter");
        $(".potensi-filter").removeClass("active");
        $(this).addClass("active");
        terapkanFilter(kategoriDipilih);
    });

    // 6. Event klik tombol reset pada state kosong
    $("#resetFilter").on("click", function () {
        $(".potensi-filter").removeClass("active");
        $('.potensi-filter[data-filter="all"]').addClass("active");
        terapkanFilter("all");
    });

    // 7. Event klik tombol Lihat Detail pada setiap kartu
    $(".btn-detail").on("click", function () {
        const idDestinasi = $(this).attr("data-id");
        bukaModalDetail(idDestinasi);
    });

    // 8. Hitung awal saat halaman pertama kali dibuka
    terapkanFilter("all");
});
