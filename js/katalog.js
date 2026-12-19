
/* =========================================================
   katalog.js - Modul 3
   Website Sasirangan Banua
   ========================================================= */

// 1. Data katalog produk
const katalog = [
  {
    id: 1,
    nama: "Kain Motif Gigi Haruan",
    kategori: "kain",
    harga: 185000,
    gambar: "img/gigi-haruan.svg",
    deskripsi: "Kain katun bermotif zig-zag khas Banjar."
  },
  {
    id: 2,
    nama: "Kain Motif Kambang Kacang",
    kategori: "kain",
    harga: 175000,
    gambar: "img/kambang-kacang.svg",
    deskripsi: "Motif bunga kacang yang melambangkan kerukunan."
  },
  {
    id: 3,
    nama: "Selendang Iris Pudak",
    kategori: "aksesoris",
    harga: 120000,
    gambar: "img/iris-pudak.svg",
    deskripsi: "Selendang ringan dengan motif khas Banjar."
  },
  {
    id: 4,
    nama: "Kemeja Sasirangan Pria",
    kategori: "pakaian",
    harga: 250000,
    gambar: "img/gigi-haruan.svg",
    deskripsi: "Kemeja pria dengan motif sasirangan modern."
  },
  {
    id: 5,
    nama: "Gamis Sasirangan Wanita",
    kategori: "pakaian",
    harga: 350000,
    gambar: "img/kambang-kacang.svg",
    deskripsi: "Gamis elegan dengan sentuhan budaya Banjar."
  },
  {
    id: 6,
    nama: "Tas Sasirangan",
    kategori: "aksesoris",
    harga: 95000,
    gambar: "img/iris-pudak.svg",
    deskripsi: "Tas cantik berbahan kain sasirangan."
  },
  {
    id: 7,
    nama: "Kain Motif Bayam Raja",
    kategori: "kain",
    harga: 200000,
    gambar: "img/gigi-haruan.svg",
    deskripsi: "Kain tradisional dengan motif Bayam Raja."
  },
  {
    id: 8,
    nama: "Syal Sasirangan",
    kategori: "aksesoris",
    harga: 85000,
    gambar: "img/kambang-kacang.svg",
    deskripsi: "Syal lembut dengan motif tradisional."
  }
];

// 2. Mengambil elemen HTML
const daftarKatalog = document.querySelector("#daftar-katalog");
const inputCari = document.querySelector("#cari");
const tombolFilter = document.querySelectorAll(".tombol-filter");
const infoJumlah = document.querySelector("#info-jumlah");

// 3. Status kategori aktif
let kategoriAktif = "semua";

// 4. Format harga Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(angka);
}

// 5. Membuat kartu produk
function buatKartu(produk) {
  const kartu = document.createElement("article");
  kartu.className = "kartu";

  const gambar = document.createElement("img");
  gambar.src = produk.gambar;
  gambar.alt = produk.nama;
  gambar.width = 600;
  gambar.height = 400;
  gambar.loading = "lazy";

  const isi = document.createElement("div");
  isi.className = "kartu-isi";

  const label = document.createElement("span");
  label.className = "label-kategori";
  label.textContent = produk.kategori;

  const judul = document.createElement("h3");
  judul.textContent = produk.nama;

  const deskripsi = document.createElement("p");
  deskripsi.textContent = produk.deskripsi;

  const harga = document.createElement("p");
  harga.className = "harga";
  harga.textContent = formatRupiah(produk.harga);

  isi.append(label, judul, deskripsi, harga);
  kartu.append(gambar, isi);

  return kartu;
}

// 6. Menampilkan katalog
function tampilkanKatalog(daftarProduk) {
  daftarKatalog.replaceChildren();

  if (daftarProduk.length === 0) {
    const kosong = document.createElement("p");
    kosong.textContent =
      "Produk tidak ditemukan. Coba kata kunci lain.";

    daftarKatalog.append(kosong);
  }

  daftarProduk.forEach((produk) => {
    daftarKatalog.append(buatKartu(produk));
  });

  infoJumlah.textContent =
    `Menampilkan ${daftarProduk.length} dari ${katalog.length} produk`;
}

// 7. Pencarian dan filter kategori
function saringKatalog() {
  const kataKunci = inputCari.value.trim().toLowerCase();

  const hasil = katalog.filter((produk) => {
    const cocokKategori =
      kategoriAktif === "semua" ||
      produk.kategori === kategoriAktif;

    const cocokKata =
      produk.nama.toLowerCase().includes(kataKunci) ||
      produk.deskripsi.toLowerCase().includes(kataKunci);

    return cocokKategori && cocokKata;
  });

  tampilkanKatalog(hasil);
}

// 8. Event pencarian
inputCari.addEventListener("input", saringKatalog);

// 9. Event filter kategori
tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    kategoriAktif = tombol.dataset.kategori;

    tombolFilter.forEach((t) => {
      t.classList.remove("aktif");
      t.setAttribute("aria-pressed", "false");
    });

    tombol.classList.add("aktif");
    tombol.setAttribute("aria-pressed", "true");

    saringKatalog();
  });
});

// 10. Tampilkan semua produk pertama kali
tampilkanKatalog(katalog);
