(function () {
// Isi pop-up sesuai foto yang diklik
document.getElementById('detail').addEventListener('show.bs.modal', (e) => {
  const tombol = e.relatedTarget;
  const foto = document.getElementById('foto');
  foto.src = tombol.querySelector('img').src;
  foto.alt = 'Foto ' + tombol.dataset.nama;
  document.getElementById('nama').textContent = tombol.dataset.nama;
  document.getElementById('jabatan').textContent = tombol.dataset.jabatan;
});

// Bagan menyesuaikan lebar layar
const fit = document.getElementById('fit');
const bagan = document.getElementById('bagan');
function sesuaikan() {
  const skala = fit.clientWidth / 1120;
  bagan.style.transform = `scale(${skala})`;
  fit.style.height = 670 * skala + 'px';
}
addEventListener('resize', sesuaikan);
sesuaikan();
})();
