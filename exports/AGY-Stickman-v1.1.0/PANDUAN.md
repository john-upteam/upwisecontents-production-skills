# Mapper Stickman 1.1.0 untuk AGY

Gunakan dalam skill AGY **konten-ig-stickman**. Pertahankan alur presenter dan pemilihan topik, riset, caption, dan SRT yang sudah berjalan. Katalog JSON adalah sumber ID. Berkas contoh-episode.zip adalah contoh valid di importir lokal, berisi enam adegan ST21–ST26 untuk menguji library. Jumlah, urutan, durasi adegan, pemeran, dan topik bisa berubah. Jangan sertakan katalog, petunjuk atau gambar pratinjau dalam ZIP episode.

## Pilih karakter

| Alias internal | Tampilan orisinal | Nama suara | ID suara |
|---|---|---|---|
| devlin | Rambut pendek, dasi navy | sampel | `2176094a92fc4008a0aa6e981dae3d2f` |
| sari-dewi | Rambut sebahu, blazer navy | sari-dewi | `8747b89fc93c4eada119e0fa6edb57cd` |
| anya-geraldine | Rambut diikat dan kacamata bulat | Putri - Soft & Friendly | `04f272957cc04779b67afd7a648e5783` |

Semua tokoh berupa stickman orisinal. Satu narator per episode, default sari-dewi. Ganti narrator, voiceName, voiceId, cast dan semua speaker secara konsisten jika suara berubah. Isi cast dengan narator dan pemeran visual. Hanya narator memiliki speaks=true. Urutan visibleCharacters menentukan tokoh utama dan pendamping. Hanya ST17 memakai dua karakter. Tidak ada lip sync atau panggilan HeyGen di AGY.

## Tabel tindakan

| ID | Adegan | ID finansial | Fungsi pemicu | Batas karakter per label | Jumlah nilai |
|---|---|---|---|---|---|
| ST01 | Menoleh, kaget, dan garis kejutan | 19 | kata pemicu reaksi | — | 0 |
| ST02 | Menjelaskan sambil mengangkat tangan ke catatan | 20 | mulai menjelaskan | 20 | 0 |
| ST03 | Berpikir, tangan di dagu dan tanda tanya | 20 | kata pertanyaan | — | 0 |
| ST04 | Mengetik saat notifikasi pesanan masuk | 19 | notifikasi pertama | 13 | 0 |
| ST05 | Membalik dompet, koin jatuh dan menggelinding | 28 | dompet dibalik | — | 0 |
| ST06 | Berjalan dengan belanjaan lalu panik | 28 | panik | — | 0 |
| ST07 | Menunjuk grafik enam titik dari kiri ke kanan | 07 | grafik mulai muncul | 22 | 6 |
| ST08 | Memisahkan dua kotak lalu menunjuk alternatif | 25 | koin masuk | 13 / 13 | 0 |
| ST09 | Rekening penampung, katup dan gaji bulanan | 17 | putar katup | 11 / 13 | 0 |
| ST10 | Membagi koin ke tiga tujuan | 25 | mulai pembagian | 10 / 10 / 10 | 0 |
| ST11 | Meteran cadangan dalam bulan biaya hidup, rentang ilustratif | 17 | mulai meteran | — | 2 |
| ST12 | Menabung koin dari kotak kiri ke kanan, gembok dan tunas | 22 | tangkap koin | 13 / 13 | 0 |
| ST13 | Menunjuk dua pilihan dan ajakan komentar | 30 | ajakan penutup | 13 / 13 / 18 | 0 |
| ST14 | Menunjuk angka utama dan satuan | 01 | angka muncul | 12 / 14 | 0 |
| ST15 | Mencentang tiga langkah berurutan | 22 | centang pertama | 14 / 14 / 14 | 0 |
| ST16 | Membandingkan tiga nilai nonnegatif dari dasar nol | 08 | awal grafik | 6 / 6 / 6 | 3 |
| ST17 | Dua tokoh menimbang dua pilihan, tetap satu narator | 26 | pilihan pertama | 13 / 13 | 0 |
| ST18 | Melompat merayakan hasil dengan konfeti | 30 | lompat | 20 | 0 |
| ST19 | Berjalan melewati penanda tujuan | 24 | tujuan muncul | 20 | 0 |
| ST20 | Panik dan tanda peringatan | 28 | peringatan muncul | 20 | 0 |
| ST21 | PileUp — Paket dan tas menumpuk, tokoh panik memegang kepala | 19 | tumpukan mulai jatuh | 18 | 0 |
| ST22 | ScrollShop — Tokoh bosan menggulir tiga produk, mengetuk tombol dan menerima paket | 28 | mulai scroll atau check out | 16 | 0 |
| ST23 | StressCart — Troli terisi saat stres, hati lega sejenak lalu retak | 28 | stres atau belanja | 16 | 0 |
| ST24 | SocialFeed — Melihat barang di linimasa, merasa minder dan meraih tas | 20 | feed muncul atau FOMO | 18 | 0 |
| ST25 | FlashSale — Berlari membawa kartu menuju tenda promo dan jam hitung mundur | 28 | promo atau hitung mundur | 14 | 0 |
| ST26 | ImpulseJar — Menyambar tas belanja, koin berjatuhan dan tabungan menyusut | 28 | sikat atau instan | 12 / 12 | 0 |

- Setiap ID ST merender satu rangkaian gerakan. Gunakan satu aksi per adegan, pecah adegan panjang saat aksi berubah. Pasangkan financialComponent.id, name, format sesuai catalog.json. Nomor finansial menunjukkan acuan desain, bukan pemanggilan bebas atas komponen lain. Hanya entri mapped yang tersedia. Simpan ID dua digit sebagai string.
- Gunakan labels dan values sesuai panjang tabel. Kirim [] jika kosong. ST04 memakai satu label notifikasi. ST05 menampilkan notifikasi order kemudian dompet kosong. ST06 memperlihatkan kopi, belanja dan kalender. ST08 dan ST12 menampilkan dua label kotak. ST09 memakai label rekening sebelum kata “penampung” dan label pengeluaran tetap tanggal 1. ST10 membagi ke tiga pos tanpa angka persen otomatis. ST13 berisi pilihan A, B dan CTA. ST14 berisi angka dalam format teks dan keterangan. ST15 tiga langkah. ST17 dua pilihan.
- ST07 memakai enam angka kronologis untuk bentuk kurva tanpa nilai tercetak, label untuk periode atau satuan. ST16 tiga kategori dan tiga angka dalam satuan sama, panjang tiap nilai maksimal 6 karakter dan tidak negatif. ST11 dua bilangan bulat 1 sampai 99 berurutan untuk ilustrasi rentang bulan biaya hidup. Visual ST11 menggunakan “Dana rutin” dan “Surplus”. Angka ilustratif wajib diberi label. Cantumkan sumber primer dan periode jika ada klaim faktual.
- Pilih environmentId dari paper, office, home, city. Pilih camera.movement dari static, push, pull, pan-left, pan-right. Ekspresi, properti, warna dan pergerakan tangan mengikuti pola ST. Teks arahan tambahan hanya untuk editor. Jangan mengarang ID baru. Bila aksi tidak tersedia, pecah cerita atau pilih padanan yang akurat. Bila tidak ada padanan, cantumkan di unresolved dan laporkan ke pengguna sebelum mengirim paket siap render.

## Contoh belanja impulsif

Paket 1.0.0 tetap valid untuk ST01–ST20. Gunakan catalogVersion.animations 1.1.0 untuk episode baru, termasuk jika mencampur adegan lama dan baru. Pertahankan schemaVersion 1.0.0.

ST21–ST26 memakai satu pemeran visual, satu aksi dan values kosong []. ST21 memakai 19 Asset19HookCard (HTML), ST24 memakai 20 Asset20QuoteCallout (HTML). ST22, ST23, ST25 dan ST26 memakai 28 Asset28WarningStrip (SVG). Salin penulisan atribut dari catalog.json.

| ID | Contoh triggerWord dalam SRT | labels |
|---|---|---|
| ST21 | tumpukan | ["Barang tak perlu"] |
| ST22 | scroll | ["Check Out"] |
| ST23 | stres | ["Pelarian stres"] |
| ST24 | feed | ["Tekanan sosial"] |
| ST25 | promo | ["PROMO KILAT"] |
| ST26 | sikat | ["Pos bulanan","Puas sesaat"] |

Setiap contoh berdurasi empat detik dengan pemicu 0,55 detik setelah awal adegan. Pilih kata sesuai narasi episode. Kolom fungsi pemicu menjelaskan kapan gerak dimulai. Durasi gerak menyesuaikan waktu yang tersisa. Sisakan sekitar tiga detik setelah pemicu agar perubahan mudah diikuti.

Pada ST26, label pertama menamai toples dan label kedua menamai belanja. Hitung spasi dalam batas 12 karakter masing-masing. Gunakan “Puas sesaat” (11 karakter) karena “Senang sesaat” berjumlah 13 karakter.

## Kontrak ZIP yang diuji

1. Nama dasar konten-ig-stickman-<slug> dengan slug huruf kecil ASCII, angka dan tanda hubung. Isi root ZIP datar berisi satu .md dan .srt dengan nama dasar sama, storyboard.json, asset-manifest.json, opsional prompts-stickman.txt. Maksimum 4 MiB per berkas. Tidak perlu subfolder, gambar, audio, kode atau video. Simpan mode plan-only, schemaVersion 1.0.0 dan catalogVersion.animations 1.1.0. Lihat struktur lengkap pada ZIP contoh.
2. Brief Markdown diawali judul # dan baris Target Durasi VO dalam detik. Pakai bagian ## Narasi tanpa label adegan, lalu ## Pemetaan Visual Brief, ## Caption Instagram dan ## Sumber. Importir membentuk tabel kerja dari JSON. Jangan tambahkan tabel kedua bernama Mapping Visual. Narasi sama dengan SRT setelah baris digabung. Pisahkan kata dengan satu spasi.
3. Gunakan 1080 × 1920, 30 fps. Durasi maksimal 600 detik. Adegan scene-01 dst. menutup 0 hingga duration tanpa celah, minimal 1,5 detik, dianjurkan 3–6 detik. Cues mulai 1, waktu detik maksimal tiga desimal, berurutan dan cocok dengan SRT. Isi cueIds dengan semua segmen yang bersinggungan, tanpa menggandakan ucapan.
4. overlay berisi tag maksimal 18 karakter, title dan subtitle masing-masing maksimal 22, onScreenText maksimal 100. Semua teks satu baris tanpa karakter pipa vertikal. Gunakan kata pendek agar muat. Untuk setiap actions[0], pilih cueId dan triggerWord berupa kata atau frasa yang muncul tepat sekali dalam segmen. timeOffsetSec adalah detik absolut sejak awal video di dalam cue dan adegan. Pilih pemicu cukup dini agar aksi selesai. Saat render, waktu rekaman menjadi acuan.
5. Gunakan aset code_graphic saja. Buat ID unik per aset. Isi assetRefs dan reusedInScenes dua arah, catalogId memakai ST yang dipilih. Aset digambar melalui kode lokal tanpa path gambar. Untuk paket siap dipetakan gunakan unresolved kosong. Jangan menyatakan MP4 sudah dibuat.

## Pemeriksaan cepat

Di proyek Codex jalankan `npm.cmd run stickman:input -- 2026-12-29-06-stickman-impulsif "jalur.zip" -CheckOnly`. Ini memeriksa pemetaan dan SRT tanpa menulis episode. Pemeriksaan menyeluruh tetap mencakup setup, pratinjau, audio dan MP4 sesuai permintaan.


## Pilihan gaya DoorlessAI

Tambahan opsional di tingkat teratas storyboard.json (sejajar dengan mode dan fps).

    "director": { "style": "B15" }

- Biarkan director tidak ada untuk mempertahankan Remotion klasik. Jangan menambahkan nilai kosong. Gunakan satu kode dari director-styles.json untuk seluruh episode jika diminta. Kode dalam perintah Codex -Style didahulukan.
- Jangan mengganti schemaVersion 1.0.0, catalogVersion.animations 1.1.0, struktur ZIP, cue, pasangan ST atau format. ID ST menyatakan aksi dan tujuan komunikasi. Codex menyesuaikan pementasan ke gaya yang dipilih.
- A1–A10 menyiapkan prompt, kontinuitas dan panduan untuk model. B1–B15 memerlukan penyusunan adegan sesuai panduan dan pemeriksaan hasil. Tulis startAction konkret, termasuk posisi awal, kontak benda, perubahan dan hasil. Pertahankan triggerWord dari SRT dan batas waktu. B12 berdurasi maksimal 120 detik dan lazimnya tanpa ucapan. Laporkan konflik dengan VO wajib. Jangan hapus SRT. Untuk A10 periksa kesesuaian dengan arahan tanpa dialog.
- Jangan masukkan kode, URL, perintah, berkas panduan, media referensi atau kredensial ke ZIP episode. Gunakan karakter orisinal. Gaya baru tidak memberi izin unggah atau pembelian kredit.

- A1 · Classic Black & White
- A2 · Modern Pop
- A3 · Prehistoric Cave
- A4 · Cozy Storytelling
- A5 · Historical Cartoon
- A6 · Amber Noir
- A7 · Rubber Hose Animation
- A8 · Studio Ghibli
- A9 · Voxel Sandbox
- A10 · Paper Stop Motion
- B1 · Minimal Line Art
- B2 · Colorful Hand-Drawn
- B3 · Retro TV
- B4 · Survival Thriller
- B5 · Avatar Explainer
- B6 · Meme Story Animation
- B7 · Pixel Theater
- B8 · Greek Mythology
- B9 · Whiteboard Animation
- B10 · Slice of Life
- B11 · Mind Games
- B12 · Parallax Animation
- B13 · Deadpan History
- B14 · Day-by-Day Survival
- B15 · Storybook Economics
