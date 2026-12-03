/* build-konten.js — Dijalankan otomatis oleh Netlify saat build.
   Mengubah konten/*.md → js/berita.js, js/artikel.js, js/galeri.js
   TIDAK perlu dijalankan manual oleh pengguna. */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;

function bacaFile(folder) {
  const dir = path.join(ROOT, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => /\.md$/i.test(f))
    .map(f => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      return { nama: f, isi: raw };
    });
}

function parseFrontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const yaml = m[1], body = m[2], data = {};
  let curKey = null;
  yaml.split(/\r?\n/).forEach(line => {
    const listItem = /^\s*-\s+(.*)$/.exec(line);
    if (listItem && curKey) {
      if (!Array.isArray(data[curKey])) data[curKey] = [];
      data[curKey].push(kutip(listItem[1]));
      return;
    }
    const kv = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line);
    if (kv) {
      curKey = kv[1];
      const val = kv[2].trim();
      if (val === "") data[curKey] = "";
      else if (val === "true" || val === "false") data[curKey] = val === "true";
      else if (val === "[]") data[curKey] = [];
      else data[curKey] = kutip(val);
    }
  });
  return { data, body: body.trim() };
}

function kutip(s) {
  s = String(s).trim();
  if ((s.charAt(0) === '"' && s.charAt(s.length - 1) === '"') ||
      (s.charAt(0) === "'" && s.charAt(s.length - 1) === "'")) {
    s = s.slice(1, -1);
  }
  return s;
}

function q(s) {
  return JSON.stringify(s == null ? "" : s);
}

function bersihkanTeks(s) {
  return String(s || "").replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

// ---------- BERITA ----------
function buildBerita() {
  const items = bacaFile("konten/berita").map(f => {
    const p = parseFrontmatter(f.isi);
    if (!p.data.judul) return null;
    const d = p.data;
    const id = d.id || f.nama.replace(/\.md$/i, "");
    const L = [" {", "  id:" + q(id) + ",", "  judul:" + q(d.judul) + ","];
    if (d.tanggal) L.push("  tanggal:" + q(d.tanggal) + ",");
    if (d.kategori) L.push("  kategori:" + q(d.kategori) + ",");
    if (d.ringkasan) L.push("  ringkasan:" + q(d.ringkasan) + ",");
    if (d.gambar) L.push("  gambar:" + q(d.gambar) + ",");
    if (Array.isArray(d.foto) && d.foto.length) L.push("  foto:" + JSON.stringify(d.foto) + ",");
    if (p.body) L.push("  isi:`" + bersihkanTeks(p.body) + "`");
    else L.push('  isi:""');
    L.push(" },", "");
    return L.join("\n");
  }).filter(Boolean);

  const out =
    "/* Berita — dihasilkan otomatis oleh build-konten.js. JANGAN diedit manual. */\n" +
    "window.NBI_BERITA=[" +
    (items.length ? "\n" + items.join("\n") : "") +
    "];\n";
  fs.writeFileSync(path.join(ROOT, "js/berita.js"), out, "utf8");
  console.log("js/berita.js ditulis: " + items.length + " berita");
}

// ---------- ARTIKEL ----------
function buildArtikel() {
  const items = bacaFile("konten/artikel").map(f => {
    const p = parseFrontmatter(f.isi);
    if (!p.data.judul) return null;
    const d = p.data;
    const id = d.id || f.nama.replace(/\.md$/i, "");
    const L = [" {", "  id:" + q(id) + ",", "  judul:" + q(d.judul) + ","];
    if (d.tanggal) L.push("  tanggal:" + q(d.tanggal) + ",");
    if (d.penulis) L.push("  penulis:" + q(d.penulis) + ",");
    if (d.kategori) L.push("  kategori:" + q(d.kategori) + ",");
    if (d.ringkasan) L.push("  ringkasan:" + q(d.ringkasan) + ",");
    if (d.gambar) L.push("  gambar:" + q(d.gambar) + ",");
    if (d.pdf) L.push("  pdf:" + q(d.pdf) + ",");
    if (p.body) L.push("  isi:`" + bersihkanTeks(p.body) + "`");
    else L.push('  isi:""');
    L.push(" },", "");
    return L.join("\n");
  }).filter(Boolean);

  const out =
    "/* Artikel — dihasilkan otomatis oleh build-konten.js. JANGAN diedit manual. */\n" +
    "window.NBI_ARTIKEL=[" +
    (items.length ? "\n" + items.join("\n") : "") +
    "];\n";
  fs.writeFileSync(path.join(ROOT, "js/artikel.js"), out, "utf8");
  console.log("js/artikel.js ditulis: " + items.length + " artikel");
}

// ---------- GALERI ----------
function buildGaleri() {
  const items = bacaFile("konten/galeri").map(f => {
    const p = parseFrontmatter(f.isi);
    const d = p.data;
    const L = [" {kat:" + q(d.kat || "") + ", "];
    if (d.foto) L.push("foto:" + q(d.foto) + ", ");
    if (d.link) L.push("link:" + q(d.link) + ", ");
    if (d.caption) L.push("caption:" + q(d.caption) + ", ");
    if (d.tanggal) L.push("tanggal:" + q(d.tanggal) + ", ");
    L.push("},");
    return L.join("");
  }).filter(s => s.indexOf("foto:") >= 0 || s.indexOf("link:") >= 0);

  const out =
    "/* Galeri — dihasilkan otomatis oleh build-konten.js. JANGAN diedit manual. */\n" +
    "window.NBI_GALERI=[" +
    (items.length ? "\n" + items.join("\n") : "") +
    "];\n";
  fs.writeFileSync(path.join(ROOT, "js/galeri.js"), out, "utf8");
  console.log("js/galeri.js ditulis: " + items.length + " item");
}

buildBerita();
buildArtikel();
buildGaleri();