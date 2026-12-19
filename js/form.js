
/* =========================================================
   form.js - Modul 3
   Validasi formulir dan pesan WhatsApp
   ========================================================= */

// Mengambil elemen HTML
const form = document.querySelector("#form-pesan");
const hasilPesan = document.querySelector("#hasil-pesan");
const ringkasan = document.querySelector("#ringkasan");
const tautanWa = document.querySelector("#tautan-wa");

// Pastikan script hanya berjalan pada halaman yang memiliki formulir.
if (!form || !hasilPesan || !ringkasan || !tautanWa) {
  console.error("Elemen formulir pemesanan tidak ditemukan. Periksa kontak.html.");
} else {

// Nomor WhatsApp toko (ganti dengan nomor toko sebenarnya)
const NOMOR_TOKO = "6283159700758";

// 1. Aturan validasi
const aturan = {
  nama: {
    cek: (nilai) => nilai.trim().length >= 3,
    pesan: "Nama wajib diisi, minimal 3 huruf."
  },

  wa: {
    cek: (nilai) => /^08\d{8,11}$/.test(nilai.trim()),
    pesan: "Nomor WhatsApp diawali 08 dan terdiri atas 10–13 digit angka."
  },

  email: {
    cek: (nilai) =>
      nilai.trim() === "" ||
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nilai.trim()),
    pesan: "Format email belum benar, contoh: nama@domain.com."
  },

  produk: {
    cek: (nilai) => nilai !== "",
    pesan: "Silakan pilih produk."
  },

  jumlah: {
    cek: (nilai) =>
      Number.isInteger(Number(nilai)) &&
      Number(nilai) >= 1 &&
      Number(nilai) <= 50,
    pesan: "Jumlah harus bilangan bulat 1 sampai 50."
  }
};

// 2. Menampilkan pesan error
function tampilkanError(input, pesan) {
  const wadahError =
    document.querySelector(`#error-${input.id}`);

  wadahError.textContent = pesan;

  input.setAttribute(
    "aria-invalid",
    pesan !== "" ? "true" : "false"
  );
}

// 3. Memeriksa satu kolom
function validasiKolom(input) {
  if (input.type === "checkbox") {
    const dicentang = input.checked;

    tampilkanError(
      input,
      dicentang ? "" : "Centang persetujuan terlebih dahulu."
    );

    return dicentang;
  }

  const aturanKolom = aturan[input.name];
  const valid = aturanKolom.cek(input.value);

  tampilkanError(
    input,
    valid ? "" : aturanKolom.pesan
  );

  return valid;
}

// 4. Daftar kolom yang diperiksa
const kolomDiperiksa = [
  "nama",
  "wa",
  "email",
  "produk",
  "jumlah",
  "setuju"
].map((nama) => form.elements[nama]);

// 5. Periksa ulang kolom yang sebelumnya salah
kolomDiperiksa.forEach((input) => {
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") {
      validasiKolom(input);
    }
  });

  if (input.type === "checkbox" || input.tagName === "SELECT") {
    input.addEventListener("change", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        validasiKolom(input);
      }
    });
  }
});

// 6. Menangani pengiriman formulir
form.addEventListener("submit", (event) => {
  event.preventDefault();

  let kolomSalahPertama = null;

  kolomDiperiksa.forEach((input) => {
    const valid = validasiKolom(input);

    if (!valid && kolomSalahPertama === null) {
      kolomSalahPertama = input;
    }
  });

  if (kolomSalahPertama !== null) {
    hasilPesan.hidden = true;
    kolomSalahPertama.focus();
    return;
  }

  // 7. Menyusun pesan WhatsApp
  const data = new FormData(form);

  const pesan = [
    "Assalamu'alaikum, saya ingin memesan:",
    `Nama: ${data.get("nama").trim()}`,
    `Produk: ${data.get("produk")}`,
    `Jumlah: ${data.get("jumlah")}`,
    `Pengambilan: ${data.get("pengambilan")}`,
    `Catatan: ${data.get("catatan").trim() || "-"}`
  ].join("\n");

  ringkasan.textContent = pesan;

  tautanWa.href =
    `https://wa.me/${NOMOR_TOKO}?text=${encodeURIComponent(pesan)}`;

  hasilPesan.hidden = false;

  hasilPesan.scrollIntoView({
    behavior: "smooth"
  });
});
}
