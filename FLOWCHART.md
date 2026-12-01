# Bagian B: Flowchart Alur Menu Utama

Gambar untuk laporan: [flowchart-menu-utama.png](flowchart-menu-utama.png)

![Flowchart alur menu utama](flowchart-menu-utama.png)

## Versi Mermaid (bisa dibuka langsung di GitHub)

```mermaid
flowchart TD
    A([MULAI]) --> B["Inisialisasi:<br/>daftarPeminjaman = 5 data awal<br/>berjalan = true"]
    B --> C{berjalan = true ?}
    C -- Ya --> D["hitungRingkasan()"]
    D --> E[/"Tampilkan judul, ringkasan, menu 1-6, 0"/]
    E --> F[/Input pilihan menu/]
    F --> G{pilihan kosong ?}
    G -- Ya --> H[/"Pesan: pilihan menu tidak boleh kosong"/]
    G -- Tidak --> I{"switch (pilihan)"}
    I -- 1 --> J[["tambahPeminjaman() (Create)"]]
    I -- 2 --> K[/"Info: Read semua (Progress 4)"/]
    I -- 3 --> L[/"Info: Read detail (Progress 4)"/]
    I -- 4 --> M[/"Info: Update (Progress 5)"/]
    I -- 5 --> N[/"Info: Delete (Progress 5)"/]
    I -- 6 --> O[/"Info: Search (Progress 6)"/]
    I -- 0 --> P["berjalan = false"]
    I -- lainnya --> Q[/"Pesan: pilihan tidak valid"/]
    H --> C
    J --> C
    K --> C
    L --> C
    M --> C
    N --> C
    O --> C
    P --> C
    Q --> C
    C -- Tidak --> R[/Tampilkan ucapan terima kasih/]
    R --> S([SELESAI])
```

## 2.2 Keterangan Alur

Program dimulai dengan menyiapkan array `daftarPeminjaman` berisi 5 data awal dan variabel `berjalan = true`. Keputusan `berjalan = true ?` adalah kondisi pengulangan `while (berjalan)` di fungsi `menuUtama()`. Selama kondisinya Ya, program memanggil `hitungRingkasan()`, menampilkan menu lewat `tampilkanMenu()`, lalu membaca pilihan.

Pilihan kosong ditangani lebih dulu oleh `if (pilihan === "")`: program menampilkan pesan lalu `continue` kembali ke awal pengulangan. Pilihan yang terisi masuk ke `switch (pilihan)`. Case 1 memanggil `tambahPeminjaman()` (fitur Create, digambar sebagai proses terdefinisi karena merupakan fungsi tersendiri). Case 2 sampai 6 saat ini menampilkan informasi bahwa fitur sedang dikembangkan dan akan diganti dengan pemanggilan fungsi Read, Update, Delete, dan Search pada progress berikutnya. Case 0 mengubah `berjalan` menjadi false, dan `default` menampilkan pesan pilihan tidak valid.

Semua cabang kembali ke keputusan `berjalan = true ?`. Ketika pengguna memilih 0, kondisi bernilai Tidak sehingga pengulangan berhenti, program menampilkan ucapan terima kasih, lalu selesai (`rl.close()` di fungsi `main()`).
