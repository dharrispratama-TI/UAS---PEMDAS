# Aplikasi Peminjaman Buku Perpustakaan (Console TypeScript)

Proyek UAS Pemrograman Dasar, Teknologi Informasi, Fakultas Vokasi Universitas Brawijaya (Semester Ganjil 2026/2027).

Aplikasi terminal untuk mencatat peminjaman buku di "Perpustakaan Cendekia": mencatat peminjaman baru, melihat daftar dan detail, mengubah data atau mencatat pengembalian, menghapus, dan mencari peminjaman. Aplikasi juga menghitung denda keterlambatan (Rp1.000 per hari). Data disimpan di memori dalam bentuk array of object.

- **Kelas / Kelompok:** T1G / Kelompok 08
- **Repository (Public):** https://github.com/dharrispratama-TI/UAS---PEMDAS

## Anggota Tim dan Pembagian Tugas

| No | Nama | NIM | Akun GitHub | Fitur / Bagian Kode yang Dikerjakan 
|----|------|-----|-------------|--------------------------------------
| 1 | Danial Rajwa Harris Pratama | 263140707111057 | https://github.com/dharrispratama-TI | Setup repository, struktur data dan seed (BLOK 0), fungsi input terminal, menu utama (loop), fitur **Create** dan validasinya (BLOK 1) 
| 2 | Cristian Lambok Marshel | 263140707111077 | @&lt;username2&gt; | Fungsi validasi input (`bacaBilanganBulat`, `bacaTeksWajib`, `bacaKonfirmasi`), fitur **Read** dan **Update/pengembalian** (BLOK 2), flowchart dan Bab II laporan | 
| 3 | Bagas Febrianto | 263140707111078 | https://github.com/bagasvscode-svg | Fungsi utilitas dan perhitungan (`formatRupiah`, `hitungDenda`, `tentukanStatus`, `hitungRingkasan`, `cariPeminjamanById`), fitur **Delete** dan **Search** (BLOK 3), README dan Bab I laporan | 

Kode di `src/index.ts` dibagi per BLOK sesuai tabel di atas agar tiap anggota bisa bekerja di branch masing-masing tanpa sering bentrok.

### Rencana kerja per progress

| Progress | Tenggat | Danial (Anggota 1) | Cristian (Anggota 2) | Bagas (Anggota 3) | Status |
|---|---|---|---|---|---|
| 1 | Sen, 23 Nov 2026 | Repo, `tsconfig.json`, `.gitignore`, Hello console | Proposal (`docs/PROPOSAL.md`) | README awal, tabel tugas | Selesai |
| 2 | Jum, 27 Nov 2026 | Struktur data, seed, menu utama (loop + switch) | Fungsi validasi input, flowchart | Fungsi utilitas dan perhitungan denda (operator) | Selesai |
| 3 | Sen, 30 Nov 2026 | Fitur Create (ID unik, push, konfirmasi) | Validasi teks/angka/Y-N dipakai di Create | Ringkasan di menu, batas pinjam aktif, cek pinjaman ganda | Selesai |
| 4 | Rab, 2 Des 2026 | Review PR | Fitur Read (semua data + detail by ID, data kosong) | Review PR | Belum |
| 5 | Jum, 4 Des 2026 | Review PR | Fitur Update (ubah data, catat pengembalian + hari terlambat) | Fitur Delete (konfirmasi Y/N) | Belum |
| 6 | Sen, 7 Des 2026 | Review PR | Review PR | Fitur Search (kata kunci + filter) | Belum |
| 7 | Jum, 11 Des 2026 | Finalisasi kode | Finalisasi laporan Bab II dan III | README final, Bab I | Belum |

## Fitur

| Menu | Fitur | Status |
|---|---|---|
| 1 | Catat peminjaman (Create): kode otomatis/manual yang unik, validasi nama peminjam, judul, kategori, lama pinjam, konfirmasi Y/N | Sudah |
| 2 | Lihat semua peminjaman (Read) | Progress 4 |
| 3 | Lihat detail peminjaman berdasarkan kode (Read by ID) | Progress 4 |
| 4 | Ubah data / catat pengembalian (Update) | Progress 5 |
| 5 | Hapus catatan peminjaman dengan konfirmasi Y/N (Delete) | Progress 5 |
| 6 | Cari peminjaman: kata kunci nama/judul + filter kategori/status (Search) | Progress 6 |
| 0 | Keluar | Sudah |

Menu utama berulang sampai pengguna memilih 0. Input menu kosong atau tidak valid ditolak dengan pesan, dan program tidak berhenti. Di atas menu tampil ringkasan: total catatan, jumlah yang masih dipinjam dan sudah kembali, total denda, rata-rata lama pinjam, dan jumlah peminjaman terlambat.

### Validasi input pada Create

- Kode peminjaman: boleh dikosongkan (dibuat otomatis `PJM-xxx`), jika diisi harus berformat `PJM-` + 3 digit dan belum dipakai.
- Nama peminjam dan judul buku: tidak boleh kosong, 3 sampai 50 karakter.
- Satu peminjam paling banyak meminjam 3 buku yang belum dikembalikan.
- Peminjam yang sama tidak boleh meminjam judul yang sama selama buku itu belum dikembalikan.
- Kategori: dipilih dengan nomor 1 sampai 4 (Fiksi, Nonfiksi, Pelajaran, Referensi).
- Lama pinjam: tidak boleh kosong, harus angka (bukan NaN), bilangan bulat, 1 sampai 14 hari.
- Konfirmasi simpan hanya menerima Y atau N.

## Cara Instal dan Menjalankan

Butuh Node.js (disarankan versi 18 ke atas).

```powershell
npm install
```

```powershell
npx ts-node src/index.ts
```

Bisa juga dengan `npm start`. Untuk mengecek tipe tanpa menjalankan: `npm run cek`.

## Struktur Proyek

```
uas-peminjaman-buku/
├── src/
│   └── index.ts        (seluruh kode: tipe data, seed, fungsi, fitur, menu utama)
├── docs/
│   ├── PROPOSAL.md     (proposal dan analisis Bagian A)
│   ├── FLOWCHART.md    (flowchart Bagian B, versi Mermaid + keterangan)
│   ├── flowchart-menu-utama.png
│   ├── PANDUAN_GIT.md  (alur branch, commit, dan Pull Request tim)
│   └── UAS_T1G_Kelompok-08.docx (draft laporan)
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Pemenuhan Ketentuan (sampai Progress 3)

| Ketentuan | Lokasi di `src/index.ts` |
|---|---|
| Aritmatika `+ - * / %` | `formatRupiah()` (`%`, `-`, `+`), `hitungRingkasan()` (`-`), `bacaNamaPeminjam()` (`-`), `buatIdBaru()` (`+`) |
| Perbandingan `> < >= <= === !==` | `bacaBilanganBulat()`, `tentukanStatus()`, `bacaNamaPeminjam()`, `menuUtama()`, `bacaKodePeminjaman()` |
| Logika `&& \|\| !` | `bacaKonfirmasi()`, `hitungRingkasan()`, `bacaTeksWajib()`, `bacaJudulBuku()`, `hitungPinjamanAktif()` |
| Compound `+= -= *= /=` | `hitungRingkasan()` (`+=`, `/=`), `formatRupiah()` (`-=`, `/=`), `hitungDenda()` (`*=`) |
| if (>= 4, satu majemuk) | Banyak; majemuk di `hitungRingkasan()`, `hitungPinjamanAktif()`, `menuUtama()` |
| switch (>= 3 case + default) | `menuUtama()` (7 case + default), `bacaKategori()` (4 case + default) |
| Nested 3 tingkat | `bacaKodePeminjaman()`: `while` → `if` format → `if` duplikat |
| string, number, boolean, const, let | Interface `Peminjaman`, konstanta BLOK 0, variabel `let` di tiap fungsi |
| Loop | `while` (menu, validasi), `do...while` (`formatRupiah`), `for` (`hitungRingkasan`), `for...of` (`buatIdBaru`, `bacaKategori`), `forEach` (`hitungPinjamanAktif`) |
| Array | `push` (`tambahPeminjaman`), `find` (`cariPeminjamanById`, `bacaJudulBuku`) |
| Fungsi bertipe | 20+ fungsi; hitung: `hitungDenda()`, `hitungPinjamanAktif()`; void: `tampilkanMenu()`, `cetakGaris()`; tanpa parameter: `hitungRingkasan()`; dengan parameter: `formatRupiah()` |

## Screenshot

Lihat bagian 3.3 pada draft laporan di folder `docs/`.
