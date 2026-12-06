/* build-konten.js — dijalankan otomatis oleh Netlify saat build (lihat netlify.toml).
   Mengubah konten/*.md (dibuat lewat /admin/) → js/berita.js, js/artikel.js, js/galeri.js
   Tidak perlu dijalankan manual. Tanpa dependensi luar. */
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;

/* "konten/galeri*" → semua folder galeri (galeri-rqa, galeri-tqa, ...) */
function bacaGaleri() {
  const base = path.join(ROOT, "konten");
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base).filter(n => /^galeri/.test(n) && fs.statSync(path.join(base, n)).isDirectory())
    .sort().reduce((a, n) => a.concat(bacaFile("konten/" + n)), []);
}

function bacaFile(folder) {
  const dir = path.join(ROOT, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => /\.md$/i.test(f))
    .sort()
    .map(f => ({ nama: f, isi: fs.readFileSync(path.join(dir, f), "utf8").replace(/^﻿/, "") }));
}

/* Nilai YAML sederhana: "teks", 'teks', true/false, angka, teks biasa */
function nilai(s) {
  s = String(s).trim();
  if (s.charAt(0) === '"' && s.charAt(s.length - 1) === '"' && s.length >= 2) {
    try { return JSON.parse(s); } catch (e) { return s.slice(1, -1).replace(/\\"/g, '"'); }
  }
  if (s.charAt(0) === "'" && s.charAt(s.length - 1) === "'" && s.length >= 2) {
    return s.slice(1, -1).replace(/''/g, "'");
  }
  if (s === "true") return true;
  if (s === "false") return false;
  if (s === "null" || s === "~") return "";
  return s;
}

function parseFrontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return { data: {}, body: raw.trim() };
  const lines = m[1].split(/\r?\n/), data = {};
  for (let i = 0; i < lines.length; i++) {
    const kv = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(lines[i]);
    if (!kv) continue;
    const key = kv[1], val = kv[2].trim();
    if (/^[|>][+-]?$/.test(val)) {                       // blok teks (| atau >)
      const buf = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1] === "")) buf.push(lines[++i].replace(/^\s{1,4}/, ""));
      data[key] = val.charAt(0) === ">" ? buf.join(" ").replace(/\s+/g, " ").trim() : buf.join("\n").trim();
    } else if (val === "") {                              // daftar "- item" atau kosong
      const arr = [];
      while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) arr.push(nilai(lines[++i].replace(/^\s*-\s+/, "")));
      data[key] = arr.length ? arr : "";
    } else if (val === "[]") {
      data[key] = [];
    } else if (val.charAt(0) === "[" && val.charAt(val.length - 1) === "]") {
      try { data[key] = JSON.parse(val); } catch (e) { data[key] = val.slice(1, -1).split(",").map(nilai).filter(Boolean); }
    } else {
      data[key] = nilai(val);
    }
  }
  return { data, body: m[2].trim() };
}

const q = s => JSON.stringify(s == null ? "" : String(s));
const jalan = s => { s = String(s || "").trim(); return s && !/^(https?:)?\/\//i.test(s) ? s.replace(/^\/+/, "") : s; }; // /img/x.jpg → img/x.jpg
const tgl = s => String(s || "").slice(0, 10);
const bersihkanTeks = s => String(s || "").replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");

function tulis(file, header, varName, items, label) {
  const out = header + "\nwindow." + varName + "=[" + (items.length ? "\n" + items.join("\n") : "") + "];\n";
  fs.writeFileSync(path.join(ROOT, file), out, "utf8");
  console.log(file + " ditulis: " + items.length + " " + label);
}

/* Jika konten/ belum berisi apa pun, JANGAN menimpa file js lama (mencegah data hilang). */
function adaKonten(folder) { return bacaFile(folder).length > 0; }

function buildBerita() {
  if (!adaKonten("konten/berita")) return console.log("konten/berita kosong → js/berita.js dibiarkan");
  const items = bacaFile("konten/berita").map(f => {
    const p = parseFrontmatter(f.isi), d = p.data;
    if (!d.judul) return null;
    const L = [" {", "  id:" + q(d.id || f.nama.replace(/\.md$/i, "")) + ",", "  judul:" + q(d.judul) + ","];
    if (d.tanggal) L.push("  tanggal:" + q(tgl(d.tanggal)) + ",");
    if (d.kategori) L.push("  kategori:" + q(d.kategori) + ",");
    if (d.ringkasan) L.push("  ringkasan:" + q(d.ringkasan) + ",");
    if (d.gambar) L.push("  gambar:" + q(jalan(d.gambar)) + ",");
    if (Array.isArray(d.foto) && d.foto.length) L.push("  foto:" + JSON.stringify(d.foto.map(jalan)) + ",");
    L.push(p.body ? "  isi:`" + bersihkanTeks(p.body) + "`" : '  isi:""', " },", "");
    return L.join("\n");
  }).filter(Boolean);
  tulis("js/berita.js", "/* Berita — dihasilkan otomatis oleh build-konten.js dari konten/berita/*.md. JANGAN diedit manual; gunakan /admin/. */", "NBI_BERITA", items, "berita");
}

function buildArtikel() {
  if (!adaKonten("konten/artikel")) return console.log("konten/artikel kosong → js/artikel.js dibiarkan");
  const items = bacaFile("konten/artikel").map(f => {
    const p = parseFrontmatter(f.isi), d = p.data;
    if (!d.judul) return null;
    const L = [" {", "  id:" + q(d.id || f.nama.replace(/\.md$/i, "")) + ",", "  judul:" + q(d.judul) + ","];
    if (d.tanggal) L.push("  tanggal:" + q(tgl(d.tanggal)) + ",");
    if (d.penulis) L.push("  penulis:" + q(d.penulis) + ",");
    if (d.kategori) L.push("  kategori:" + q(d.kategori) + ",");
    if (d.ringkasan) L.push("  ringkasan:" + q(d.ringkasan) + ",");
    if (d.gambar) L.push("  gambar:" + q(jalan(d.gambar)) + ",");
    if (d.pdf) L.push("  pdf:" + q(jalan(d.pdf)) + ",");
    L.push(p.body ? "  isi:`" + bersihkanTeks(p.body) + "`" : '  isi:""', " },", "");
    return L.join("\n");
  }).filter(Boolean);
  tulis("js/artikel.js", "/* Artikel — dihasilkan otomatis oleh build-konten.js dari konten/artikel/*.md. JANGAN diedit manual; gunakan /admin/. */", "NBI_ARTIKEL", items, "artikel");
}

function buildGaleri() {
  if (!bacaGaleri().length) return console.log("konten/galeri-* kosong → js/galeri.js dibiarkan");
  const items = bacaGaleri().map(f => {
    const d = parseFrontmatter(f.isi).data;
    if (!d.foto && !d.link && !d.video) return null;
    const P = ["kat:" + q(d.kat || "Kegiatan Umum")];
    if (d.foto) P.push("foto:" + q(jalan(d.foto)));
    if (d.video) P.push("video:" + q(jalan(d.video)));
    if (d.link) P.push("link:" + q(d.link));
    if (d.caption) P.push("caption:" + q(d.caption));
    if (d.tanggal) P.push("tanggal:" + q(tgl(d.tanggal)));
    if (d.spmb === false || d.spmb === "false") P.push("spmb:false");
    return " {" + P.join(", ") + "},";
  }).filter(Boolean);
  tulis("js/galeri.js", "/* Galeri — dihasilkan otomatis oleh build-konten.js dari folder konten/galeri-... JANGAN diedit manual; gunakan /admin/. */", "NBI_GALERI", items, "item");
}

buildBerita();
buildArtikel();
buildGaleri();
