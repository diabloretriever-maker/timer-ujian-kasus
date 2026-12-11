# Timer Ujian Kasus

created by karis 2026

Timer berbasis suara untuk ujian kasus dengan dua sesi presentasi:

| Sesi | Default | Menit ke |
|---|---|---|
| Presentasi kasus 1 | 20 menit | 0–20 |
| Presentasi kasus 2 | 20 menit | 20–40 |

Pengingat sisa waktu menyebut nomor kasusnya: "Waktu presentasi kasus pertama tersisa lima menit" di menit ke-15 dan "Waktu presentasi kasus kedua tersisa lima menit" di menit ke-35.

Buka: https://diabloretriever-maker.github.io/timer-ujian-kasus/

## Fitur

- Durasi tiap sesi bisa diubah (menit dan detik). Sesi dengan durasi 0 dilewati.
- Bel dan pengumuman suara bahasa Indonesia di setiap pergantian sesi.
- Peringatan sisa waktu presentasi (default 5 menit), bisa diubah antara 30 detik sampai 5 menit.
- Jeda, lanjut, mundur, dan lompat ke sesi berikutnya.
- Layar penuh dengan hitung mundur besar dan garis waktu kedua sesi.
- Preset pengaturan tersimpan di browser.

## Tampilan bersama di komputer lain

1. Di komputer pengendali, centang **Tampilkan di komputer lain**. Muncul kode ruang dan link.
2. Buka link itu di komputer lain (atau ketik kodenya di kolom "Punya kode?").
3. Komputer lain menampilkan timer yang sama secara langsung. Hanya komputer pengendali yang bisa memulai, menjeda, atau melompati sesi.
4. Suara di komputer lain mati secara default. Klik **Aktifkan suara di layar ini** bila ruangan itu juga perlu mendengar bel.

Sinkronisasi memakai layanan relay publik ntfy.sh, jadi semua komputer butuh internet. Data yang dikirim hanya status timer, tanpa data peserta. Kode ruang tetap sama sampai Anda menekan **Buat kode baru**.

## Pintasan keyboard (komputer pengendali)

| Tombol | Fungsi |
|---|---|
| Spasi | Mulai / jeda / lanjut |
| → | Sesi berikutnya |
| ← | Mundur ke awal sesi (tekan dua kali untuk sesi sebelumnya) |
| F | Layar penuh |

## Mengganti rekaman suara

File suara ada di folder `audio/`. Ganti file `.mp3` dengan nama yang sama untuk memakai rekaman sendiri.
