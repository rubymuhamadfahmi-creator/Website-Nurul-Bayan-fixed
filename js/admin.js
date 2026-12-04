<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Admin — Pembuat Berita</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
body { font-family: 'Plus Jakarta Sans', sans-serif; background: #F7FAFC; padding: 20px; color: #12202E; }
.container { max-width: 800px; margin: 0 auto; background: #fff; padding: 30px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
h1 { color: #073B66; margin-top: 0; }
label { display: block; margin-top: 15px; font-weight: 700; font-size: 14px; }
input, textarea { width: 100%; padding: 12px; margin-top: 5px; border: 1px solid #C5D5E3; border-radius: 8px; box-sizing: border-box; font-family: inherit; font-size: 15px; }
textarea { height: 200px; resize: vertical; }
button { margin-top: 20px; padding: 12px 24px; background: #0B6FB8; color: #fff; border: none; border-radius: 8px; font-weight: 700; font-size: 16px; cursor: pointer; transition: 0.2s; }
button:hover { background: #073B66; }
.output-box { margin-top: 30px; background: #f0f4f8; padding: 15px; border-radius: 8px; border: 1px solid #d0dce6; }
textarea.code { font-family: monospace; font-size: 13px; height: 250px; background: #fff; }
.preview-img { max-width: 100%; height: auto; border-radius: 8px; margin-top: 10px; display: none; }
</style>
</head>
<body>
<div class="container">
  <h1>Buat Berita Baru</h1>
  <p style="color: #4A5B6B; font-size: 14px; margin-bottom: 20px;">Isi form di bawah ini, lalu salin kode yang muncul ke dalam file <b>js/berita.js</b> di GitHub.</p>
  
  <label>1. Judul Berita</label>
  <input type="text" id="judul" oninput="generateCode()" placeholder="Contoh: Wisuda Santri TQA 2026">
  
  <label>2. Tanggal</label>
  <input type="date" id="tanggal" onchange="generateCode()">
  
  <label>3. Kategori</label>
  <select id="kategori" onchange="generateCode()" style="width: 100%; padding: 12px; margin-top: 5px; border: 1px solid #C5D5E3; border-radius: 8px;">
    <option value="Kegiatan Sekolah">Kegiatan Sekolah</option>
    <option value="Prestasi">Prestasi</option>
    <option value="Akademik">Akademik</option>
    <option value="Info Pendidikan">Info Pendidikan</option>
    <option value="Profil Lembaga">Profil Lembaga</option>
  </select>
  
  <label>4. Nama File Gambar (Taruh foto di folder img/berita/)</label>
  <input type="text" id="gambar" oninput="generateCode()" placeholder="Contoh: wisuda-1.jpg">
  
  <label>5. Ringkasan (1-2 kalimat)</label>
  <input type="text" id="ringkasan" oninput="generateCode()">
  
  <label>6. Isi Berita (Pisahkan paragraf dengan 1 baris kosong)</label>
  <textarea id="isi" oninput="generateCode()"></textarea>
  
  <div class="output-box">
    <h3 style="margin-top: 0; color: #073B66;">Kode Siap Tempel:</h3>
    <textarea id="output" class="code" readonly></textarea>
    <button onclick="copyCode()" style="margin-top: 10px;">Salin Kode ke Clipboard</button>
  </div>
</div>

<script>
// Set tanggal hari ini secara otomatis
document.getElementById('tanggal').valueAsDate = new Date();

function generateCode() {
  var judul = document.getElementById('judul').value.trim();
  var tanggal = document.getElementById('tanggal').value;
  var kategori = document.getElementById('kategori').value;
  var gambar = document.getElementById('gambar').value.trim();
  var ringkasan = document.getElementById('ringkasan').value.trim();
  var isi = document.getElementById('isi').value.trim();
  
  if (!judul) {
    document.getElementById('output').value = "Silakan isi Judul Berita terlebih dahulu...";
    return;
  }

  // Membuat ID otomatis dari judul
  var id = judul.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  
  var code = " {\n" +
    "  id: \"" + id + "\",\n" +
    "  judul: \"" + judul + "\",\n" +
    "  tanggal: \"" + tanggal + "\",\n" +
    "  kategori: \"" + kategori + "\",\n" +
    "  ringkasan: \"" + ringkasan + "\",\n" +
    "  gambar: \"" + (gambar ? "img/berita/" + gambar : "") + "\",\n" +
    "  isi: `" + isi + "`\n" +
    " },";
    
  document.getElementById('output').value = code;
}

function copyCode() {
  var copyText = document.getElementById("output");
  copyText.select();
  copyText.setSelectionRange(0, 99999);
  document.execCommand("copy");
  alert("Kode berhasil disalin!\n\nLangkah selanjutnya:\n1. Buka GitHub Anda.\n2. Buka file js/berita.js\n3. Tempel kode tersebut di paling atas (tepat setelah tanda [).\n4. Simpan (Commit changes).");
}
</script>
</body>
</html>
