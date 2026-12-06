/* =====================================================================
   PENGATURAN & ISI UMUM WEBSITE — edit di sini saja, simpan, unggah ulang.
   (Berita → js/berita.js · Artikel → js/artikel.js · Foto/Video → js/galeri.js)
   ===================================================================== */
window.NBI_KONTEN={

 nama:"Rumah Pendidikan Nurul Bayan",
 lokasi:"Rengasdengklok · Karawang",
 alamat:"Jl. Proklamasi Kabupaten No.198, Kalangsari, Kec. Rengasdengklok, Karawang, Jawa Barat 41352",
 alamatDaftar:"Jl. Raya Proklamasi Kalangsari (samping Apotek DD), Rengasdengklok, Karawang, Jawa Barat 41352",
 email:"",            /* isi alamat email; kosong = tetap tampil [Alamat email] */
 jam:"Senin – Jumat, 08.00 – 12.00 WIB",
 sosialTeks:"@nurulbayan_islamicschool di YouTube, TikTok, Threads, Instagram, dan Facebook",
 /* Peta Google Maps di bagian Kontak. Kosong = otomatis memakai petaCari.
    Untuk titik yang tepat: Google Maps → cari lokasi → Bagikan → Sematkan peta → salin alamat setelah src=" (yang diawali https://www.google.com/maps/embed?pb=...) dan tempel di petaEmbed. */
 petaCari:"Jl. Proklamasi Kabupaten No.198 Kalangsari Rengasdengklok Karawang",
 petaEmbed:"",
 /* Ikon sosial media (urutan = urutan tampil). n: Facebook | Instagram | YouTube | TikTok | Threads | X
    Hapus baris untuk menyembunyikan. PERIKSA alamat tiap akun, hanya Facebook yang sudah dipastikan. */
 sosial:[
  {n:"Facebook",  u:"https://www.facebook.com/RumahPendidikanNurulBayan/"},
  {n:"Instagram", u:"https://www.instagram.com/nurulbayan_islamicschool/"},
  {n:"YouTube",   u:"https://www.youtube.com/@nurulbayan_islamicschool"},
  {n:"TikTok",    u:"https://www.tiktok.com/@nurulbayan_islamicschool"},
  {n:"Threads",   u:"https://www.threads.net/@nurulbayan_islamicschool"}
 ],

 /* Banner kuning di paling atas & kartu SPMB di samping */
 banner:"SPMB 2027/2028 telah dibuka · Gelombang 1: 1 Oktober – 30 Desember 2026 · Klik untuk info pendaftaran →",
 bannerSpmb:"SPMB 2027/2028 telah dibuka · Pilih jenjang di bawah untuk melihat biaya dan persyaratan",
 spmbJudul:"SPMB 2027/2028",
 spmbRingkas:"Gelombang 1: 1 Oktober – 30 Desember 2026. Kuota terbatas.",
 spmbMenu:"Gelombang 1: 1 Okt – 30 Des 2026",

 /* Kontak panitia (tampil di samping, menu HP, dan halaman SPMB). jenjang: rqa | tqa | tmq | tpq */
 panitia:[
  {jenjang:"rqa",label:"RQA (TK IT)",nama:"Ustazah Weni",peran:"Panitia RQA (TK IT)",hp:"0878-4289-0152",wa:"6287842890152"},
  {jenjang:"rqa",label:"RQA (TK IT)",nama:"Ustadzah Khodijah",peran:"Panitia RQA (TK IT)",hp:"0838-3216-2275",wa:"6283832162275"},
  {jenjang:"tqa",label:"TQA",nama:"Ustadz Fauzar Rahman",peran:"Panitia TQA",hp:"0857-6416-8443",wa:"6285764168443"},
  {jenjang:"tqa",label:"TQA",nama:"Miss Ima",peran:"Panitia TQA",hp:"0856-9747-6390",wa:"6285697476390"},
  {jenjang:"tmq",label:"TMQ",nama:"Ummu Fadil",peran:"Pendaftaran",hp:"0815-8536-4885",wa:"6281585364885"},
  {jenjang:"tmq",label:"TMQ",nama:"Ust. Fahmi Mubarok, Lc",peran:"Informasi lengkap",hp:"0813-9599-6468",wa:"6281395996468"},
  {jenjang:"tpq",label:"TPQ",nama:"[Nama panitia TPQ]",peran:"Panitia TPQ",hp:"[nomor WhatsApp]",wa:""}
 ],

 /* Tombol "Tanya Info SPMB" (jawaban otomatis) */
 tanya:[
  {q:"Kapan pendaftaran dibuka?",a:"RQA (TK IT) dan TQA: Gelombang 1 dibuka 1 Oktober – 30 Desember 2026.\nTMQ Boarding: 20 Oktober – 30 Mei 2027.\nSemua ditutup jika kuota sudah terpenuhi. Pendaftaran langsung: Senin – Jumat, 08.00 – 12.00 WIB.\nTes calon siswa dan wawancara calon wali murid RQA/TQA dilaksanakan pada bulan Januari."},
  {q:"Berapa biaya RQA (TK IT)?",a:"Biaya pendaftaran Rp150.000.\nRincian biaya lainnya berjumlah Rp3.560.000 (sudah termasuk SPP bulan pertama).\nPilihan SPP per bulan: Rp160.000, Rp175.000, atau Rp200.000."},
  {q:"Berapa biaya TQA?",a:"Biaya pendaftaran Rp175.000.\nRincian biaya lainnya berjumlah Rp4.950.000 (sudah termasuk SPP bulan pertama).\nPilihan SPP per bulan: Rp200.000, Rp230.000, atau Rp250.000.\nDiskon 30% khusus pendaftar dari RQA (TK IT) Nurul Bayan."},
  {q:"Apa saja persyaratannya?",a:"Mengisi formulir, 2 lembar fotokopi KTP orangtua, 2 lembar fotokopi akte kelahiran, 2 lembar fotokopi Kartu Keluarga berbarcode, dan 3 lembar pas photo berwarna 3x4.\nKhusus TQA ditambah ijazah TK/PAUD dan nomor NISN (jika ada)."},
  {q:"Bagaimana pendaftaran TMQ Boarding?",a:"TMQ (setingkat SMP & SMA putra dan putri) dibuka 20 Oktober – 30 Mei 2027, kuota boarding 10 putra dan 10 putri.\nBiaya pendaftaran Rp175.000. Boarding: biaya masuk Rp7.000.000, SPP Rp1.100.000/bulan (sudah termasuk laundry). Non boarding: biaya masuk Rp5.400.000, SPP Rp300.000/bulan.\nAwal masuk 19 Juli 2027."},
  {q:"Bagaimana menghubungi panitia?",a:"Pilih jenjang di halaman SPMB, lalu klik nomor panitia di sidebar untuk chat WhatsApp.\nLayanan Senin – Jumat, 08.00 – 12.00 WIB."}
 ],

 /* Sub jenjang TPQ (halaman SPMB) */
 tpqSub:["[Sub jenjang 1]","[Sub jenjang 2]","[Sub jenjang 3]"],

 /* Foto & video di halaman SPMB per jenjang. Taruh foto di img/galeri/ lalu tulis alamatnya.
    Contoh: rqa:["img/galeri/rqa-1.jpg","img/galeri/rqa-2.jpg","img/galeri/rqa-3.jpg"]  (maksimal 3 foto) */
 fotoJenjang:{rqa:[],tqa:[],tmq:[],tpq:[]},
 /* Tautan video YouTube/Instagram per jenjang. Contoh: rqa:"https://youtu.be/xxxx" */
 videoJenjang:{rqa:"",tqa:"",tmq:"",tpq:""},

 /* Kategori (urutan tombol filter). Berita & Galeri hanya memakai kategori ini. */
 kategoriBerita:["Akademik","Info Pendidikan","Kegiatan Sekolah","Prestasi","Profil Lembaga"],
 kategoriGaleri:["RQA (TK IT)","TQA","TMQ","TPQ","Kegiatan Umum"]
};