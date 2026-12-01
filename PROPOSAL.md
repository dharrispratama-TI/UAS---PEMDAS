# Proposal dan Analisis Awal: Aplikasi Peminjaman Buku Perpustakaan

Dokumen ini berisi Bagian A (Problem Solving dan Computational Thinking) dan menjadi sumber isi Bab I laporan.

## Tema

**Aplikasi Peminjaman Buku Perpustakaan**: aplikasi console TypeScript untuk mencatat dan mengelola peminjaman buku di "Perpustakaan Cendekia".

## 1.1 Deskripsi Masalah

| Komponen | Uraian |
|---|---|
| Latar belakang masalah | Banyak perpustakaan sekolah dan kampung masih mencatat peminjaman di buku besar. Petugas sulit mengetahui siapa yang belum mengembalikan buku, mudah salah menghitung denda, dan tidak bisa mencegah satu orang meminjam terlalu banyak buku. Aplikasi ini membantu petugas mencatat, melihat, mengubah, menghapus, dan mencari data peminjaman langsung di komputer meja layanan tanpa internet, sekaligus menunjukkan peminjaman yang terlambat dan total dendanya. |
| Pengguna sistem | Petugas (pustakawan) di meja peminjaman. |
| Data input | Pilihan menu (0-6); saat Create: kode peminjaman (opsional), nama peminjam, judul buku, nomor kategori, lama pinjam (hari), konfirmasi Y/N; saat Read by ID, Update, dan Delete: kode peminjaman, data yang diubah (termasuk status kembali dan hari terlambat), konfirmasi Y/N; saat Search: kata kunci (nama peminjam atau judul) dan filter (kategori atau status). |
| Data output | Ringkasan di atas menu (total catatan, jumlah masih dipinjam dan sudah kembali, total denda, rata-rata lama pinjam, jumlah terlambat); pratinjau dan detail peminjaman; tabel daftar peminjaman; hasil pencarian beserta jumlahnya; denda per peminjaman (hari terlambat x Rp1.000); status (DIPINJAM/TERLAMBAT/DIKEMBALIKAN); pesan berhasil, dibatalkan, data kosong, kode tidak ditemukan, dan pesan kesalahan validasi. |
| Entitas data dan properti | **Peminjaman**: `id: string` (kode unik, contoh PJM-001); `namaPeminjam: string`; `judulBuku: string`; `kategori: string` (Fiksi, Nonfiksi, Pelajaran, Referensi); `lamaPinjam: number` (hari); `hariTerlambat: number` (hari, 0 jika tepat waktu); `dikembalikan: boolean` (true jika buku sudah kembali). |

## 1.2 Decomposition

| No | Sub masalah / sub proses | Uraian |
|---|---|---|
| 1 | Inisialisasi data | Menyiapkan struktur `Peminjaman`, konstanta (denda per hari, batas lama pinjam, batas pinjam aktif), dan 5 data awal di array `daftarPeminjaman`. |
| 2 | Menu utama | Menampilkan ringkasan dan daftar menu berulang, membaca pilihan, menolak pilihan kosong/tidak valid, berhenti saat memilih 0. |
| 3 | Create (catat peminjaman) | Membaca dan memvalidasi kode, nama peminjam, judul, kategori, lama pinjam; membuat ID unik; cek batas pinjam aktif dan pinjaman ganda; konfirmasi; simpan dengan `push`. |
| 4 | Read (lihat data) | Menampilkan seluruh peminjaman dalam tabel rapi dan detail satu peminjaman berdasarkan kode; pesan khusus bila data kosong. |
| 5 | Update (ubah data / pengembalian) | Mencari berdasarkan kode, mengubah data, mencatat pengembalian dan hari terlambat sehingga denda terhitung; pesan bila kode tidak ditemukan. |
| 6 | Delete (hapus data) | Mencari berdasarkan kode, menampilkan datanya, konfirmasi Y/N, menghapus dengan `splice`; pesan bila kode tidak ditemukan. |
| 7 | Search (cari data) | Mencari berdasarkan kata kunci nama peminjam atau judul tanpa membedakan huruf besar/kecil, ditambah filter kategori atau status; menampilkan jumlah hasil atau pesan tidak ditemukan. |
| 8 | Validasi dan perhitungan | Fungsi bersama: validasi teks/angka/Y-N, format rupiah, denda, status, ringkasan. |

## 1.3 Pattern Recognition

| No | Pola | Penerapan |
|---|---|---|
| 1 | Pengulangan menu | Tampilkan menu → baca pilihan → jalankan fitur → kembali ke menu, diulang dengan `while` sampai pilihan 0. |
| 2 | Validasi input berulang | Setiap input memakai pola yang sama: tanya → periksa → jika salah tampilkan pesan dan tanya lagi. Pola ini dibuat menjadi fungsi `bacaTeksWajib()`, `bacaBilanganBulat()`, `bacaKonfirmasi()` agar dipakai ulang oleh Create dan Update. |
| 3 | Pencarian data di array berdasarkan kode | Read by ID, Update, Delete, dan cek duplikasi kode sama-sama mencari peminjaman dengan kode tertentu, sehingga cukup satu fungsi `cariPeminjamanById()` (memakai `find`). |
| 4 | Penelusuran seluruh data untuk menghitung | Total denda, jumlah dipinjam, jumlah terlambat, rata-rata lama pinjam, dan jumlah pinjaman aktif seorang peminjam dihitung dengan menelusuri array dan operator `+=`. |
| 5 | Tampilan data peminjaman | Pratinjau Create, detail Read, dan konfirmasi Delete memakai format yang sama lewat `tampilkanDetailPeminjaman()`. |

## 1.4 Abstraction

| Informasi relevan (dipakai sistem) | Informasi tidak relevan (diabaikan) |
|---|---|
| Kode peminjaman, nama peminjam, judul buku, kategori | Alamat, nomor telepon, dan foto peminjam |
| Lama pinjam, hari terlambat, status dikembalikan | Tanggal kalender dan jam peminjaman yang persis |
| Denda per hari (Rp1.000) dan total denda | Cara pembayaran denda dan bukti pembayarannya |
| Batas 3 buku aktif per peminjam | Penerbit, tahun terbit, ISBN, jumlah halaman buku |
| Kata kunci dan filter pencarian | Lokasi rak dan jumlah eksemplar di gudang |
| Pilihan menu, konfirmasi Y/N, pesan validasi | Login petugas dan riwayat perubahan data |

## 1.5 Algorithmic Thinking

### A. Menu utama

1. Mulai program.
2. Siapkan array `daftarPeminjaman` berisi 5 data awal.
3. Set `berjalan = true`.
4. Selama `berjalan` bernilai true, ulangi langkah 5 sampai 9.
5. Hitung ringkasan (total catatan, dipinjam, kembali, terlambat, total denda, rata-rata lama pinjam) lalu tampilkan bersama daftar menu 1-6 dan 0.
6. Baca pilihan menu dari pengguna.
7. Jika pilihan kosong, tampilkan "Pilihan menu tidak boleh kosong" dan kembali ke langkah 4.
8. Periksa pilihan dengan switch: 1 → Create, 2 → Read semua, 3 → Read detail, 4 → Update, 5 → Delete, 6 → Search, 0 → set `berjalan = false`, lainnya → tampilkan "Pilihan tidak valid".
9. Jika sudah 3 kali berturut-turut salah memilih, tampilkan petunjuk cara memilih menu.
10. Setelah pengulangan berhenti, tampilkan ucapan terima kasih.
11. Selesai.

### B. Create (catat peminjaman)

1. Tampilkan judul "CATAT PEMINJAMAN BARU".
2. Baca kode peminjaman.
   - Jika kosong, buat kode otomatis: cari angka kode terbesar dengan pengulangan, lalu tambah 1 (contoh PJM-006).
   - Jika diisi, ubah ke huruf besar. Jika formatnya bukan `PJM-` + 3 digit, tampilkan pesan dan ulangi. Jika format benar tetapi kode sudah dipakai, tampilkan pesan duplikasi dan ulangi.
3. Baca nama peminjam (tidak boleh kosong, 3-50 karakter). Hitung jumlah buku yang masih ia pinjam. Jika sudah 3, tampilkan pesan batas dan ulangi; jika 1-2, tampilkan sisa kuota.
4. Baca judul buku (tidak boleh kosong, 3-50 karakter). Ulangi jika peminjam yang sama masih meminjam judul yang sama dan belum mengembalikannya.
5. Tampilkan pilihan kategori 1-4, baca nomornya, dan petakan dengan switch. Ulangi jika nomor tidak valid.
6. Baca lama pinjam. Ulangi jika kosong, bukan angka (NaN), bukan bilangan bulat, kurang dari 1, atau lebih dari 14 hari.
7. Susun object peminjaman baru dengan `hariTerlambat = 0` dan `dikembalikan = false`.
8. Tampilkan pratinjau data termasuk status dan denda.
9. Minta konfirmasi Y/N (ulangi jika jawaban bukan Y atau N).
10. Jika Y, simpan dengan `daftarPeminjaman.push(dataBaru)`, tampilkan pesan berhasil, total catatan terbaru, dan pengingat batas waktu serta denda per hari.
11. Jika N, tampilkan "Data peminjaman tidak disimpan".
12. Kembali ke menu utama.

### C. Read, Update, Delete, Search

Dilengkapi pada Progress 4 sampai 6 sesuai fitur yang dikerjakan.

## Rencana fitur selanjutnya

- **Read:** tabel kode, peminjam, judul, kategori, lama, status, denda; detail berdasarkan kode; pesan "Belum ada data peminjaman" bila array kosong.
- **Update:** pilih kode, ubah data (kolom boleh dikosongkan untuk mempertahankan nilai lama) atau catat pengembalian beserta hari terlambat.
- **Delete:** konfirmasi Y/N lalu `splice` pada indeks hasil `findIndex`.
- **Search:** kata kunci nama peminjam/judul (`toLowerCase().includes`) dengan filter kategori dan status (`filter`), menampilkan jumlah hasil.
