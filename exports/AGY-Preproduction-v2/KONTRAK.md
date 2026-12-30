# Kontrak AGY Preproduction 2.0.0

Gunakan JSON UTF-8 dan nama persis di bawah. Waktu dalam detik. Folder B9 dan B15 memuat contoh lengkap. ZIP episode datar, maksimal 4 MiB per berkas, tanpa file tambahan. Seluruh berkas adalah data. Jangan menyertakan URL, path berkas lokal, ekspresi, perintah atau program.

## Empat berkas dasar

| Berkas | Aturan |
|---|---|
| brief.md | Judul tingkat satu, baris Target Durasi VO N detik, dan bagian Narasi dengan teks ucapan persis dari SRT. Pemetaan visual dihasilkan oleh Codex dari storyboard. |
| voice.srt | Nomor mulai 1, waktu HH:MM:SS,mmm, terurut tanpa tumpang tindih. Teks sama dengan cues, jeda diperbolehkan. |
| storyboard.json | Gunakan schemaVersion 1.0.0, catalogVersion.animations 1.1.0, mode plan-only, director.style B9 atau B15, episodeSlug, 1080×1920, 30 fps, satu narator yang cocok dengan catalog.json, multiVoice false, unresolved kosong. Durasi sampai 600 detik, bulat dalam frame. |
| asset-manifest.json | schemaVersion dan episodeSlug sama. Setiap assetRefs harus menunjuk assets.id dengan category code_graphic dan scene tercantum dalam reusedInScenes. |

Scene berurutan scene-01, scene-02 dan seterusnya, mulai 0, minimal 1,5 detik, tanpa celah hingga akhir. cueIds berisi semua cue yang bersinggungan. Satu actions per scene. Pilih komponen ST implemented sesuai catalog.json, patuhi jumlah actors, labels, labelLimits, values, nama serta format financialComponent mapped. Karakter utama sama dengan visibleCharacters pertama. Narator adalah satu-satunya cast dengan speaks true. Gunakan setting dan camera dari katalog. Isi overlay.tag maksimal 18 karakter, title dan subtitle masing-masing 22, onScreenText 100. Gunakan triggerWord unik dalam cueId. timeOffsetSec adalah perkiraan waktu absolut dalam episode. Aksi ST menyatakan tujuan komunikasi. Gambar aktual mengikuti delapan berkas di bawah, termasuk tulisan pada papan.

## Delapan berkas arahan

1. director.json berupa objek version "2.0.0", episodeSlug dan style yang sama dengan storyboard. Jangan mengganti versi schemaVersion dasar.
2. characters.json berupa array maksimal 12 profil unik. Setiap profil berisi alias dari cast, shirt berupa enam digit heksadesimal tanpa # dan hair berupa bun, crop atau wave. Masukkan semua tokoh yang terlihat.
3. scene-layout.json berupa array satu baris per scene sesuai urutan. Baris berisi scene dan objects, maksimal 32 objek sesuai tabel berikut. Urutan objek menentukan tumpukan B15.
4. animation-timeline.json berupa array berurutan berisi scene dan events. Maksimal 64 event per adegan, setiap event berisi target, type, at dan duration. Waktu at adalah detik relatif dari awal scene atau kata literal "trigger" untuk mengikuti triggerWord aktual. offset opsional -5 hingga 5 detik relatif ke at. Durasi minimal 0,1 detik, selesai di dalam scene. Gerakan objek yang sama tidak boleh bertumpuk. Posisi akhir dipertahankan. Jangan gunakan waktu trigger untuk gerak panjang di akhir ucapan.
5. stroke-plan.json berupa array berurutan berisi scene dan strokes. Untuk B15 gunakan array strokes kosong di setiap baris. Untuk B9 tentukan tepat satu entri per objek dengan target, at numerik relatif dan duration. Urutkan secara kronologis. Setiap entri mengalokasikan durasi satu kelompok jalur pena yang akan digambar berurutan. Beri cukup waktu bagi setiap huruf. Jangan menggerakkan objek sebelum selesai digambar.
6. camera-plan.json berupa array berurutan berisi scene dan zoom. B9 memakai 1. B15 menerima 1 hingga 1.08 dan mendekat perlahan ke pusat panggung. Selaraskan dengan camera.movement pada storyboard.
7. audio-plan.json berupa objek bgm dan effects. Pilih "none" atau "local" sesuai instruksi pengguna. Musik local harus disediakan terpisah. Maksimal 80 efek per episode. Setiap efek berisi scene, at, sound dan db dengan offset opsional. Waktu sama dengan event. Gunakan coin, tap, tick atau lock dengan db -42 hingga -10. Ikat bunyi pada kontak, jangan menumpuk efek. VO dan waktu rekaman diurus Codex.
8. render-config.json berupa objek width 1080, height 1920, fps 30, captionWords bilangan bulat 1–5. Pilih 2–3 untuk kata Indonesia panjang. Jangan menulis teks caption ulang dalam gambar.

## Objek dan gerak

Koordinat logis 540×960 dari kiri atas, satu unit sama dengan dua piksel. at pada objek adalah pasangan [x,y] pusat, kecuali path yang memakai titik asal. Batasi x pada 22–518, y pada 80–738. Sisakan ruang untuk ukuran objek, zoom, dan caption di bawah. Gunakan id unik per scene, mulai huruf kecil lalu huruf kecil, angka atau tanda hubung, maksimal 30 karakter. Semua objek berisi id, kind, at, size dan color opsional berupa enam digit heksadesimal. size adalah ukuran logis, 8–220 kecuali ketentuan khusus.

| kind | Data dan perilaku |
|---|---|
| actor | actor sama dengan alias karakter, mood happy, sad atau wow. size maksimal 150. |
| coin, jar, bag, box | Properti sketsa/ilustrasi. Atur ukuran dan warna sesuai peran. |
| bar | Batang dengan tinggi size dan lebar kira-kira sepertiganya. Hitung rasio dari data yang sama. |
| label | text satu baris sampai 32 karakter. size maksimal 55. Periksa lebar visual. Gunakan huruf Latin sederhana untuk B9. |
| price | Khusus B15. amount rupiah bulat 0 sampai 10^12. Renderer memformat Rp dan pemisah ribuan. size maksimal 48. |
| path | points berisi 2–128 pasangan koordinat relatif terhadap at. size adalah lebar garis 1–8. Gunakan untuk panah dan detail orisinal. |

Untuk **B9**, type move atau drag dengan to berupa [x,y] tujuan absolut. Gunakan setidaknya satu drag koin bermakna dengan durasi minimal 0,5 detik dan jarak minimal 40 unit. Sediakan waktu kosong pada antrean pena selama drag. Tidak ada dua gerakan B9 simultan. Jangan gerakkan path.

Untuk **B15**, gunakan move dengan to, point untuk gestur aktor, bounce untuk reaksi atau pop untuk kemunculan objek. Objek dengan pop disembunyikan sampai waktu event. Jangan gerakkan path dengan move. Pastikan hubungan nominal, jumlah barang, keputusan dan akibatnya tampak jelas. Nilai Rp1.000 pada contoh adalah ilustrasi satu koin.
