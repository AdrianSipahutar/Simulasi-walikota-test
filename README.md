# Game Simulasi Wali Kota (16-Bit Retro Edition)

Game web statis simulasi kepemimpinan kota dan etika profesi publik berbasis **HTML5, CSS3, dan Vanilla JavaScript (ES6 Modules)** tanpa framework eksternal. Siap dijalankan langsung secara statis (termasuk GitHub Pages maupun mode `file://`).

## Alur Permainan
1. **Layar Judul Retro:** Balai kota pixel art animasi dengan tombol `MULAI MENJABAT`.
2. **HUD Status Atas:** Menampilkan Bulan/Tahun jabatan (12 bulan), Kas Kota, Kepuasan Warga, Kualitas Lingkungan, dan Reputasi Etika dengan ikon pixel 16x16.
3. **Papan Kota (Canvas 16-bit):** Peta distrik dinamis yang bereaksi langsung terhadap kebijakan (trotoar lebar, sentra PKL, teluk ojol, taman kota, pabrik tekstil, IPAL/panel surya, papan APBD, hingga demonstrasi warga & kabut asap).
4. **Meja Kerja Wali Kota:** Surat laporan/krisis bulanan (`stories.json`), dokumen SK kebijakan (`policies.json`), arsip keputusan, dan dialog Penasihat Kota dengan efek ketikan (*typewriter*) serta efek suara retro Web Audio API.
5. **Surat Kabar Refleksi Akhir:** Setelah 12 bulan (atau jika Bangkrut / Dimakzulkan / Krisis Ekologi), tampil surat kabar *Warta Balai Kota* berisi berita utama, analisis 4 dimensi etika (*Utilitarianisme*, *Keadilan Sosial*, *Transparansi*, *Keberlanjutan*), bedah konsekuensi moral, dan rujukan hukum.

## Struktur File
- `index.html` — Struktur semantik utama dengan Google Fonts pixel (`Press Start 2P`, `Silkscreen`, `VT323`).
- `css/style.css` — Styling retro pixel art dengan `--palette-*`, border siku, dan `image-rendering: pixelated`.
- `data/policies.json`, `data/stories.json`, `data/ethics.json` — Basis data kebijakan, skenario krisis, dan kerangka etika.
- `js/state.js` — Manajemen state global (kas, warga, lingkungan, skor etika, riwayat, bulan ke-N).
- `js/data.js` — Loader JSON asinkron dengan fallback otomatis untuk `file://`.
- `js/policies.js` & `js/simulation.js` — Kalkulasi dampak kebijakan, event bercabang, dan kondisi menang/kalah.
- `js/scene.js` & `js/board.js` — Renderer sprite pixel art prosedural dan papan kota HTML5 `<canvas>`.
- `js/reflection.js` — Analisis epilog moral & arketipe kepemimpinan.
- `js/ui.js` & `js/main.js` — Kontrol UI, efek *typewriter*, Web Audio SFX, dan inisialisasi game.
