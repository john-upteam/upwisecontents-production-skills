# Kontrak pemetaan versi 1

Baca contents/ID/work/asset-requests.json untuk kebutuhan per adegan serta work/storyboard.json untuk palet, narasi, arahan animasi, B-roll, caption, hashtag dan catatan editorial. ID aset adalah string. Simpan angka nol di depan, misalnya "03".

Jangan tambahkan nama, logo, atau watermark Upwisebank sebagai lapisan visual kecuali diminta secara eksplisit oleh pengguna. Periksa juga elemen tetap pada templat React/Remotion yang tidak tercantum di mapping.json.

Katalog bersama berada di config/remotion-assets.json. Untuk pengecualian satu konten, tulis contents/ID/input/mapping.json. Entri lokal mengganti seluruh entri bersama dengan ID sama. Jangan menulis ke work secara manual.

Contoh untuk ilustrasi, nama komponen harus dicocokkan dengan ekspor yang benar-benar tersedia saat skill pemetaan diberikan.

```json
{
  "version": 1,
  "components": {
    "03": {
      "component": "InflationSplitBar",
      "format": "SVG",
      "props": {"accent": "#D99B52"}
    }
  }
}
```

Format harus cocok dengan kolom HTML atau SVG pada brief. component adalah nama komponen React, bukan jalur atau kode yang dieksekusi. props adalah objek data. Teks dari brief mengisi props.text. Untuk revisi jalankan npm run konten:setup -- ID dan tinjau missing serta warnings. Skrip tidak mengimpor kode komponen. Skill pemetaan harus memeriksa keberadaan komponen dan kecocokan properti sebelum render.

Storyboard menggunakan 720 × 1280, 30 fps. from adalah frame awal inklusif dan durationInFrames adalah selisih dua batas yang dibulatkan. start dan end dalam detik. cues menyimpan VO satu kali. cueIds hanya referensi segmen yang beririsan, jangan digunakan sebagai daftar putar audio. output relatif terhadap folder konten. Data dalam sections mempertahankan judul bagian asli dari brief.