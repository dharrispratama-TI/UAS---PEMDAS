/* =============================================================================
 * APLIKASI PEMINJAMAN BUKU PERPUSTAKAAN (Console TypeScript)
 * UAS Pemrograman Dasar - Kelas T1G, Kelompok 08, Fakultas Vokasi UB
 *
 * Seluruh kode program berada di file ini. Kode dibagi menjadi beberapa BLOK
 * sesuai pembagian tugas di README agar setiap anggota bisa bekerja di
 * branch masing-masing tanpa sering bentrok (merge conflict).
 *
 *   BLOK 0 - Bersama    : tipe data, konstanta, data awal (seed)
 *   BLOK 1 - Danial     : fungsi input terminal, menu utama (loop), fitur Create
 *   BLOK 2 - Cristian   : fungsi validasi input, fitur Read & Update
 *   BLOK 3 - Bagas      : fungsi utilitas & perhitungan, fitur Delete & Search
 *   BLOK 4 - Bersama    : titik masuk program (main)
 *
 * Cara menjalankan: npm install  lalu  npx ts-node src/index.ts
 * ========================================================================== */

// Modul bawaan Node.js untuk membaca input dari terminal baris demi baris
import * as readline from "readline";

/* =============================================================================
 * BLOK 0 - BERSAMA: TIPE DATA, KONSTANTA, DAN DATA AWAL (SEED)
 * ========================================================================== */

// Struktur data (entitas) Peminjaman yang disimpan oleh aplikasi
interface Peminjaman {
  id: string; // kode unik peminjaman, contoh "PJM-001"
  namaPeminjam: string; // nama anggota perpustakaan yang meminjam
  judulBuku: string; // judul buku yang dipinjam
  kategori: string; // salah satu isi DAFTAR_KATEGORI
  lamaPinjam: number; // lama peminjaman yang disepakati (hari)
  hariTerlambat: number; // jumlah hari terlambat mengembalikan (0 jika tepat waktu)
  dikembalikan: boolean; // true jika buku sudah dikembalikan
}

// Nama perpustakaan yang ditampilkan pada judul menu (nilai tetap, jadi memakai const)
const NAMA_PERPUS: string = "Perpustakaan Cendekia";
// Awalan kode peminjaman, kode lengkapnya misalnya PJM-001
const PREFIX_ID: string = "PJM-";
// Pola kode peminjaman yang sah: PJM- diikuti minimal 3 digit angka
const POLA_ID: RegExp = /^PJM-\d{3,}$/;
// Denda keterlambatan per hari per buku (rupiah)
const DENDA_PER_HARI: number = 1000;
// Batas lama peminjaman (hari)
const LAMA_PINJAM_MIN: number = 1;
const LAMA_PINJAM_MAKS: number = 14;
// Satu peminjam paling banyak meminjam 3 buku yang belum dikembalikan
const MAKS_PINJAM_AKTIF: number = 3;
// Batas panjang teks nama peminjam dan judul buku (jumlah karakter)
const PANJANG_TEKS_MIN: number = 3;
const PANJANG_TEKS_MAKS: number = 50;
// Daftar kategori buku yang boleh dipilih saat mencatat peminjaman
const DAFTAR_KATEGORI: string[] = ["Fiksi", "Nonfiksi", "Pelajaran", "Referensi"];
// Lebar garis pemisah tampilan di terminal
const LEBAR_LAYAR: number = 60;

// Data peminjaman disimpan di memori dalam bentuk array of object.
// Array memakai const karena variabelnya tidak diganti, hanya isinya yang berubah.
const daftarPeminjaman: Peminjaman[] = [
  { id: "PJM-001", namaPeminjam: "Andi Saputra", judulBuku: "Laskar Pelangi", kategori: "Fiksi", lamaPinjam: 7, hariTerlambat: 0, dikembalikan: false },
  { id: "PJM-002", namaPeminjam: "Siti Rahma", judulBuku: "Matematika Dasar Kelas X", kategori: "Pelajaran", lamaPinjam: 14, hariTerlambat: 0, dikembalikan: true },
  { id: "PJM-003", namaPeminjam: "Budi Santoso", judulBuku: "Sejarah Indonesia Modern", kategori: "Nonfiksi", lamaPinjam: 7, hariTerlambat: 3, dikembalikan: false },
  { id: "PJM-004", namaPeminjam: "Dewi Lestari", judulBuku: "Kamus Besar Bahasa Indonesia", kategori: "Referensi", lamaPinjam: 3, hariTerlambat: 2, dikembalikan: true },
  { id: "PJM-005", namaPeminjam: "Andi Saputra", judulBuku: "Ensiklopedia Sains Remaja", kategori: "Referensi", lamaPinjam: 5, hariTerlambat: 0, dikembalikan: false },
];

/* =============================================================================
 * BLOK 1 - ANGGOTA 1 (DANIAL): FUNGSI INPUT TERMINAL
 * ========================================================================== */

// Mode TTY berarti pengguna mengetik langsung di terminal (bukan input dari file)
const modeTerminal: boolean = process.stdin.isTTY === true;

// Antarmuka readline untuk membaca baris dari keyboard
const rl: readline.Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: modeTerminal,
});

// Antrean baris yang sudah diketik tetapi belum diminta oleh program
const antreanBaris: string[] = [];
// Fungsi yang sedang menunggu baris berikutnya (null jika tidak ada)
let penungguBaris: ((baris: string) => void) | null = null;
// Bernilai true jika input sudah habis (misalnya file input selesai dibaca)
let inputSelesai: boolean = false;

// Setiap baris yang masuk diberikan ke penunggu, atau disimpan di antrean
rl.on("line", (baris: string): void => {
  if (penungguBaris !== null) {
    const penerima = penungguBaris; // simpan dulu penunggunya
    penungguBaris = null; // kosongkan agar bisa diisi pertanyaan berikutnya
    penerima(baris); // kirim baris ke pertanyaan yang sedang menunggu
  } else {
    antreanBaris.push(baris); // belum ada yang bertanya, simpan ke antrean
  }
});

// Jika input ditutup saat program masih bertanya, program diakhiri dengan rapi
rl.on("close", (): void => {
  inputSelesai = true;
  if (penungguBaris !== null) {
    console.log("\n[Info] Input berakhir. Program ditutup.");
    process.exit(0);
  }
});

// Ctrl+C di terminal menghentikan program dengan pesan yang jelas
rl.on("SIGINT", (): void => {
  console.log("\n[Info] Program dihentikan oleh pengguna.");
  process.exit(0);
});

// Menampilkan pertanyaan lalu menunggu satu baris jawaban dari pengguna
function tanya(pertanyaan: string): Promise<string> {
  // Di terminal asli, pertanyaan ditampilkan lewat prompt readline
  if (modeTerminal) {
    rl.setPrompt(pertanyaan);
    rl.prompt();
  } else {
    process.stdout.write(pertanyaan);
  }
  return new Promise<string>((resolve) => {
    // Fungsi kecil untuk menyerahkan jawaban (dan menampilkannya jika input dari file)
    const serahkan = (baris: string): void => {
      if (!modeTerminal) {
        console.log(baris); // tampilkan jawaban agar hasil uji mudah dibaca
      }
      resolve(baris);
    };
    const barisTersimpan: string | undefined = antreanBaris.shift();
    if (barisTersimpan !== undefined) {
      serahkan(barisTersimpan); // jawaban sudah ada di antrean
    } else if (inputSelesai) {
      console.log("\n[Info] Input berakhir. Program ditutup.");
      process.exit(0);
    } else {
      penungguBaris = serahkan; // tunggu pengguna mengetik
    }
  });
}

/* =============================================================================
 * BLOK 2 - ANGGOTA 2 (CRISTIAN): FUNGSI VALIDASI INPUT
 * ========================================================================== */

// Menampilkan pesan kesalahan validasi dengan format yang seragam (fungsi void)
function tampilkanError(pesan: string): void {
  console.log(`   [!] ${pesan}`);
}

// Membaca bilangan bulat dan mengulang terus sampai input valid.
// Memeriksa: tidak kosong, berupa angka (bukan NaN), bulat, tidak di bawah
// nilai minimal, dan tidak melebihi nilai maksimal.
async function bacaBilanganBulat(label: string, pertanyaan: string, nilaiMin: number, nilaiMaks: number): Promise<number> {
  let hasil: number = 0; // nilai yang akan dikembalikan
  let valid: boolean = false; // penanda apakah input sudah benar
  while (!valid) {
    const teks: string = (await tanya(pertanyaan)).trim(); // buang spasi di awal/akhir
    const angka: number = Number(teks); // ubah teks menjadi number
    if (teks === "") {
      tampilkanError(`${label} tidak boleh kosong.`);
    } else if (isNaN(angka)) {
      tampilkanError(`${label} harus berupa angka. "${teks}" bukan angka yang valid.`);
    } else if (!/^-?\d+$/.test(teks)) {
      tampilkanError(`${label} harus bilangan bulat tanpa titik/koma (contoh: 7).`);
    } else if (angka < nilaiMin) {
      tampilkanError(`${label} tidak boleh kurang dari ${nilaiMin}${nilaiMin === 0 ? " (tidak boleh negatif)" : ""}.`);
    } else if (angka > nilaiMaks) {
      tampilkanError(`${label} terlalu besar, maksimal ${nilaiMaks}.`);
    } else {
      hasil = angka; // semua pemeriksaan lolos
      valid = true; // hentikan pengulangan
    }
  }
  return hasil;
}

// Membaca teks wajib isi dengan panjang tertentu; spasi berlebih dirapikan
async function bacaTeksWajib(label: string, pertanyaan: string): Promise<string> {
  let hasil: string = "";
  while (hasil === "") {
    const teks: string = (await tanya(pertanyaan)).trim().replace(/\s+/g, " ");
    if (teks === "") {
      tampilkanError(`${label} tidak boleh kosong.`);
    } else if (teks.length < PANJANG_TEKS_MIN || teks.length > PANJANG_TEKS_MAKS) {
      tampilkanError(`${label} harus ${PANJANG_TEKS_MIN} sampai ${PANJANG_TEKS_MAKS} karakter.`);
    } else {
      hasil = teks;
    }
  }
  return hasil;
}

// Membaca jawaban Y/N dan mengembalikan true untuk Y, false untuk N
async function bacaKonfirmasi(pertanyaan: string): Promise<boolean> {
  let jawaban: string = ""; // jawaban yang sudah dinormalkan menjadi huruf besar
  while (jawaban !== "Y" && jawaban !== "N") {
    jawaban = (await tanya(pertanyaan)).trim().toUpperCase();
    if (jawaban !== "Y" && jawaban !== "N") {
      tampilkanError("Jawab dengan Y (ya) atau N (tidak).");
    }
  }
  return jawaban === "Y";
}

/* =============================================================================
 * BLOK 3 - ANGGOTA 3 (BAGAS): FUNGSI UTILITAS DAN PERHITUNGAN
 * ========================================================================== */

// Mencetak garis pemisah sepanjang lebar layar (fungsi void dengan parameter)
function cetakGaris(karakter: string): void {
  console.log(karakter.repeat(LEBAR_LAYAR));
}

// Mengubah angka menjadi format rupiah, contoh 12500 -> "Rp 12.500".
// Angka dipotong per 3 digit memakai operator sisa bagi (%).
function formatRupiah(nilai: number): string {
  let sisa: number = Math.round(Math.abs(nilai)); // bekerja dengan angka positif bulat
  let hasil: string = ""; // teks hasil yang disusun dari belakang
  do {
    const kelompok: number = sisa % 1000; // ambil 3 digit terakhir
    sisa -= kelompok; // buang 3 digit terakhir
    sisa /= 1000; // geser ke kelompok ribuan berikutnya
    // Kelompok di tengah harus 3 digit (contoh 5 menjadi "005")
    const teksKelompok: string = sisa > 0 ? String(kelompok).padStart(3, "0") : String(kelompok);
    hasil = hasil === "" ? teksKelompok : teksKelompok + "." + hasil;
  } while (sisa > 0);
  return "Rp " + (nilai < 0 ? "-" : "") + hasil;
}

// Menghitung denda satu peminjaman = hari terlambat x denda per hari (fungsi yang mengembalikan hasil hitung)
function hitungDenda(peminjaman: Peminjaman): number {
  let denda: number = peminjaman.hariTerlambat; // mulai dari jumlah hari terlambat
  denda *= DENDA_PER_HARI; // dikali tarif denda per hari
  return denda;
}

// Menentukan status peminjaman berdasarkan pengembalian dan keterlambatan
function tentukanStatus(peminjaman: Peminjaman): string {
  if (peminjaman.dikembalikan) {
    return "DIKEMBALIKAN";
  } else if (peminjaman.hariTerlambat > 0) {
    return "TERLAMBAT";
  } else {
    return "DIPINJAM";
  }
}

// Bentuk data ringkasan yang ditampilkan di atas menu utama
interface Ringkasan {
  totalTransaksi: number; // banyaknya catatan peminjaman
  sedangDipinjam: number; // buku yang belum dikembalikan
  sudahKembali: number; // buku yang sudah dikembalikan
  jumlahTerlambat: number; // peminjaman aktif yang melewati batas waktu
  totalDenda: number; // total denda seluruh peminjaman (rupiah)
  rataRataLama: number; // rata-rata lama pinjam (hari)
}

// Menghitung ringkasan seluruh data peminjaman (fungsi tanpa parameter)
function hitungRingkasan(): Ringkasan {
  let sedangDipinjam: number = 0; // penampung buku yang masih dipinjam
  let jumlahTerlambat: number = 0; // penampung peminjaman yang terlambat
  let totalDenda: number = 0; // penampung total denda
  let totalLama: number = 0; // penampung jumlah hari pinjam untuk rata-rata
  // Pengulangan for untuk menjumlahkan data setiap peminjaman
  for (let i: number = 0; i < daftarPeminjaman.length; i++) {
    const data: Peminjaman = daftarPeminjaman[i];
    totalDenda += hitungDenda(data);
    totalLama += data.lamaPinjam;
    // Hitung yang masih dipinjam, dan di antaranya yang sudah terlambat
    if (!data.dikembalikan) {
      sedangDipinjam += 1;
    }
    if (!data.dikembalikan && data.hariTerlambat > 0) {
      jumlahTerlambat += 1;
    }
  }
  // Rata-rata hanya dihitung jika ada data, agar tidak terjadi pembagian dengan nol
  let rataRataLama: number = totalLama;
  if (daftarPeminjaman.length > 0) {
    rataRataLama /= daftarPeminjaman.length;
  }
  return {
    totalTransaksi: daftarPeminjaman.length,
    sedangDipinjam: sedangDipinjam,
    sudahKembali: daftarPeminjaman.length - sedangDipinjam,
    jumlahTerlambat: jumlahTerlambat,
    totalDenda: totalDenda,
    rataRataLama: rataRataLama,
  };
}

// Mencari peminjaman berdasarkan kode (huruf besar/kecil tidak dibedakan).
// Mengembalikan undefined jika kode tidak ditemukan.
function cariPeminjamanById(id: string): Peminjaman | undefined {
  const idDicari: string = id.trim().toUpperCase();
  return daftarPeminjaman.find((data: Peminjaman) => data.id === idDicari);
}

/* =============================================================================
 * BLOK 1 - ANGGOTA 1 (DANIAL): FITUR CREATE (CATAT PEMINJAMAN) DAN VALIDASINYA
 * ========================================================================== */

// Membuat kode peminjaman baru = angka kode terbesar yang ada + 1, sehingga selalu unik
function buatIdBaru(): string {
  let angkaTerbesar: number = 0;
  // Pengulangan for...of untuk mencari angka kode terbesar
  for (const data of daftarPeminjaman) {
    const angka: number = Number(data.id.slice(PREFIX_ID.length)); // "PJM-007" -> 7
    if (angka > angkaTerbesar) {
      angkaTerbesar = angka;
    }
  }
  return PREFIX_ID + String(angkaTerbesar + 1).padStart(3, "0");
}

// Membaca kode peminjaman: boleh dikosongkan (dibuat otomatis) atau diisi manual.
// Kode manual harus sesuai format dan belum dipakai (cegah duplikasi ID).
async function bacaKodePeminjaman(): Promise<string> {
  let kodeFinal: string = ""; // kode yang akhirnya dipakai
  while (kodeFinal === "") {
    const masukan: string = (await tanya("Kode peminjaman (Enter = otomatis) : ")).trim().toUpperCase();
    if (masukan === "") {
      kodeFinal = buatIdBaru();
      console.log(`   -> Kode dibuat otomatis: ${kodeFinal}`);
    } else {
      // Tingkat 2: periksa format kode
      if (POLA_ID.test(masukan)) {
        // Tingkat 3: periksa apakah kode sudah dipakai peminjaman lain
        if (cariPeminjamanById(masukan) !== undefined) {
          tampilkanError(`Kode ${masukan} sudah dipakai. Gunakan kode lain atau kosongkan.`);
        } else {
          kodeFinal = masukan;
        }
      } else {
        tampilkanError(`Format kode salah. Gunakan ${PREFIX_ID} lalu 3 digit angka, contoh ${PREFIX_ID}010.`);
      }
    }
  }
  return kodeFinal;
}

// Menghitung berapa buku yang masih dipinjam (belum kembali) oleh seorang peminjam
function hitungPinjamanAktif(namaPeminjam: string): number {
  let jumlah: number = 0;
  // forEach menelusuri seluruh data dan menghitung yang cocok
  daftarPeminjaman.forEach((data: Peminjaman): void => {
    if (data.namaPeminjam.toLowerCase() === namaPeminjam.toLowerCase() && !data.dikembalikan) {
      jumlah += 1;
    }
  });
  return jumlah;
}

// Membaca nama peminjam dan menolak jika peminjam sudah mencapai batas pinjaman aktif
async function bacaNamaPeminjam(): Promise<string> {
  let namaFinal: string = "";
  while (namaFinal === "") {
    const nama: string = await bacaTeksWajib("Nama peminjam", "Nama peminjam                      : ");
    const aktif: number = hitungPinjamanAktif(nama);
    if (aktif >= MAKS_PINJAM_AKTIF) {
      tampilkanError(`${nama} masih meminjam ${aktif} buku (batas ${MAKS_PINJAM_AKTIF}). Kembalikan buku dulu.`);
    } else {
      namaFinal = nama;
      if (aktif > 0) {
        console.log(`   -> ${nama} sedang meminjam ${aktif} buku, sisa kuota ${MAKS_PINJAM_AKTIF - aktif}.`);
      }
    }
  }
  return namaFinal;
}

// Membaca judul buku; menolak jika peminjam yang sama masih meminjam judul yang sama
async function bacaJudulBuku(namaPeminjam: string): Promise<string> {
  let judulFinal: string = "";
  while (judulFinal === "") {
    const judul: string = await bacaTeksWajib("Judul buku", "Judul buku                         : ");
    // Cari peminjaman ganda tanpa membedakan huruf besar/kecil
    const pinjamanSama: Peminjaman | undefined = daftarPeminjaman.find(
      (data: Peminjaman) =>
        data.namaPeminjam.toLowerCase() === namaPeminjam.toLowerCase() &&
        data.judulBuku.toLowerCase() === judul.toLowerCase() &&
        !data.dikembalikan,
    );
    if (pinjamanSama !== undefined) {
      tampilkanError(`${namaPeminjam} masih meminjam "${judul}" (kode ${pinjamanSama.id}) dan belum dikembalikan.`);
    } else {
      judulFinal = judul;
    }
  }
  return judulFinal;
}

// Menampilkan pilihan kategori lalu membaca nomor kategori yang dipilih
async function bacaKategori(): Promise<string> {
  console.log("Pilihan kategori buku:");
  // Pengulangan for...of dengan entries() untuk menampilkan kategori bernomor
  for (const [indeks, kategori] of DAFTAR_KATEGORI.entries()) {
    console.log(`   ${indeks + 1}. ${kategori}`);
  }
  let kategoriFinal: string = "";
  while (kategoriFinal === "") {
    const pilihan: string = (await tanya(`Nomor kategori (1-${DAFTAR_KATEGORI.length})               : `)).trim();
    // switch memetakan nomor pilihan ke nama kategori
    switch (pilihan) {
      case "1":
        kategoriFinal = DAFTAR_KATEGORI[0];
        break;
      case "2":
        kategoriFinal = DAFTAR_KATEGORI[1];
        break;
      case "3":
        kategoriFinal = DAFTAR_KATEGORI[2];
        break;
      case "4":
        kategoriFinal = DAFTAR_KATEGORI[3];
        break;
      default:
        tampilkanError(`Kategori tidak valid. Masukkan angka 1 sampai ${DAFTAR_KATEGORI.length}.`);
        break;
    }
  }
  return kategoriFinal;
}

// Menampilkan data satu peminjaman secara rapi (dipakai juga oleh fitur lain)
function tampilkanDetailPeminjaman(data: Peminjaman): void {
  console.log(`   Kode          : ${data.id}`);
  console.log(`   Peminjam      : ${data.namaPeminjam}`);
  console.log(`   Judul buku    : ${data.judulBuku}`);
  console.log(`   Kategori      : ${data.kategori}`);
  console.log(`   Lama pinjam   : ${data.lamaPinjam} hari`);
  console.log(`   Terlambat     : ${data.hariTerlambat} hari`);
  console.log(`   Status        : ${tentukanStatus(data)}`);
  console.log(`   Denda         : ${formatRupiah(hitungDenda(data))}`);
}

// Fitur Create: mencatat peminjaman baru ke array daftarPeminjaman
async function tambahPeminjaman(): Promise<void> {
  console.log("\n--- CATAT PEMINJAMAN BARU ---");
  const id: string = await bacaKodePeminjaman();
  const namaPeminjam: string = await bacaNamaPeminjam();
  const judulBuku: string = await bacaJudulBuku(namaPeminjam);
  const kategori: string = await bacaKategori();
  const lamaPinjam: number = await bacaBilanganBulat(
    "Lama pinjam",
    `Lama pinjam (${LAMA_PINJAM_MIN}-${LAMA_PINJAM_MAKS} hari)            : `,
    LAMA_PINJAM_MIN,
    LAMA_PINJAM_MAKS,
  );

  // Susun object peminjaman baru; peminjaman baru belum terlambat dan belum dikembalikan
  const dataBaru: Peminjaman = { id, namaPeminjam, judulBuku, kategori, lamaPinjam, hariTerlambat: 0, dikembalikan: false };

  // Tampilkan pratinjau dan minta konfirmasi sebelum menyimpan
  console.log("\nPeriksa kembali data peminjaman:");
  tampilkanDetailPeminjaman(dataBaru);
  const setuju: boolean = await bacaKonfirmasi("Simpan peminjaman ini? (Y/N): ");
  if (setuju) {
    daftarPeminjaman.push(dataBaru); // simpan ke array
    console.log(`\n[Berhasil] ${dataBaru.id} - "${dataBaru.judulBuku}" dipinjam ${dataBaru.namaPeminjam}. Total catatan sekarang ${daftarPeminjaman.length}.`);
    // Pengingat batas waktu dan denda jika terlambat
    console.log(`[Pengingat] Kembalikan dalam ${dataBaru.lamaPinjam} hari. Denda ${formatRupiah(DENDA_PER_HARI)} per hari keterlambatan.`);
  } else {
    console.log("\n[Dibatalkan] Data peminjaman tidak disimpan.");
  }
}

/* =============================================================================
 * BLOK 2 - ANGGOTA 2 (CRISTIAN): FITUR READ DAN UPDATE  (dikerjakan Progress 4 dan 5)
 * BLOK 3 - ANGGOTA 3 (BAGAS): FITUR DELETE DAN SEARCH (dikerjakan Progress 5 dan 6)
 * ========================================================================== */

// Penanda sementara untuk fitur yang belum diimplementasikan
function fiturBelumTersedia(namaFitur: string, nomorProgress: number): void {
  console.log(`\n[Info] Fitur ${namaFitur} sedang dikembangkan (dijadwalkan Progress ${nomorProgress}).`);
}

/* =============================================================================
 * BLOK 1 - ANGGOTA 1 (DANIAL): MENU UTAMA (LOOP)
 * ========================================================================== */

// Menampilkan judul, ringkasan peminjaman, dan daftar pilihan menu (fungsi tanpa parameter)
function tampilkanMenu(): void {
  const ringkasan: Ringkasan = hitungRingkasan();
  console.log("");
  cetakGaris("=");
  console.log(`  APLIKASI PEMINJAMAN BUKU - ${NAMA_PERPUS}`);
  cetakGaris("=");
  console.log(`  Total catatan : ${ringkasan.totalTransaksi}    Dipinjam: ${ringkasan.sedangDipinjam}    Kembali: ${ringkasan.sudahKembali}`);
  console.log(`  Total denda   : ${formatRupiah(ringkasan.totalDenda)}`);
  console.log(`  Rata-rata lama pinjam : ${ringkasan.rataRataLama.toFixed(1)} hari`);
  // Peringatan hanya muncul jika ada peminjaman yang terlambat
  if (ringkasan.jumlahTerlambat > 0) {
    console.log(`  [!] ${ringkasan.jumlahTerlambat} peminjaman terlambat, segera hubungi peminjam.`);
  }
  cetakGaris("-");
  console.log("  1. Catat Peminjaman        (Create)");
  console.log("  2. Lihat Semua Peminjaman  (Read)");
  console.log("  3. Lihat Detail Peminjaman (Read by ID)");
  console.log("  4. Ubah / Pengembalian     (Update)");
  console.log("  5. Hapus Peminjaman        (Delete)");
  console.log("  6. Cari Peminjaman         (Search)");
  console.log("  0. Keluar");
  cetakGaris("-");
}

// Menu utama berulang (while) sampai pengguna memilih 0 (Keluar)
async function menuUtama(): Promise<void> {
  let berjalan: boolean = true; // selama true, menu terus ditampilkan
  let jumlahSalahBeruntun: number = 0; // hitung input menu salah berturut-turut
  while (berjalan) {
    tampilkanMenu();
    const pilihan: string = (await tanya("Pilih menu (0-6): ")).trim();
    // Input kosong ditangani lebih dulu sebelum masuk switch
    if (pilihan === "") {
      tampilkanError("Pilihan menu tidak boleh kosong.");
      jumlahSalahBeruntun += 1;
      continue;
    }
    // switch menentukan fitur yang dijalankan sesuai pilihan
    switch (pilihan) {
      case "1":
        await tambahPeminjaman();
        break;
      case "2":
        fiturBelumTersedia("Lihat Semua Peminjaman", 4);
        break;
      case "3":
        fiturBelumTersedia("Lihat Detail Peminjaman", 4);
        break;
      case "4":
        fiturBelumTersedia("Ubah Data / Pengembalian", 5);
        break;
      case "5":
        fiturBelumTersedia("Hapus Peminjaman", 5);
        break;
      case "6":
        fiturBelumTersedia("Cari Peminjaman", 6);
        break;
      case "0":
        berjalan = false; // menghentikan pengulangan menu
        break;
      default:
        tampilkanError(`Pilihan "${pilihan}" tidak valid. Masukkan angka 0 sampai 6.`);
        jumlahSalahBeruntun += 1;
        break;
    }
    // Pilihan yang valid mengatur ulang hitungan salah; 3 kali salah memunculkan bantuan
    if (pilihan >= "0" && pilihan <= "6" && pilihan.length === 1) {
      jumlahSalahBeruntun = 0;
    } else if (jumlahSalahBeruntun >= 3) {
      console.log("   Petunjuk: ketik satu angka sesuai daftar menu, lalu tekan Enter.");
    }
  }
  console.log(`\nTerima kasih telah memakai Aplikasi Peminjaman Buku (${NAMA_PERPUS}). Sampai jumpa!`);
}

/* =============================================================================
 * BLOK 4 - BERSAMA: TITIK MASUK PROGRAM
 * ========================================================================== */

// Fungsi utama: menjalankan menu lalu menutup input setelah selesai
async function main(): Promise<void> {
  await menuUtama();
  rl.close();
}

// Jalankan program
main();

