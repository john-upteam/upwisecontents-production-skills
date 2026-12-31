# Upwise Contents Production Skills

## Arahan visual otomatis untuk ST01–ST26

Unggah [paket AGY Mapper](exports/AGY-Mapper-Direction.zip) ke AGY dan kirim [prompt pembaruan](exports/AGY-Mapper-Direction/PROMPT-AGY.txt). Gunakan [panduan](exports/AGY-Mapper-Direction/PANDUAN.md) dan [contoh ZIP](exports/AGY-Mapper-Direction/contoh-mapper.zip) untuk membuat data baru.

Di Codex, lampirkan ZIP episode dan tulis “Proses ZIP Mapper ini sesuai visualDirection dan narator yang tercantum.” Ikuti alur validasi, izin VO dan render yang biasa. Paket empat berkas dengan storyboard.visualDirection versi 1 memakai kamera, latar, transisi dan efek berbasis kata secara otomatis. Setiap komponen tetap mempunyai animasi dasarnya. Sembilan komponen memiliki variasi tambahan. Musik bgm-1.MP3 hanya dibaca dari input/assets lokal. Gunakan audio none bila tidak ingin musik. Paket klasik tanpa arahan dan alur Director B9/B15 tetap tersedia.


## AGY Preproduction v2

Untuk B9 Whiteboard Animation dan B15 Storybook Economics, unggah [ZIP pembaruan](exports/AGY-Preproduction-v2.zip) ke AGY dan kirim [prompt pemasangan](exports/AGY-Preproduction-v2/PROMPT-UPDATE-AGY.txt). AGY menyusun 12 berkas sesuai [kontrak](exports/AGY-Preproduction-v2/KONTRAK.md). Kirim ZIP episode yang dihasilkan ke Codex dengan pesan “Proses ZIP AGY v2 ini dan buat pratinjau sesuai gaya dan narator di paket.” Codex memeriksa pembaruan dan memakai renderer bersama. Tidak perlu membuka terminal.

Contoh uji [B9](exports/AGY-Preproduction-v2/contoh-B9.zip) dan [B15](exports/AGY-Preproduction-v2/contoh-B15.zip) memakai naskah yang sama. Pratinjau dapat dibuat sebelum rekaman. VO aktual dan sinkronisasi diperlukan untuk final. Musik lokal tidak disertakan. Paket v1 dan gaya lain tetap mengikuti alur sebelumnya.


## Prompt pertama di Codex

Buka folder kerja di Codex Desktop. Salin pesan berikut ke chat. Codex akan menangani terminal. Jika ZIP sudah siap, lampirkan dan tambahkan pesan kedua dalam chat yang sama.

```text
Siapkan perangkat ini untuk produksi video dari repo
https://github.com/john-upteam/upwisecontents-production-skills.git

Clone repo jika belum ada, lalu baca AGENTS.md dan README.md di dalamnya.
Jalankan setup otomatis, tes, dan render uji sampai lulus.
Gunakan skill $setup-konten-video untuk setiap ZIP presenter.
Jika skill belum muncul, baca langsung .agents/skills/setup-konten-video/SKILL.md di repo.
Jika belum ada lampiran, beri tahu saya saat siap menerima ZIP, avatar ID, dan voice ID.
Jangan gunakan kredit HeyGen selama setup.
```

## Prompt untuk video pertama dan berikutnya

Lampirkan ZIP di workspace yang sama dan ganti kedua nilai dalam tanda kurung siku.

```text
Gunakan $setup-konten-video untuk menyiapkan ZIP terlampir.
Avatar ID: [isi ID avatar]
Voice ID: [isi ID suara]

Pertahankan SRT asli dan gunakan B-roll dari ZIP. Laporkan konflik sebelum produksi.
Setelah validasi, minta izin untuk unggahan dan kredit HeyGen jika diperlukan.
Lanjutkan hingga MP4 final 9:16, 1080×1920, 30 fps dan periksa hasilnya.
```

Jika membuka sesi baru, pilih folder repo agar Codex menemukan skill proyek. Perangkat baru mungkin meminta izin instalasi atau login HeyGen.

## Pembaruan otomatis sebelum setiap ZIP

Setelah fitur ini terpasang, cukup kirim ZIP dan ID seperti biasa. Codex memeriksa cabang main di GitHub sebelum membaca arsip. Importir presenter dan stickman juga memeriksa versi saat dijalankan langsung. Proses ini hanya mengambil perubahan dari GitHub. ZIP dan hasil produksi tetap lokal.

- Jika versi sama, impor dilanjutkan.
- Jika ada versi baru yang bisa diterapkan tanpa menimpa pekerjaan lokal, repo diperbarui dengan fast-forward. Codex menggunakan skill terbaru setelah validasi.
- Jika GitHub tidak dapat dihubungi, validasi gagal, berkas Git sedang diedit atau riwayat bercabang, impor ditunda. Codex menjelaskan penyebabnya sebelum memakai kredit.
- Gunakan clone Git resmi di cabang main. Salinan sumber ZIP tanpa riwayat Git memerlukan clone baru di folder terpisah.

**Perangkat yang sudah memakai versi lama** perlu mengambil fitur ini satu kali. Kirim pesan berikut di chat Codex pada perangkat tersebut. Untuk clone baru, langkah ini tidak diperlukan.

```text
Aktifkan pembaruan otomatis sebelum setiap ZIP dari
https://github.com/john-upteam/upwisecontents-production-skills.git
Periksa origin dan main, pertahankan pekerjaan lokal, lalu perbarui dengan git pull --ff-only origin main jika aman.
Jika belum ada clone Git, clone ke folder baru. Baca ulang AGENTS.md dan kedua SKILL.md.
Jalankan setup perangkat dan node scripts/update.mjs untuk memastikan pengecekan aktif.
```

## Cara memperbarui skill di perangkat lain

Sesudah mengubah skill di perangkat utama, gunakan prompt pertama untuk menerbitkannya. Perangkat lain mengambil perubahan saat menerima ZIP. Prompt kedua hanya diperlukan bila ingin memperbarui lebih awal.

### 1. Perangkat utama — terbitkan perubahan

Buka folder tempat Anda mengedit skill. Pada perangkat asal, folder kerja `konten` dan salinan Git di `konten/upwisebank-konten` terpisah.

```text
Terbitkan pembaruan skill yang baru saya buat ke cabang main di
https://github.com/john-upteam/upwisecontents-production-skills.git

Periksa folder sumber dan pastikan origin repo tujuan benar. Ambil info terbaru dari GitHub.
Jika skill diedit di luar repo, bandingkan .agents/skills di kedua folder.
Gabungkan hanya perubahan yang relevan beserta skrip dan dependensi yang dibutuhkan.
Pertahankan penyesuaian untuk perangkat lain. Jangan menyalin seluruh proyek.
Jika ada konflik atau perubahan yang asalnya tidak jelas, berhenti dan laporkan.
Jalankan tes proyek dan uji render jika renderer berubah. Periksa diff sebelum commit.
Repo ini publik. Jangan sertakan contents, media produksi, arsip, token atau data pribadi.
Jika tes lulus, commit hanya perubahan terkait dan push tanpa force.
Verifikasi commit di GitHub dan berikan hash singkatnya.
```

### 2. Perangkat lain — ambil versi terbaru

Buka folder repo yang biasa dipakai untuk produksi. Anda bisa menyertakan hash dari perangkat utama untuk memeriksa apakah pembaruan sudah masuk.

```text
Perbarui skill dan proyek video di perangkat ini dari cabang main
https://github.com/john-upteam/upwisecontents-production-skills.git

Pastikan folder, origin dan cabang main benar. Periksa status Git dan ambil info terbaru.
Jika ada perubahan lokal yang belum disimpan di Git, commit lokal yang belum terkirim,
atau riwayat bercabang, berhenti dan jelaskan tanpa menimpa pekerjaan saya.
Jika aman, jalankan git pull --ff-only origin main. Pertahankan contents dan bahan lokal.
Jangan gunakan reset --hard, clean atau force. Jika folder berasal dari ZIP tanpa .git,
clone ke folder baru, pertahankan folder lama dan beri tahu saya lokasi yang baru.
Baca ulang AGENTS.md, README.md dan SKILL.md terbaru dari .agents/skills.
Jalankan setup perangkat, tes proyek dan uji render lokal jika renderer berubah.
Jangan gunakan kredit HeyGen. Cocokkan commit lokal dengan GitHub, lalu laporkan
versi sebelum dan sesudah, perubahan skill serta hasil pemeriksaan.
```

Jika sesi lama masih memakai petunjuk sebelumnya, buka chat Codex baru di folder repo yang sudah diperbarui.

## Petunjuk untuk Codex

Jika repo belum tersedia, clone ke subfolder kosong. Bila Git belum terpasang, gunakan pengelola paket resmi perangkat lalu clone cabang main ke folder baru. Jangan menimpa folder proyek yang sudah ada. Baca [AGENTS.md](AGENTS.md) dan ikuti alur di sana.

Di Windows jalankan `.\setup.cmd` dari akar repo. Peluncur memeriksa PowerShell 7, Git, Node.js, FFmpeg, ffprobe dan Chrome serta memasang alat yang belum tersedia melalui WinGet. Selanjutnya Codex memasang paket npm terkunci, menjalankan tes dan memeriksa render. Pengulangan pada instalasi yang sama hanya memeriksa kesiapan. Untuk uji lengkap ulang gunakan `node scripts/device.mjs --full`.

Koneksi HeyGen melekat pada akun. Login atau otorisasi mungkin perlu dilakukan sekali di perangkat baru. Musik berizin boleh disimpan sekali di bahan/bgm-1.MP3 atau ditunjuk lewat variabel UPWISE_BGM. Keduanya tetap di luar Git. Jangan menaruh data sensitif di repo publik.

### Panduan cadangan untuk Codex
Jika belum terpasang, jalankan perintah berikut di PowerShell. Lewati paket yang sudah tersedia. Gunakan Node LTS 24 atau lebih baru, PowerShell 7, Chrome, FFmpeg dengan libx264 dan ffprobe.

```powershell
winget install -e --id Git.Git
winget install -e --id OpenJS.NodeJS.LTS
winget install -e --id Microsoft.PowerShell
winget install -e --id Gyan.FFmpeg
winget install -e --id Google.Chrome
```

Buka terminal baru. Jika setup otomatis belum berjalan, Codex dapat menggunakan perintah berikut

```powershell
git clone https://github.com/john-upteam/upwisecontents-production-skills.git
cd upwisecontents-production-skills
npm.cmd run setup:device
```


Setup menjalankan npm ci dari lockfile, tes, pemeriksaan alat, lalu render uji lokal. Perlu internet untuk registry npm. Render memakai Chrome lokal tanpa membuka profil pengguna. Jika Chrome berada di lokasi lain, isi `$env:REEL_CHROME` dengan path executable. Untuk diagnosis jalankan `npm.cmd run doctor`, `npm.cmd run test` dan `npm.cmd run smoke` secara terpisah.

Uji membuat ID unik di contents, memakai komponen 19 dari registry asli dan nada uji singkat, lalu memeriksa MP4 1080×1920, 30 fps, 60 frame, AAC dan dekode penuh. Pada macOS/Linux gunakan npm sebagai pengganti npm.cmd dan pasang sendiri pwsh, Chrome, Node serta FFmpeg. Platform uji adalah Windows. Ketersediaan font seperti Arial dan Comic Sans MS dapat memengaruhi hasil di OS lain.

## Episode presenter

Jalankan dari akar repo. Gunakan ID baru untuk setiap versi. Contoh ini memakai ZIP lengkap berisi tepat satu Markdown, satu SRT, B-roll PNG/JPG/MP4 dan broll-prompts.txt opsional. Periksa dahulu daftar arsip. Jangan menjalankan kode dari ZIP.

```powershell
$id = '2027-01-01-01-contoh'
npm.cmd run konten:input -- -Id $id -Zip ".\bahan\episode.zip"
npm.cmd run konten:audio -- $id --plan
```

Untuk sumber terpisah gunakan `npm.cmd run konten:input -- -Id $id -Brief .\bahan\brief.md -Srt .\bahan\vo.srt -Zip .\bahan\media.zip`. Lihat [contoh brief](contoh/brief.md). Tabel Visual otomatis dan Pemetaan Visual Brief tujuh kolom didukung. Untuk format khusus, periksa [kontrak](.agents/skills/setup-konten-video/references/pemetaan.md).

Di contents/ID periksa input/brief.md, input/vo.srt, work/report.json, work/asset-requests.json dan work/storyboard.json. SRT menjadi acuan ucapan dan waktu. Laporkan konflik sebelum produksi. Storyboard memakai koordinat dasar 720×1280. Komposisi akhir memakai 1080×1920. Setelah perubahan, jalankan `npm.cmd run konten:setup -- $id`.

### Grafis

Renderer standar memakai tampilan lokal. Untuk komponen TSX asli gunakan input/mapping.json seperti contoh berikut. Pertahankan konfigurasi avatar atau layer lain jika sudah ada.

```json
{
  "version": 1,
  "components": {},
  "finance50": true,
  "layers": [
    {"start": 0, "end": 2, "assetId": "19", "props": {"title": "Dana darurat", "badge": "BISNIS"}}
  ]
}
```

Jika menetapkan layers, sertakan seluruh adegan dan media, misalnya `{"start":2,"end":5,"file":"broll-scene-02.png"}`. Tanpa layers, sistem menurunkannya dari tabel. Cocokkan props dengan interface di vendor/remotion-finance-50/src/components. Sebagian komponen memiliki nilai contoh, jadi periksa teks dan angka sebelum final. Pilih satu mode per episode.

Enam template di templates memakai animasi explainer-video dan teks serta durasi spesifik episode. Sesuaikan kode dan mapping sebelum memakainya untuk topik baru. Pilih melalui properti template dengan nilai DanaDarurat, KprMbt, DepositoP2P, Pesangon, Pendidikan atau Kris. Jalankan perencanaan audio dahulu. Jangan menetapkan template untuk renderer umum atau stickman.

### Suara, avatar dan hasil

1. Hubungkan ulang HeyGen di Codex perangkat baru untuk pekerjaan yang diizinkan. Periksa akses look, voice, kompatibilitas dan saldo tiap akun. ID default ada di config/production.json. Pilih sendiri lewat objek avatar dengan lookId dan voiceId di mapping.json. Izin lama tidak berpindah. Perintah npm tidak mengirim data atau membeli kredit.
2. Simpan VO di input/assets/vo-master.wav dan waktu sumber di input/vo-timing.json. Gunakan original_words atau ranges seperti `{"ranges":[{"id":1,"start":0.1,"end":1.8}]}` dengan satu rentang per cue dalam detik. Jalankan `npm.cmd run konten:audio -- $id`. Pastikan work/master.wav dan potongan work/avatar-audio tersedia. Master tidak ditimpa.
3. Untuk adegan avatar gunakan potongan sesuai namanya setelah memperoleh izin. Periksa MP4 hasil HeyGen. Simpan sebagai input/assets/heygen-pembuka.mp4, heygen-tengah.mp4, heygen-tengah-2.mp4 atau heygen-penutup.mp4 sesuai work/audio-plan.json. Durasi harus cocok dengan slot. Klip siap pakai di work/clips/pembuka.mp4 dan seterusnya diprioritaskan.
4. Sediakan sendiri musik berizin di input/assets/bgm-1.MP3. Mix mengikuti preset -10 dB, ducking saat VO dan normalisasi -14 LUFS. Jika tanpa musik tambahkan `--tanpa-bgm` setelah ID pada perintah mix.

```powershell
npm.cmd run konten:mix -- $id
npm.cmd run preview -- $id --sheet
npm.cmd run konten:final -- $id
ffprobe -v error -show_streams "contents/$id/output/final_video.mp4"
```

Periksa sampel adegan sebelum final. Sesudahnya dengarkan VO, cek sinkronisasi bibir, keterbacaan teks dan batas awal/akhir. Renderer memilih work/mix-stereo.wav lalu work/master.wav jika mix belum dibuat. Sisakan ruang untuk frame JPEG di work. MP4 final tidak ditimpa.

## DoorlessAI untuk ZIP stickman

Baca [panduan Director](DIRECTOR.md). Setiap ZIP stickman memeriksa main repo produksi dan DoorlessAI sebelum impor. AGY lama tetap memakai Remotion. Sebutkan gaya di chat, misalnya "Gunakan B15", atau tambahkan `"director":{"style":"B15"}` di storyboard.json. Pemetaan A1–A10 dan B1–B15 beserta [kontrak praproduksi](exports/AGY-Stickman-v1.1.0/DIRECTOR.md) tersedia. Kode gaya memilih alur produksi sesuai mesin, termasuk langkah penyusunan adegan dan QA.

## Stickman

Ikuti [skill stickman](.agents/skills/stickman-video/SKILL.md) dan [panduan AGY](exports/AGY-Stickman-v1.1.0/PANDUAN.md). Untuk memeriksa contoh tanpa menulis episode jalankan

```powershell
npm.cmd run stickman:input -- -Id 2027-01-01-02-belanja -Zip exports/AGY-Stickman-v1.1.0/contoh-episode.zip -CheckOnly
```

## Portabilitas dan hak akses

- [Explainer Video](https://github.com/doorlessai/explainer-video) memakai motion.js di vendor/explainer-video dan scripts/stickman beserta lisensi MIT. Snapshot mengikuti modul produksi lokal.
- [Stickman Video Director](https://github.com/doorlessai/stickman-video-director/tree/a51dfdf12ddbdf48eae3a9bed0aaaccbf0b2bb88) memakai modul dan adaptasi di config/stickman, termasuk lisensi MIT. Lihat [asal modul](config/stickman/README.md). Untuk jalur Director, lihat DIRECTOR.md dan kebutuhan referensi lokal. Tidak ada submodule atau symlink eksternal.
- vendor/remotion-finance-50 berisi seluruh sumber dari remotion-finance-50-assets.zip dengan SHA-256 E5C41D0A290CB7569F15BEABAD3E20FCA2E2EEFE87B3012F9EC9CF4B5409CF29. Arsip tidak menyertakan lisensi distribusi. Ketersediaan kode di GitHub tidak memberikan lisensi tambahan. Periksa hak penggunaan sebelum menggunakan atau mendistribusikan ulang. Periksa juga lisensi Remotion untuk tim.
- Git mengabaikan contents, bahan lokal, node_modules, kredensial dan hasil render. Pindahkan bahan episode secara terpisah lewat penyimpanan yang berizin. Data uji pilot hanya berupa JSON. Jangan menaruh token di kode, mapping atau URL Git.
