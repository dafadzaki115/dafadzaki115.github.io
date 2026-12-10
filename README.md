# Personal Projects Portfolio

Panduan ini menjelaskan arsitektur website, persiapan laptop baru, instalasi Node.js dan NPM, pemeriksaan instalasi, pemasangan dependency, cara menjalankan website, serta cara membuat production build.

Website dibuat menggunakan React dan Vite. Animasi halaman menggunakan GSAP dan ScrollTrigger.

---

## 1. Arsitektur Project

### 1.1 Gambaran teknologi

```text
Pengunjung membuka website
          |
          v
       Browser
          |
          v
      index.html
          |
          v
     src/main.jsx
          |
          v
      src/App.jsx
          |
          +----------------------+
          |                      |
          v                      v
      src/App.css           src/index.css
          |                      |
          +----------+-----------+
                     |
                     v
              Tampilan Website
                     |
          +----------+-----------+
          |                      |
          v                      v
      React UI             GSAP + ScrollTrigger
          |                      |
          +----------+-----------+
                     |
                     v
          Animasi dan interaksi

Aset gambar dibaca dari folder public/images/.
Vite menjalankan server lokal dan membuat hasil build.
```

### 1.2 Fungsi teknologi

| Teknologi | Fungsi |
|---|---|
| HTML | Menyediakan elemen dasar halaman melalui `index.html`. |
| React | Membangun antarmuka website. |
| React DOM | Menampilkan aplikasi React ke browser. |
| Vite | Menjalankan development server dan membuat production build. |
| JavaScript | Mengatur konten, interaksi, dan perilaku website. |
| GSAP | Membuat animasi halaman dan elemen visual. |
| ScrollTrigger | Menghubungkan animasi GSAP dengan posisi scroll. |
| CSS | Mengatur warna, tata letak, tipografi, responsivitas, dan efek visual. |

Website ini merupakan portofolio frontend. Konten dan interaksi website berjalan di browser. Folder `public/images/` menyimpan foto profil dan dokumentasi kegiatan.

### 1.3 Struktur folder

Struktur project lengkap di laptop seharusnya kurang lebih seperti ini:

```text
portfolio/
├── public/
│   └── images/
│       ├── portrait-hero.jpg
│       ├── portrait-about.jpg
│       ├── portrait-alt.jpg
│       ├── fakansi.jpg
│       ├── forkom.jpg
│       ├── formasi.jpg
│       ├── ted.jpg
│       ├── tges.jpg
│       └── ugm-fc.jpg
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

Keterangan file penting:

- `src/App.jsx`: konten dan struktur utama halaman portofolio.
- `src/App.css`: desain, layout, warna, dan animasi CSS.
- `src/index.css`: pengaturan CSS global.
- `src/main.jsx`: titik awal aplikasi React.
- `public/images/`: foto profil dan gambar pendukung.
- `package.json`: daftar dependency dan perintah project.
- `package-lock.json`: mengunci versi dependency yang dipasang.
- `vite.config.js`: konfigurasi Vite.
- `node_modules/`: folder dependency yang dibuat oleh NPM. Folder ini tidak perlu disalin atau diunggah ke GitHub.
- `dist/`: folder hasil build. Folder ini dibuat ketika menjalankan `npm run build`.

**Penting:** file ZIP pembaruan desain V16 sebelumnya hanya berisi folder `src` dan `public`. File tersebut merupakan paket pembaruan, bukan project Vite lengkap. Simpan file root seperti `package.json`, `package-lock.json`, `index.html`, dan `vite.config.js` dari project utama.

---

## 2. Persiapan Laptop Baru

Sebelum memasang project, siapkan aplikasi berikut:

1. Node.js versi LTS. NPM sudah termasuk dalam installer Node.js.
2. Git, jika ingin mengambil project dari GitHub menggunakan perintah `git clone`.
3. Visual Studio Code atau editor kode lain.
4. Browser seperti Google Chrome, Microsoft Edge, atau Firefox.

Node.js dan NPM wajib untuk menjalankan project. Git dan Visual Studio Code membantu proses pengembangan, tetapi keduanya bukan syarat untuk membuka website yang sudah di-hosting.

---

## 3. Periksa Arsitektur Windows

Sebelum mengunduh Node.js, pastikan jenis arsitektur Windows di laptop.

1. Klik tombol **Start**.
2. Buka **Settings**.
3. Pilih **System**.
4. Buka menu **About**.
5. Cari bagian **System type**.

Pilih installer Node.js yang sesuai:

- `x64-based PC`: pilih installer **Windows x64**.
- `ARM-based PC`: pilih installer **Windows ARM64**.

Sebagian besar laptop Windows berbasis Intel atau AMD menggunakan x64. Tetap periksa bagian **System type** sebelum mengunduh installer.

---

## 4. Instalasi Node.js dan NPM

### 4.1 Unduh Node.js

1. Buka halaman resmi: <https://nodejs.org/en/download>.
2. Pilih versi **LTS (Long Term Support)**.
3. Pilih installer Windows sesuai arsitektur laptop, biasanya Windows x64.
4. Unduh file installer dengan format `.msi`.

### 4.2 Jalankan installer

1. Buka file `.msi` yang sudah diunduh.
2. Klik **Next**.
3. Setujui lisensi, lalu klik **Next**.
4. Gunakan lokasi instalasi default.
5. Pastikan fitur **Add to PATH** tetap aktif jika pilihan tersebut muncul.
6. Lanjutkan proses instalasi sampai selesai.
7. Klik **Finish**.
8. Tutup PowerShell atau terminal yang sedang terbuka, lalu buka kembali agar PATH terbaca.

NPM sudah ikut terpasang bersama Node.js. Kamu tidak perlu mengunduh NPM secara terpisah.

---

## 5. Cara Memeriksa Instalasi Node.js dan NPM

Setelah installer selesai, periksa hasil instalasi melalui PowerShell atau terminal Visual Studio Code.

### 5.1 Periksa Node.js

Jalankan:

```powershell
node -v
```

Contoh hasil:

```text
v22.x.x
```

Nomor versi pada laptop bisa berbeda. Jika nomor versi muncul, perintah Node.js sudah dikenali.

### 5.2 Periksa NPM

Jalankan:

```powershell
npm -v
```

Contoh hasil:

```text
10.x.x
```

Jika nomor versi muncul, NPM sudah terpasang dan dapat digunakan.

### 5.3 Periksa lokasi instalasi

Jalankan:

```powershell
where.exe node
where.exe npm
```

Windows akan menampilkan lokasi file `node.exe` dan `npm` yang ditemukan.

### 5.4 Periksa arsitektur Node.js

Jalankan:

```powershell
node -p "process.arch"
```

Contoh hasil untuk laptop x64:

```text
x64
```

### 5.5 Tanda instalasi berhasil

Instalasi Node.js dan NPM berhasil jika:

- `node -v` menampilkan nomor versi.
- `npm -v` menampilkan nomor versi.
- Perintah `where.exe node` dan `where.exe npm` menampilkan lokasi instalasi.

Jika muncul pesan seperti `node is not recognized` atau `npm is not recognized`, tutup dan buka kembali terminal. Jika masih gagal, jalankan kembali installer Node.js dan pastikan fitur penambahan PATH aktif.

---

## 6. Instalasi Git (Opsional, untuk mengambil project dari GitHub)

1. Buka <https://git-scm.com/downloads/win>.
2. Unduh installer Git untuk Windows.
3. Jalankan installer dan gunakan pengaturan default.
4. Setelah selesai, buka PowerShell baru.
5. Periksa instalasi dengan perintah:

```powershell
git --version
```

Jika nomor versi Git muncul, instalasi berhasil.

---

## 7. Mengambil Project dari GitHub

Pastikan repository GitHub berisi keseluruhan project, termasuk `package.json`, `package-lock.json`, `index.html`, `vite.config.js`, folder `src`, dan folder `public`.

### 7.1 Menggunakan Git

Buka PowerShell di lokasi tempat kamu ingin menyimpan project. Jalankan:

```powershell
git clone https://github.com/USERNAME/REPOSITORY.git
```

Ganti `USERNAME/REPOSITORY` dengan alamat repository milikmu.

Masuk ke folder project:

```powershell
cd NAMA-FOLDER-PROJECT
```

### 7.2 Menggunakan file ZIP

Jika Git belum terpasang:

1. Buka repository GitHub.
2. Klik tombol **Code**.
3. Pilih **Download ZIP**.
4. Ekstrak file ZIP ke folder yang diinginkan.
5. Buka PowerShell atau Visual Studio Code pada folder utama hasil ekstraksi.

Pastikan terminal berada di folder yang memiliki file `package.json`, bukan di dalam folder `src` atau `public`.

---

## 8. Instalasi Dependency Project

Dependency adalah package yang dibutuhkan agar website dapat berjalan. Project ini menggunakan React, React DOM, Vite, dan GSAP.

### 8.1 Pastikan berada di folder project

Jalankan:

```powershell
 dir
```

Pastikan daftar file menampilkan `package.json`.

### 8.2 Pasang semua dependency

Jalankan:

```powershell
npm install
```

NPM akan membaca `package.json` dan memasang dependency yang tercantum di dalamnya. File `package-lock.json` membantu menjaga versi dependency agar konsisten.

### 8.3 Pastikan GSAP tersedia

Source code mengimpor GSAP dan ScrollTrigger dari package `gsap`. ScrollTrigger tidak perlu dipasang sebagai package terpisah.

Untuk memastikan GSAP tercantum sebagai dependency, jalankan:

```powershell
npm ls gsap
```

Jika GSAP belum terpasang atau muncul pesan bahwa package tidak ditemukan, jalankan:

```powershell
npm install gsap
```

Perintah tersebut juga memperbarui `package.json` dan `package-lock.json`.

### 8.4 Periksa dependency utama

Jalankan:

```powershell
npm ls react react-dom vite gsap
```

NPM akan menampilkan package dan versi yang terpasang. Jika tidak ada error dependency yang hilang, instalasi utama sudah siap.

---

## 9. Menjalankan Website Secara Lokal

Setelah dependency terpasang, jalankan:

```powershell
npm run dev
```

Vite akan menampilkan alamat lokal di terminal. Biasanya:

```text
http://localhost:5173/
```

Buka alamat tersebut di browser untuk melihat website.

Biarkan terminal tetap terbuka selama website digunakan. Untuk menghentikan server, tekan:

```text
Ctrl + C
```

---

## 10. Membuat dan Memeriksa Production Build

Untuk memeriksa apakah project dapat dibuat menjadi versi production, jalankan:

```powershell
npm run build
```

Jika berhasil, Vite akan membuat folder `dist`.

Untuk melihat hasil build secara lokal, jalankan:

```powershell
npm run preview
```

Buka alamat yang ditampilkan Vite di browser. Untuk menghentikan preview server, tekan `Ctrl + C`.

---

## 11. Memindahkan Project ke Laptop Lain

Cara yang disarankan adalah menyimpan seluruh source code ke GitHub, kemudian mengambilnya di laptop baru.

File dan folder yang perlu disimpan di repository:

- `index.html`
- `package.json`
- `package-lock.json`
- `vite.config.js`
- folder `src/`
- folder `public/`
- `README.md`
- `.gitignore`

Folder yang tidak perlu diunggah:

- `node_modules/`, karena dapat dibuat kembali menggunakan `npm install`.
- `dist/`, karena dapat dibuat kembali menggunakan `npm run build`.

Jika dependency berubah, misalnya setelah menjalankan `npm install gsap`, simpan perubahan `package.json` dan `package-lock.json` ke GitHub:

```powershell
git add package.json package-lock.json
git commit -m "Update project dependencies"
git push
```

---

## 12. Troubleshooting

### `node` atau `npm` tidak dikenali

- Tutup dan buka kembali PowerShell atau Visual Studio Code.
- Jalankan `node -v` dan `npm -v` lagi.
- Jika masih gagal, periksa ulang instalasi Node.js dan konfigurasi PATH.

### `npm run dev` menampilkan `Missing script: dev`

Pastikan terminal berada di folder utama project dan `package.json` memiliki script `dev`. Jangan menjalankan perintah dari folder `src` atau `public`.

### `Failed to resolve import 'gsap'`

Jalankan:

```powershell
npm install gsap
```

Setelah selesai, jalankan kembali `npm run dev`.

### `npm install` gagal

- Pastikan koneksi internet aktif.
- Pastikan terminal berada di folder project yang memiliki `package.json`.
- Periksa pesan error yang ditampilkan NPM.

### Port 5173 sedang digunakan

Vite biasanya memilih port lain secara otomatis. Gunakan alamat yang ditampilkan di terminal, bukan harus selalu port 5173.

---

## Quick Start

Jika Node.js dan Git sudah terpasang di laptop baru, jalankan urutan berikut:

```powershell
# Ambil project dari GitHub
git clone https://github.com/USERNAME/REPOSITORY.git

# Masuk ke folder project
cd NAMA-FOLDER-PROJECT

# Pasang dependency
npm install

# Pastikan GSAP tersedia
npm ls gsap

# Jalankan website
npm run dev
```

Jika `npm ls gsap` menyatakan GSAP belum ditemukan, jalankan `npm install gsap`, lalu ulangi `npm run dev`.

Website siap dibuka melalui alamat lokal yang ditampilkan Vite.
