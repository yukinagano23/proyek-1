# StokKu - Manajemen Stok Barang

StokKu adalah aplikasi web sederhana untuk mencatat dan memantau stok barang di warung atau toko kecil. Aplikasi berjalan sepenuhnya di browser, tanpa server, tanpa database, dan tanpa instalasi library. Seluruh data disimpan di perangkat pengguna.

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Screenshot](#screenshot)
- [Teknologi](#teknologi)
- [Struktur Proyek](#struktur-proyek)
- [Cara Menjalankan](#cara-menjalankan)
- [Panduan Penggunaan](#panduan-penggunaan)
- [Aturan dan Validasi](#aturan-dan-validasi)
- [Penyimpanan Data](#penyimpanan-data)
- [Navigasi dan Rute](#navigasi-dan-rute)
- [Keterbatasan](#keterbatasan)

## Fitur Utama

- **Daftar stok** dengan kartu per barang yang menampilkan nama, satuan, batas minimum, dan jumlah stok saat ini.
- **Ringkasan** jumlah total barang dan jumlah barang yang stoknya menipis.
- **Pencarian** barang berdasarkan nama, hasilnya langsung berubah saat mengetik.
- **Filter** antara semua barang dan barang dengan stok menipis.
- **Penanda stok menipis** berupa garis merah di sisi kartu, ikon merah, dan lencana "Stok Menipis".
- **Detail barang** berisi stok saat ini, batas minimum, bilah progres, dan status stok.
- **Pencatatan mutasi** barang masuk dan barang keluar lengkap dengan catatan opsional.
- **Riwayat mutasi** berisi 10 catatan terakhir beserta tanggal dan jam.
- **Tambah barang baru** dengan satuan, stok awal, batas minimum, dan foto opsional.
- **Ubah batas minimum stok** dari halaman detail.
- **Hapus barang** dengan dialog konfirmasi.
- **Tampilan responsif** yang memenuhi lebar dan tinggi layar, dengan padding yang menyesuaikan ukuran layar.
- **Penyimpanan otomatis** di browser, data tetap ada setelah halaman ditutup atau dimuat ulang.

## Screenshot

### Daftar Stok

<img width="1366" height="641" alt="gambar" src="https://github.com/user-attachments/assets/2b9f2b94-e4f2-48ca-b4d2-d9d795d0c681" />

Halaman utama berisi kolom pencarian, kartu ringkasan, filter, dan daftar barang.

### Filter Stok Menipis

<img width="1366" height="638" alt="gambar" src="https://github.com/user-attachments/assets/f832cd0d-f9cd-402c-8fc9-3a4c35d5a810" />

Hanya barang dengan stok di bawah batas minimum yang ditampilkan.

### Detail dan Mutasi Stok

<img width="1366" height="641" alt="gambar" src="https://github.com/user-attachments/assets/50e79039-5f54-4b32-9d3d-bb2769dd91db" />

Menampilkan stok saat ini, bilah progres, tombol barang masuk/keluar, dan riwayat mutasi.

### Catat Barang Masuk / Keluar

<img width="1366" height="641" alt="gambar" src="https://github.com/user-attachments/assets/87b7b7e3-1b90-4af2-831a-850d5e3140d9" />

Lembar yang muncul dari bawah layar untuk mengisi jumlah dan catatan.

### Tambah Barang Baru

<img width="1352" height="640" alt="gambar" src="https://github.com/user-attachments/assets/4b633561-d2ba-4358-9256-10f39d25daf0" />

Formulir untuk mengisi nama, satuan, stok awal, batas minimum, dan foto.

## Teknologi

| Bagian | Keterangan |
|---|---|
| HTML5 | Struktur halaman, elemen `<dialog>` untuk dialog konfirmasi |
| CSS3 | Variabel CSS, Grid, Flexbox, `clamp()` untuk padding responsif |
| JavaScript (vanilla) | Logika aplikasi, tanpa framework dan tanpa library |
| localStorage | Penyimpanan data di browser |
| SVG inline | Seluruh ikon digambar lewat JavaScript, tanpa file gambar |

## Struktur Proyek

```
.
├── index.html     # Kerangka halaman: daftar, detail, tambah, lembar mutasi, dialog
├── style.css      # Seluruh tampilan dan responsivitas
├── script.js      # Logika aplikasi: data, tampilan, routing, validasi
├── README.md
└── screenshots/   # Gambar tangkapan layar untuk README
```

## Cara Menjalankan

Aplikasi tidak membutuhkan proses build maupun dependensi.

**Cara 1: langsung dibuka**

1. Letakkan `index.html`, `style.css`, dan `script.js` dalam satu folder.
2. Buka `index.html` dengan browser modern (Chrome, Edge, Firefox, atau Safari).

**Cara 2: lewat server lokal** (disarankan agar penyimpanan konsisten)

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

Saat pertama kali dibuka, aplikasi memuat 5 barang contoh: Beras 5 kg, Minyak Goreng 1 L, Gula Pasir, Telur, dan Kopi Sachet.

## Panduan Penggunaan

### 1. Melihat dan Mencari Stok

1. Halaman **Daftar Stok** muncul saat aplikasi dibuka.
2. Kartu **Total Barang** menunjukkan jumlah seluruh barang, kartu **Stok Menipis** menunjukkan jumlah barang yang stoknya di bawah batas minimum.
3. Ketik nama barang di kolom pencarian, misalnya `beras` atau `kopi`. Pencarian tidak membedakan huruf besar dan kecil.
4. Tekan chip **Semua** untuk menampilkan seluruh barang, atau **Stok Menipis** untuk hanya menampilkan barang yang perlu direstok.
5. Pencarian dan filter bisa dipakai bersamaan.

Barang dengan stok menipis ditandai garis merah di sisi kartu, ikon merah, angka stok merah, dan lencana **Stok Menipis**. Barang dengan stok aman berwarna hijau.

### 2. Menambah Barang Baru

1. Tekan tombol **Tambah Barang** di pojok kanan bawah.
2. Isi formulir:
   - **Nama Barang** (wajib), misalnya `Minyak Goreng Bimoli 1L`.
   - **Satuan**: pilih `pcs`, `kg`, `liter`, `dus`, atau `pak`.
   - **Stok Awal**: atur dengan tombol `+` dan `-`, atau ketik angka langsung.
   - **Batas Minimum Stok**: peringatan muncul jika stok turun di bawah angka ini. Nilai awalnya 5.
   - **Foto Barang** (opsional): ketuk area foto, pilih gambar JPG atau PNG maksimal 5 MB.
3. Tekan **Simpan**. Tekan **Batal** untuk kembali tanpa menyimpan.

Jika stok awal lebih dari 0, aplikasi otomatis mencatatnya di riwayat sebagai mutasi masuk dengan catatan "Stok awal".

### 3. Mencatat Barang Masuk dan Keluar

1. Pada daftar stok, tekan kartu barang untuk membuka halaman **Detail & Mutasi Stok**.
2. Tekan **Barang Masuk** (stok bertambah, misalnya dari supplier) atau **Barang Keluar** (stok berkurang, misalnya penjualan).
3. Pada lembar yang muncul:
   - Jenis mutasi bisa diganti lewat tombol **Barang Masuk** / **Barang Keluar** di bagian atas.
   - Isi **Jumlah** dengan tombol `+` dan `-` atau ketik angka.
   - Isi **Catatan** jika perlu, misalnya `Dari supplier A`. Jika kosong, catatan otomatis menjadi "Barang masuk" atau "Barang keluar".
4. Tekan **Simpan**. Stok langsung diperbarui dan muncul pesan "Stok berhasil diperbarui".

Lembar dapat ditutup dengan tombol silang, klik area gelap di luar lembar, atau tombol `Esc`.

### 4. Membaca Halaman Detail

Halaman detail menampilkan:

- Foto atau ikon barang, nama, satuan, dan kategori.
- **Stok Saat Ini** dan **Batas minimum stok**.
- **Bilah progres** yang membandingkan stok dengan batas minimum, merah jika menipis dan hijau jika aman.
- Status **Perlu segera restok** atau **Stok aman**.
- **Riwayat Mutasi**: 10 catatan terbaru. Mutasi masuk berwarna hijau dengan tanda `+`, mutasi keluar berwarna cokelat dengan tanda `-`. Tanggal tampil sebagai "Hari ini", "Kemarin", atau tanggal lengkap.

### 5. Mengubah Batas Minimum Stok

1. Buka detail barang, lalu tekan ikon pensil di samping nama.
2. Atur angka baru pada dialog **Batas Minimum Stok**.
3. Tekan **Simpan**. Status stok dan jumlah barang menipis langsung menyesuaikan.

### 6. Menghapus Barang

1. Buka detail barang, lalu tekan ikon tempat sampah di pojok kanan atas.
2. Konfirmasi pada dialog **Hapus barang?** dengan menekan **Hapus**, atau **Batal** untuk membatalkan.

Barang beserta seluruh riwayat mutasi dan fotonya terhapus permanen.

## Aturan dan Validasi

| Aturan | Keterangan |
|---|---|
| Stok menipis | Terjadi jika stok **kurang dari** batas minimum. Stok yang sama persis dengan batas minimum masih dianggap aman. |
| Nama barang | Wajib diisi. Jika kosong, kolom ditandai merah dengan pesan "Nama barang wajib diisi". |
| Jumlah mutasi | Harus lebih dari 0. |
| Barang keluar | Tidak boleh melebihi stok tersedia. Tombol Simpan dinonaktifkan dan muncul pesan jumlah stok yang tersedia. |
| Input angka | Hanya angka yang diterima. Karakter lain dihapus otomatis. |
| Format foto | Hanya JPG atau PNG. |
| Ukuran foto | Maksimal 5 MB sebelum diperkecil. |
| Pengolahan foto | Diperkecil otomatis (sisi terpanjang 160 px, JPEG) agar penyimpanan hemat. |

## Penyimpanan Data

- Data disimpan di **localStorage** browser dengan kunci `stokku:v1`, dalam satu JSON berisi daftar barang dan penghitung ID.
- Foto disimpan sebagai teks base64 di dalam data barang yang bersangkutan.
- Setiap perubahan (tambah, mutasi, ubah batas minimum, hapus) langsung disimpan.
- Data bersifat lokal: tidak terkirim ke mana pun dan tidak dibagikan antarperangkat atau antarbrowser.

**Mengembalikan ke data contoh:** buka DevTools, pilih Application, lalu Local Storage, hapus kunci `stokku:v1`, dan muat ulang halaman.

## Navigasi dan Rute

Aplikasi memakai hash pada URL sehingga tombol Back/Forward browser berfungsi.

| URL | Halaman |
|---|---|
| `#/` | Daftar stok |
| `#/add` | Tambah barang baru |
| `#/item/<id>` | Detail dan mutasi barang |

Jika ID barang tidak ditemukan, aplikasi kembali ke daftar stok.

## Keterbatasan

- Data hanya tersimpan di satu browser dan satu perangkat. Membersihkan data situs atau memakai mode incognito menghapus data.
- Batas penyimpanan localStorage sekitar 5 MB per alamat situs.
- Setelah barang dibuat, hanya batas minimum yang dapat diubah. Nama, satuan, dan foto belum bisa diedit.
- Halaman detail hanya menampilkan 10 mutasi terakhir, meski seluruh riwayat tetap tersimpan.
- Belum ada fitur ekspor/impor data, login, atau penggunaan oleh banyak pengguna sekaligus.
