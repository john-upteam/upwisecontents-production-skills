# Menyiapkan Reels Upwisebank

Kirim brief Markdown, subtitle SRT, dan ZIP berisi media asli. Salin tabel di [contoh brief](brief.md) lalu sesuaikan waktu, nama file, ID dan teks. Naskah cukup ditulis sekali di SRT. Jika belum memilih ID, gunakan brief lama untuk peninjauan manual.

## Waktu dan media

- Susun waktu berurutan dari 00:00 sampai akhir tanpa celah. Untuk video 60 detik, gunakan avatar 00:00–00:06 dan 00:54–01:00. Akhiri kalimat tepat sebelum berganti dari atau ke avatar.
- Target 11–13 kata per 6 detik dan 115–130 kata per menit. Prioritaskan satu ajakan di akhir. Tinjau lagi angka dan singkatan yang panjang saat diucapkan.
- Isi media dengan Avatar, Grafis, atau nama persis di ZIP. Gunakan huruf, angka, tanda hubung dan garis bawah untuk nama file. JPG, JPEG, PNG dan MP4 didukung. Durasi klip harus cukup untuk slotnya. Audio B-roll dinonaktifkan.
- Boleh sertakan broll-prompts.txt dan salinan SRT identik. Jangan sertakan kode. Importir memeriksa entri dan tidak mengganti file lama yang berbeda.

## Tujuh kartu yang sudah dipakai

Pisahkan kolom teks internal dengan tanda titik koma seperti pada contoh. ID selalu dua digit.

| ID | Fungsi | Urutan teks |
| --- | --- | --- |
| 19 | Pembuka | Judul lalu label |
| 20 | Kutipan | Satu kalimat |
| 02 | Perubahan | Nilai lalu keterangan |
| 48 | Perbandingan | Label A, nilai A, label B, nilai B |
| 41 | Kalender | Periode lalu keterangan |
| 22 | Checklist | Judul lalu satu atau dua tindakan |
| 30 | Penutup | Pertanyaan lalu ajakan |

Lihat [katalog](KATALOG.md) untuk ID lainnya. Kartu lokal tambahan menampilkan judul dan baris teks. Angka murni dapat tampil sebagai batang relatif, dan ID 04 serta 32 dapat menampilkan cincin. Contoh untuk ID 04 adalah `Target tabungan ; 75%`. Periksa pratinjau untuk grafik khusus. Kode asli dari arsip tidak dieksekusi.

## Alur lokal untuk operator

Jalankan dari akar proyek setelah memeriksa lampiran dan ID. Ganti ID dan nama berkas sesuai materi.

```powershell
npm.cmd run konten:input -- 2026-12-18-03-topik brief.md voice.srt assets.zip
npm.cmd run konten:setup -- 2026-12-18-03-topik
npm.cmd run preview -- 2026-12-18-03-topik
```

Untuk validasi ulang cukup jalankan konten:setup. Tinjau work/report.json, work/storyboard.json dan kecocokan gambar. Jika mapping.json lama mempunyai layers, daftar tersebut mengatur waktu secara eksplisit. Gunakan ID baru untuk input berbeda. Untuk memilih tampilan Devlin horizontal secara lokal, isi input/mapping.json dengan `{"version":1,"components":{},"avatar":{"lookId":"be40b0f9e0bc4a69aafa27f6d196a75d"}}`. Preset default adalah Devlin vertikal. Untuk horizontal, minta sumber 16:9 agar wajah tidak terpotong.

Setelah izin produksi dan pemeriksaan konflik, siapkan work/master.wav sepanjang video, serta work/clips/pembuka.mp4 dan penutup.mp4 yang sudah sinkron sesuai durasi masing-masing. Satu slot avatar di awal dan satu di akhir didukung. Pengambilan media, generasi HeyGen dan sinkronisasi audio tetap tahap terpisah. Gunakan `npm.cmd run konten:final -- ID` untuk merender dan menggabungkan trek lokal. Renderer menolak menimpa output/final_video.mp4.

Untuk laporan saldo, masukkan angka terverifikasi ke input/credits.json misalnya `{"before":1500,"after":1495}` lalu validasi ulang. Nilai null berarti belum diperiksa. Selisih saldo bisa mencakup aktivitas lain pada akun. Tidak ada panggilan HeyGen dari skrip lokal.

Untuk satu VO, jalankan npm.cmd run konten:audio -- ID --plan. Gunakan work/vo-script.txt sebagai naskah utuh untuk satu permintaan suara setelah ada izin. Simpan input/assets/vo-master.wav dan input/vo-timing.json berisi original_words dari HeyGen dalam detik. Jika data kata tidak cocok, masukkan ranges dengan id, start dan end menurut waktu audio sumber untuk tiap segmen. Jalankan npm.cmd run konten:audio -- ID untuk menyusun work/master.wav mono 48 kHz dan work/avatar-audio/*.wav. Dengarkan hasil sebelum memakai potongan untuk avatar. WAV lama per segmen tetap didukung jika kedua file sumber tunggal tidak ada.
