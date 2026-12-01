# Wali Kota Sehari: Jalur Rezeki

Game web simulasi kebijakan berbasis browser yang mengangkat dilema etika ruang publik dan transportasi perkotaan: benturan hak keselamatan pejalan kaki, tuntutan penghidupan pekerja informal (PKL, pengemudi ojek daring, dan angkot), serta peran regulasi dan tata ruang kota.

## Fitur Utama
1. **Fase 1 — Alokasi Kebijakan:** Pemain mengelola anggaran terbatas sebesar 6 poin untuk memilih paket kebijakan yang memengaruhi 4 indikator (*Keselamatan Pejalan Kaki*, *Penghasilan PKL*, *Penghasilan Ojol/Angkot*, dan *Kelancaran Lalu Lintas*).
2. **Fase 2 — Tata Denah Ruas Jalan:** Penempatan interaktif (klik maupun seret) jalur aman pejalan kaki, lapak PKL, dan titik tunggu ojol/angkot pada tiga zona jalan (*Trotoar*, *Bahu Jalan*, dan *Badan Jalan Utama*).
3. **Fase 3 — Simulasi Harian:** Visualisasi dinamika lapangan pada waktu Pagi, Siang, dan Sore disertai kartu cerita pemangku kepentingan (*rekonstruksi*).
4. **Fase 4 — Refleksi Etika & Dasar Hukum:** Analisis keputusan berdasarkan 5 lensa etika (Deontologi, Utilitarianisme, Keadilan Distributif, Etika Kepedulian, serta Tanggung Jawab Publik & Korporasi) beserta rujukan regulasi resmi.

## Cara Menjalankan
1. Buka folder proyek `wali-kota-sehari` di **Visual Studio Code**.
2. Klik kanan pada `index.html` lalu pilih **Open with Live Server** (dibutuhkan server lokal agar `fetch()` dapat membaca berkas `.json`).
3. Uji tampilan desktop maupun seluler melalui DevTools browser (`F12`).

## Struktur Proyek
- `index.html` — Kerangka antarmuka seluruh fase permainan.
- `css/style.css` — Tata letak responsif dan tema gelap antarmuka.
- `data/policies.json` — Daftar kebijakan, biaya poin, dan matriks dampak.
- `data/stories.json` — Rekonstruksi cerita pemangku kepentingan.
- `data/ethics.json` — Kerangka etika, dasar hukum, dan rekomendasi solusi.
- `js/` — Modul logika status (`state.js`), pemuat data (`data.js`), kebijakan (`policies.js`), denah (`board.js`), simulasi (`simulation.js`), refleksi (`reflection.js`), tampilan (`ui.js`), dan pengendali alur (`main.js`).

## Rujukan Regulasi
- **UU No. 22 Tahun 2009** tentang Lalu Lintas dan Angkutan Jalan (Pasal 45, Pasal 106 ayat (2), Pasal 131 ayat (1), dan Pasal 275 ayat (1)).
- **Permenhub No. 12 Tahun 2019** tentang Pelindungan Keselamatan Pengguna Sepeda Motor yang Digunakan untuk Kepentingan Masyarakat.
- **Perda Kota Medan No. 5 Tahun 2014** tentang Penataan dan Pembinaan Pedagang Kaki Lima & **Perda Kota Medan No. 10 Tahun 2021** tentang Ketentraman dan Ketertiban Umum.