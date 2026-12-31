# AGY untuk Stickman Mapper ST01–ST26

## Pengiriman

Pertahankan empat berkas yang sudah dipakai Mapper 1.1.0. Tambahkan objek visualDirection pada akar storyboard.json. Berkas visualDirection.json dalam paket ini menunjukkan nilai objek tersebut. Jangan mengirimkannya sebagai berkas kelima. ZIP episode datar memuat Markdown dan SRT dengan nama dasar yang sama, storyboard.json serta asset-manifest.json. Contoh lengkap ada di contoh-mapper.zip. Jangan memasukkan skrip, audio, data akun atau perintah.

Pakai schemaVersion 1.0.0, catalogVersion.animations 1.1.0, mode plan-only dan satu narator. Jangan menggabungkan visualDirection dengan director.style, direktori B9/B15 atau paket AGY v2. Tanpa visualDirection, Mapper memakai tampilan klasik.

## Kontrak visualDirection versi 1

Gunakan version 1, style "Stickman Mapper 1.1.0", audio "none" atau "bgm-1.MP3" dan scenes. Musik harus tersedia lokal pada perangkat produksi. "none" mematikan musik, efek suara tetap dapat bekerja.

Buat satu baris per adegan, sesuai urutan asli. Semua kolom berikut wajib ada.

| Kolom | Isi |
|---|---|
| scene | ID adegan yang sama persis |
| component | Sama dengan actions[0].componentId, ST01 sampai ST26 |
| environment | home, office, city atau paper |
| zoom | Angka 1 sampai 1.11. Gerak mengikuti camera.movement. Jaga margin teks dan wajah |
| beat | none atau variasi pada tabel di bawah |
| transition | cut, page menuju trend, coin menuju drain, atau hold untuk adegan terakhir |
| fx | Array kosong atau maksimal empat objek berisi word dan sound |

Semua komponen mendukung beat "none". Animasi dasar komponen tetap berjalan dengan kamera, latar, sorotan kata, indikator progres, efek dan transisi yang dipilih. Aksi khusus menyesuaikan durasi adegan. Gerakan lintas adegan mengikuti baris yang bersebelahan.

| Komponen | beat tambahan | Hasil |
|---|---|---|
| ST01 | calendar | Kalender dan toples. Dua singkatan bulan dibaca dari cue. Opsional calendar berupa dua string huruf kapital atau angka sepanjang 1–3 karakter. Tanpa bulan atau pilihan, tampil 01 dan 02 |
| ST07 | trend | Garis tren merah untuk penurunan. Gunakan nilai yang mendukung cerita |
| ST13 | celebrate | Konfeti penutup |
| ST15 | checklist | Tiga centang berurutan sepanjang adegan |
| ST17 | choice | Pilihan muncul bergantian |
| ST19 | milestones | Koin penanda langkah |
| ST20 | pressure | Indikator beban naik dan berubah merah |
| ST25 | notification | Notifikasi promo. Opsional promo berisi teks pendek maksimal 6 karakter seperti 02.02 atau SALE |
| ST26 | drain | Toples terkuras. Transisi coin dari adegan sebelumnya membawa koin ke toples |

Setiap word harus hadir tepat satu kali di cue actions[0].cueId. Tanda baca dan kapitalisasi diabaikan. Jangan mengulang pemicu efek dalam satu adegan. sound harus tap, tick, coin, swish, down atau up. Gunakan suara seperlunya. Codex memakai waktu kata VO aktual dan mencatat efek di work/direction-audio.json.

## Arahan editorial

AGY memilih tokoh, situasi, gerakan kamera, komponen, label, angka, pemicu, efek dan alur antaradegan. Isi startAction dengan kondisi awal, gerakan, dan perubahan yang terlihat. Contoh yang baik adalah kalender berganti saat bulan berubah, lalu toples kosong saat tokoh terkejut. Deskripsi bebas hanya menjadi acuan editorial. Efek otomatis harus tersedia di tabel atau komponen dasar.

Jaga agar narasi sesuai SRT. Tandai grafik ilustratif, uji keterbacaan di awal, tengah dan akhir adegan serta periksa hubungan angka dengan sumber. Laporkan konflik sebelum produksi. Jangan menambah nama efek atau properti di luar kontrak. Usulkan kebutuhan baru secara terpisah.
