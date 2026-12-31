Untuk arahan Mapper ST01–ST26 baca exports/AGY-Mapper-Direction/PROMPT-AGY.txt dan PANDUAN.md di folder yang sama.

Untuk B9 dan B15 gunakan exports/AGY-Preproduction-v2.zip bersama exports/AGY-Preproduction-v2/PROMPT-UPDATE-AGY.txt. Panduan di bawah tetap berlaku untuk v1.

# Prompt sekali pakai untuk AGY — buat workflow konten stickman

Kerjakan langsung di workspace AGY yang berisi workflow konten Instagram saya. Buat salinan terpisah dari seluruh alur yang biasa saya panggil sekali untuk menghasilkan ZIP. Beri nama pemanggil baru "konten-ig-stickman" sesuai konvensi skill di workspace ini. Tujuan akhirnya adalah satu perintah per episode. Pada tahap ini buat skill, dokumentasi, dan uji lokal saja.

## 1. Temukan dan duplikasi alur lama

- Temukan skill pemanggil, skill ide konten, riset, narasi, mapper Remotion, generator B-roll, validasi, dan pengemasan ZIP yang benar-benar digunakan. Telusuri dependensi, contoh ZIP, template, dan aturan penamaan. Tampilkan ringkasan singkat lalu lanjutkan implementasi. Bila sumber tidak ditemukan atau ada beberapa alur yang tak bisa dibedakan, minta lokasi atau nama pemanggil lama.
- Salin bagian yang perlu berubah ke direktori dan namespace baru. Pertahankan semua skill, katalog, hasil produksi, pemicu, dan konfigurasi lama. Gunakan kembali utilitas bersama hanya jika aman dibaca tanpa perubahan. Perbarui referensi internal salinan agar tidak memanggil generator foto, avatar, atau layanan berbayar secara tidak sengaja. Bila dijalankan ulang, perbarui hanya salinan yang dikelola skill ini dan pertahankan suntingan pengguna.
- Pertahankan gaya bahasa, sumber tepercaya, pemeriksaan fakta dan tanggal, ide, hook, caption, CTA, dan aturan editorial lama. Jika topik kosong, gunakan mekanisme pemilihan ide lama. Jika diberikan, fokus pada topik itu. Jangan menambahkan logo atau watermark otomatis.

## 2. Kontrak produksi

- Default satu Reel vertikal 1080x1920, 30 fps, 60 detik, Bahasa Indonesia, sekitar 110–125 kata. Ikuti durasi yang diminta pengguna. Jangan paksakan jumlah adegan. Rancang adegan berdasarkan perubahan cerita, aksi, dan tempo ucapan.
- AGY menghasilkan paket praproduksi. Codex menangani VO HeyGen, animasi, subtitle, BGM, dan render Remotion lokal secara terpisah. Jangan panggil HeyGen, pesan TTS, generate video, membeli kredit, atau menerbitkan konten. Tidak perlu klip talking head atau avatarId.
- Gunakan karakter stickman orisinal. Nama karakter adalah alias internal. Jangan meniru wajah, identitas visual orang nyata, atau karakter terkenal. Tetapkan desain konsisten lintas episode dalam satu katalog karakter berversi. Gunakan ciri sederhana yang terbaca di layar ponsel. Usulan awal yang bisa disesuaikan sekali:
  - devlin | laki-laki | rambut pendek, dasi navy | voiceName sampel | voiceId 2176094a92fc4008a0aa6e981dae3d2f
  - sari-dewi | perempuan | rambut sebahu, blazer navy | voiceName sari-dewi | voiceId 8747b89fc93c4eada119e0fa6edb57cd
  - anya-geraldine | perempuan | kacamata bulat, rambut dikuncir | voiceName Putri - Soft & Friendly | voiceId 04f272957cc04779b67afd7a648e5783
- Default narator sari-dewi, satu suara untuk seluruh episode. Karakter lain boleh beraksi tanpa bicara. Pisahkan narrator, visibleCharacters, dan speaker. Jangan ganti suara karena karakter lain tampil. Dialog beberapa suara hanya jika diminta, dengan speaker per cue di JSON, tanpa nama pembicara di teks SRT. Tandai kebutuhan dukungan audio multisuara jika belum tersedia.
- Gaya dasar minimal line art, situasi sehari-hari, humor ringan, garis navy di latar krem, aksen hijau untuk tabungan dan emas untuk sorotan. Sisakan ruang subtitle dan UI Reels. Jaga posisi, properti, skala, arah pandang, dan kontinuitas antaradegan.

## 3. Ubah mapper dan generator aset

- Pertahankan mapper finansial yang relevan seperti line chart, comparison, bucket, checklist, dan CTA. Gunakan ID dan format persis dari katalog yang tersedia. Pisahkan referensi desain dari komponen yang sudah ada di renderer. Jangan memaksakan grafik di setiap adegan.
- Tambahkan arahan karakter, aksi awal dan akhir, ekspresi, objek, lingkungan, kamera, gerakan, dan pemicu sesuai kata narasi. Contoh: saat kata "sepi", notifikasi berhenti, Devlin membalik dompet, satu koin jatuh, kamera mengikuti koin. Setiap aksi harus punya fungsi cerita.
- Jika katalog animasi Codex tersedia, gunakan versi dan ID yang benar. Jika belum, gunakan deskripsi aksi, componentId null dan status needs_implementation atau unverified. Jangan mengarang kode ST01, ENV01, atau mengklaim komponen siap. Buat daftar kebutuhan deduplikasi. Jika katalog tersedia kelak, cukup ganti berkas katalog tanpa menulis ulang alur.
- Referensi kreatif opsional: https://github.com/doorlessai/stickman-video-director (B1 dan B10) serta https://github.com/doorlessai/explainer-video untuk grafik. Jangan mengasumsikan terpasang atau menginstal otomatis.
- Ganti generator B-roll foto pada salinan dengan perencana aset berlapis. Prioritaskan aset yang sudah tersedia dan grafis sederhana dari kode. Pakai ulang karakter, pose dan properti yang sama. Hindari gambar adegan utuh yang menyatukan karakter, teks, grafik dan latar. Jika butuh aset baru, siapkan prompt dan spesifikasi layer terpisah. Default hanya rencana aset. Jika pengguna memilih mode generate-aset, gunakan generator AGY yang sudah diizinkan hanya untuk aset yang kurang, tanpa biaya tambahan yang belum diizinkan. Periksa transparansi, ukuran, nama dan keberadaan file. Bedakan planned, available, missing. Jangan cantumkan file rencana sebagai file nyata.

## 4. Keluaran per episode

- Gunakan penamaan lama dengan penanda stickman, misalnya konten-ig-stickman-<slug>-assets.zip. Gunakan folder keluaran terpisah. Jangan timpa episode lama.
- ZIP berisi satu brief Markdown dan satu SRT utama dengan nama dasar sama, mengikuti pola lama. Sertakan storyboard.json, asset-manifest.json dan prompts-stickman.txt bila diperlukan. Sertakan aset nyata bila tersedia. Jangan masukkan kode executable, kredensial, audio/video dummy atau URL bertoken.
- Markdown memuat narasi, caption, sumber, dan tabel Mapping Visual sesuai konvensi lama. Bila didukung, gunakan Media = Grafis untuk adegan berbasis kode. Jangan menandai karakter stickman sebagai Avatar atau merekayasa nama berkas B-roll. Simpan detail tambahan di JSON agar format tabel lama tetap terbaca.
- SRT menjadi acuan ucapan dan waktu. Narasi Markdown sama kata demi kata setelah normalisasi jeda dan spasi. JSON menyimpan schemaVersion, mode, format, duration, fps, narrator, voiceId, cast, catalogVersion, scenes dan unresolved. Setiap scene memuat id, start, end, cueIds, visibleCharacters, setting, actions, props, camera, overlay, financialComponent, assetRefs dan status. Tiap aksi memiliki cueId dan pemicu kata atau offset waktu. Jika satu cue melintasi batas visual, jangan gandakan ucapan.
- Manifest membedakan aset pustaka, grafis dari kode, aset terlampir, dan kebutuhan baru. Sediakan jalur relatif dan ID katalog bila ada. Jangan asumsikan importer Codex lama menerima JSON atau subfolder. Dokumentasikan apa yang perlu diadaptasi. Jika dibutuhkan buat ZIP media kompatibel lama secara terpisah di luar ZIP utama, tanpa mengubah proyek Codex.

## 5. Uji dan laporkan

- Uji dengan satu contoh lokal bertopik freelancer tanpa gaji tetap, narator sari-dewi, Devlin sebagai karakter pendamping diam. Gunakan ulang naskah sumber jika tersedia. Tanpa layanan berbayar atau render. Uji juga resolusi masing-masing alias suara dan validasi referensi aset hilang.
- Periksa durasi, urutan dan batas waktu, konsistensi narasi, speaker, ID, file ZIP, angka simulasi, dan keterbacaan. Pastikan alur lama tetap utuh. Pisahkan status lolos validasi editorial, aset lengkap dan siap render. Jangan nyatakan integrasi Codex berhasil jika belum diuji di renderer.
- Akhiri dengan lokasi skill baru, nama pemanggil yang benar sesuai AGY, satu contoh perintah singkat, lokasi ZIP uji, daftar komponen yang belum tersedia dan perubahan yang dibutuhkan di sisi Codex. Setelah ini saya ingin bisa memanggil satu skill untuk satu episode tanpa mengulang prompt instalasi ini.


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
