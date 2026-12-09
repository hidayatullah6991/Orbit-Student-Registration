# ORBIT — Student Organization Registration System

## Nama Proyek
ORBIT (Organization for Better Ideas and Teamwork) adalah website profil dan sistem pendaftaran anggota organisasi mahasiswa.

## Tujuan
Menyediakan media informasi organisasi sekaligus formulir pendaftaran anggota yang mudah digunakan melalui komputer, tablet, maupun smartphone.

## Fitur
- Halaman beranda dengan profil singkat organisasi.
- Informasi kegiatan/program organisasi.
- Bagian visi dan misi/tujuan organisasi.
- Formulir pendaftaran: nama lengkap, NIM, email, program studi, dan alasan bergabung.
- Validasi kolom wajib, panjang input, format email, format NIM, serta persetujuan.
- Notifikasi berhasil atau kesalahan input.
- Penyimpanan data demo menggunakan `localStorage` browser.
- Navigasi mobile dan layout responsif.

## Teknologi
- HTML5: struktur halaman dan formulir semantik.
- CSS3: desain visual, layout responsif, animasi ringan, dan media queries.
- JavaScript (Vanilla): validasi, interaksi menu, penghitung karakter, notifikasi, dan penyimpanan lokal.
- GitHub dan GitHub Pages: version control dan hosting statis.

## Struktur Folder
```text
orbit-student-registration/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Cara Menjalankan Website
1. Unduh atau clone repository ini.
2. Buka folder proyek.
3. Jalankan dengan membuka `index.html` di browser.
4. Alternatif: gunakan ekstensi Live Server pada Visual Studio Code, lalu pilih **Open with Live Server**.

Tidak ada dependensi atau proses build yang diperlukan. Koneksi internet diperlukan untuk memuat Google Fonts; website tetap dapat digunakan dengan font fallback jika offline.

## Pengujian
Checklist pengujian manual:
- [ ] Halaman utama, profil, kegiatan, tujuan, dan formulir tampil.
- [ ] Menu navigasi menuju bagian yang benar.
- [ ] Menu hamburger berfungsi pada layar kecil.
- [ ] Form kosong ditolak dan menampilkan pesan kesalahan.
- [ ] Email tidak valid ditolak.
- [ ] NIM selain 5–20 angka ditolak.
- [ ] Nama kurang dari 3 karakter ditolak.
- [ ] Alasan kurang dari 10 karakter ditolak.
- [ ] Persetujuan yang belum dicentang ditolak.
- [ ] Form valid menampilkan notifikasi berhasil.
- [ ] Data pendaftaran tersimpan di `localStorage` dengan key `orbitRegistrations`.
- [ ] Layout diuji pada lebar desktop, tablet, dan smartphone.

## Deployment ke GitHub Pages
1. Login ke GitHub dan buat repository baru, misalnya `orbit-student-registration`.
2. Upload `index.html`, `style.css`, `script.js`, dan `README.md` ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. URL website akan ditampilkan di halaman GitHub Pages, biasanya:
   `https://github.com/hidayatullah6991/Orbit-Student-Registration.git/`
7. Ganti `USERNAME` dengan username GitHub Anda. URL baru aktif setelah repository benar-benar dipublikasikan.

## Catatan Implementasi dan Pengembangan
Versi ini adalah prototipe front-end. Data pendaftaran disimpan hanya pada browser/perangkat yang digunakan dan tidak otomatis dikirim ke pengurus atau database terpusat. `localStorage` bukan sistem penyimpanan aman untuk data sensitif.

Untuk penggunaan organisasi sesungguhnya, hubungkan formulir ke backend/API dan database (misalnya Node.js + PostgreSQL, atau layanan formulir terkelola). Tambahkan autentikasi admin, pembatasan akses, HTTPS, kebijakan privasi, perlindungan spam, dan mekanisme persetujuan pengolahan data. Jangan mengumpulkan data pribadi lebih banyak dari yang diperlukan.
