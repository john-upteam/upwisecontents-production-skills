Untuk integrasi native 25 gaya lihat [Director](../../DIRECTOR.md). Catatan berikut menjelaskan jalur Remotion klasik.

# Integrasi stickman untuk Remotion

Sumber [Stickman Video Director](https://github.com/doorlessai/stickman-video-director/tree/a51dfdf12ddbdf48eae3a9bed0aaaccbf0b2bb88/skills/directing-stickman-videos) versi a51dfdf12ddbdf48eae3a9bed0aaaccbf0b2bb88. Lisensi MIT di LICENSE. b-style-portrait.mjs, b-word-cues.mjs, manifest B1 vertikal dan referensi B1 berasal dari versi itu. ik.mjs mengambil fungsi twoBoneIK dari scripts/b-code-motion-kit.mjs agar Remotion dapat memakainya tanpa dependensi Canvas untuk Node.

## Batas dukungan

Pilot memakai arahan B1, koordinat aman dan ukuran teks dari modul portrait, wordAt untuk penanda aksi, serta twoBoneIK untuk lengan. Desain Devlin, komposisi, grafis dan seluruh adegan berupa SVG di Stickman.jsx. Render memakai Remotion dan FFmpeg lokal. Profil ini adaptasi B1. Tidak ada klaim lolos penilaian referensi resmi. Materi asli dan status planned AGY tetap disimpan. Tidak ada TTS atau biaya avatar baru.

## ZIP AGY

Jalankan dari akar proyek PowerShell. Untuk memeriksa struktur arsip datar satu suara versi 1.0.0 tanpa menulis, gunakan

    pwsh -NoProfile -File scripts/input-stickman.ps1 -Id 2026-12-29-03-stickman-freelancer -Zip contents/2026-12-29-03-stickman-freelancer/input/assets.zip -CheckOnly

Untuk menyiapkan episode berbeda, gunakan ID baru, jalur ZIP asli dan hilangkan -CheckOnly. Perintah ini menyiapkan data lokal dan rencana audio. Tinjau catatan hasil setup. Kode episode, kecocokan aset dan penyelarasan rekaman memerlukan verifikasi terpisah. ZIP dengan file tambahan atau dialog beberapa suara belum didukung.

## Pilot

Pada ID 2026-12-29-03-stickman-freelancer, rekaman, mix-stereo.wav, waktu kata, dan SRT yang telah diselaraskan berasal dari 2026-12-29-02-freelancer dengan SRT sumber identik. audio-plan.json untuk pilot tidak memiliki klip avatar. Jalur renderer membaca scripts/stickman.mjs dan menghasilkan work/director-sync.json. Jangan timpa MP4 final.

    npm.cmd run test
    node --test tests/stickman-pilot.test.mjs
    node scripts/preview.mjs 2026-12-29-03-stickman-freelancer --sheet
