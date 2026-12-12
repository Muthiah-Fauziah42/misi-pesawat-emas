# Misi Pesawat Emas

**Bahasa Arab kelas 3 SD/MI | Impianku | Edisi uji pembelajaran**

## Mainkan di komputer

Ekstrak seluruh ZIP ke satu folder. Buka `index.html` di Chrome atau Edge. Ketuk **Mulai Bermain** untuk mengaktifkan audio. Gunakan nama panggilan. Pilih Salma atau Rafi, lalu buka surat. Jika ingin langsung mencoba aktivitas, pilih **Langsung ke peta**.

Permainan memuat seluruh musik, dialog, efek, gambar dan huruf dari paket ini. Pertahankan posisi folder `build` dan `public` di samping `index.html`. Pada ponsel, gunakan posisi mendatar. Jika peramban ponsel membatasi akses ke berkas lokal, buka permainan melalui server web.

## Coba suaranya

Ketuk **ikon pengeras suara** di sudut kanan atas. Coba **Dengar contoh**. Menu **Volume** memisahkan musik, dialog, dan efek. Buka **Karakter** untuk mendengarkan Salma, Rafi, Mira, Ali atau contoh bahasa Arab. Pilih **Musik** untuk berpindah lagu dan **Efek** untuk mencoba bunyi tindakan. Tombol tutup mengembalikan musik layar aktif.

Pengaturan awal memakai 38% untuk musik, 60% untuk efek, dan 100% untuk dialog. Permainan menurunkan musik selama tokoh berbicara. Saat anak membuka misi baru, permainan menghentikan narasi sebelumnya. Guru dapat menyetel musik ke nol saat siswa berlatih menyimak.

Folder `public/audio` memuat 12 musik instrumental, 81 ujaran dan 26 efek. Buka `BACA-DULU.txt` untuk kredit, keterangan produksi dan penggunaan. Gunakan `Dialog.csv` untuk memeriksa teks, `Panduan-adegan.csv` untuk melihat urutan aktivitas, dan `Daftar-audio.csv` untuk memeriksa durasi.

Suara karakter menggunakan sintesis AI dengan penyesuaian tinggi nada, jeda dan irama. Tidak ada rekaman anak asli. Mohon guru bahasa Arab meninjau panjang vokal, tasydid, bunyi akhir dan empat contoh kegemaran `suka-0` sampai `suka-3` sebelum pemakaian kelas. Gunakan teks dalam kamus dan naskah dialog sebagai acuan. Ilustrasi asli memuat teks sebagai bagian dari gambar. Permainan mempertahankan 13 gambar sumber beserta karakter dan menambahkan tombol, bidang sentuh, petunjuk, serta efek gerak di atasnya. Tokoh memakai ilustrasi statis tanpa gerak bibir.

## Alur kelas

| Tempat | Kegiatan |
| --- | --- |
| Beranda dan Kota Impian | Buka surat, cocokkan empat petunjuk dan pilih tujuan. Ketuk pesawat di peta untuk melihat daftar misi. |
| Studio Lukis | Pilih warna, ketuk lima kelopak putih dan satu daun, lalu pilih Lanjut. |
| Dapur Ceria | Masukkan wortel, kentang dan brokoli secara berurutan, lalu aduk. |
| Taman Foto | Bidik kupu-kupu, bunga dan burung. Ketuk gambar kecil di kiri bawah untuk membidik otomatis. |
| Kebun Bahagia | Tanam benih, siram tanaman dan panen wortel. |
| Radio Pesawat Ajaib | Ketuk Putar pesan. Simak dua kali, lalu pilih gambar. |
| Detektif Surat Rahasia | Baca surat Mira dan Ali. Ketuk surat untuk memperoleh petunjuk. |
| Wartawan Cilik | Dengarkan dialog, tukar peran dan catat cita-cita dua teman. |
| Bengkel Kata Ajaib | Susun kalimat dari kanan ke kiri. Ketuk kartu pada papan untuk mengembalikannya. Setelah jawaban benar, lanjutkan ke latihan menulis Rafi. |
| Buku Impianku | Pilih Tulis, lengkapi delapan halaman, lalu pilih Lihat buku. Gunakan Cetak / PDF atau Simpan & tampil. |
| Festival Impian | Pilih Kirim Impianku, selesaikan evaluasi dan buka Sertifikat. Gunakan Cetak / PDF untuk mencetak atau menyimpan. |

## Pendampingan dan data

Dari **Panduan** pilih **Ruang guru**. Permainan memeriksa dua soal menyimak dan dua soal membaca. Guru menilai kegiatan berbicara, menulis dan buku. Setiap unsur bernilai 0 hingga 2. Permainan mengalikan jumlah kelima unsur dengan 10 untuk menampilkan nilai dari 100. Guru tetap perlu mengamati karya dan penuturan anak. Sertifikat menandai akhir kegiatan.

Gunakan satu profil peramban per anak. Peramban menyimpan progres, isian dan gambar di perangkat yang sama jika penyimpanan lokal tersedia. Menghapus data peramban, mengganti alamat situs atau berpindah perangkat dapat memutus akses ke progres. Simpan salinan buku dengan Cetak / PDF. Gunakan nama panggilan untuk teman. Tombol Kirim Impianku memicu perayaan di layar. Permainan tidak mengunggah buku atau catatan anak.

Rekaman dalam Wartawan Cilik bersifat opsional, berdurasi hingga 15 detik, dan hanya untuk diputar ulang selama panel latihan terbuka. Peramban meminta izin mikrofon saat anak memilih rekam. Anak tetap bisa berlatih dengan guru jika mikrofon tidak tersedia.

## Menjalankan dari kode sumber

Paket menyertakan versi siap main serta sumber React, Vite, Howler dan GSAP. Untuk membangun ulang, gunakan Node.js 22 dan jalankan perintah berikut dari folder yang memuat `package.json`.

```sh
npm ci
npm run build
npm run preview
```

Perintah build menyusun `build/game.js` dan `build/game.css`, lalu menyalin permainan ke `dist`. Untuk GitHub dan Vercel, letakkan isi ZIP di akar repositori, impor repositori dan gunakan konfigurasi `vercel.json`. Perintah build adalah `npm run build` dengan direktori keluaran `dist`. Paket ini tidak memerlukan kunci API suara.

Folder `lisensi` memuat pemberitahuan dependensi. Gunakan paket untuk uji pendidikan nonkomersial. Rincian model dan data suara tercantum dalam `public/audio/BACA-DULU.txt`.
