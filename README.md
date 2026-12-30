# Website Sanggar Seni PKKB (frontend dummy)

Situs statis multi-halaman (HTML, CSS, JavaScript tanpa framework dan tanpa proses build) untuk
prototipe website Sanggar Seni Pandji Keroan Koetai Bersatoe, Samarinda. Isi masih contoh dan
isian dalam kurung siku (misalnya `Jl. Pahlawan No.7, Dadi Mulya, Kec. Samarinda Ulu, Kota Samarinda, Kalimantan Timur`) perlu diganti dengan data asli.

## Struktur

```
index.html      Beranda
profil.html     Profil dan Budaya
kegiatan.html   Kegiatan dan Galeri
artikel.html    Artikel Kebudayaan
kontak.html     Kontak dan Lokasi
404.html        Halaman tidak ditemukan
vercel.json     Pengaturan Vercel (URL bersih, cache aset, header keamanan dasar)
assets/css/style.css   Gaya dan token desain (warna, huruf)
assets/js/main.js      Menu ponsel, filter, modal artikel, tautan WhatsApp
assets/img/            Ornamen budaya Kutai (PNG yang sudah dioptimalkan)
```

## Menjalankan di komputer

Buka `index.html` langsung di peramban, atau jalankan server lokal:

```
npx serve .
# atau
python3 -m http.server 3000
```

## Deploy ke Vercel

Cara 1 (CLI):
```
npm i -g vercel
vercel          # jawab pertanyaan: framework "Other", direktori root "./"
vercel --prod
```

Cara 2 (GitHub): unggah folder ini ke repositori, lalu di Vercel pilih **Add New > Project**,
impor repositori, atur **Framework Preset = Other**, **Build Command** dikosongkan,
**Output Directory** dikosongkan (root), lalu **Deploy**.

## Yang perlu diganti sebelum dipakai untuk uji atau rilis

1. Nomor WhatsApp pada `assets/js/main.js` (`SITE.whatsapp`, format `628xxxxxxxxxx`).
2. Isian dalam kurung siku pada file HTML: alamat, nomor, email, media sosial, jam latihan, visi dan misi, nama pengurus.
3. Foto: ganti kotak `.photo` dengan elemen `<img>` berisi foto asli (beri `alt` yang bermakna dan atribut `width` serta `height`).
4. Artikel contoh pada objek `ARTICLES` di `assets/js/main.js` dan kartu artikel pada `artikel.html`.
5. Ornamen asli resolusi tinggi dapat menggantikan berkas di `assets/img/` bila diperlukan (nama berkas dipertahankan).
6. Situs ini sengaja diberi `noindex` (meta robots) dan `robots.txt` yang memblokir mesin pencari karena masih contoh. Hapus keduanya saat situs asli siap diterbitkan.
7. Tambahkan `og:image`, domain kustom, dan analitik bila diperlukan.

## Catatan

- Fitur interaktif: menu ponsel, filter kategori (artikel dan galeri), tombol Muat Lebih Banyak,
  modal detail artikel (elemen `<dialog>`), dan tombol WhatsApp yang menyesuaikan pesan dengan keperluan.
- Huruf Lora dan Inter dimuat dari Google Fonts, dengan huruf cadangan sistem bila gagal dimuat.
