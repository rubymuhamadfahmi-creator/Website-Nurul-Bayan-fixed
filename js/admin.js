/* Pembuat kode Berita & Galeri (Artikel memakai js/pdf-teks.js). Hanya MEMBUAT KODE di layar — tidak mengubah website. */
(function(){
var d=document,$=function(i){return d.getElementById(i)},K=window.NBI_KONTEN||{},A=window.NBI_ART;
var tzOffset = new Date().getTimezoneOffset() * 60000;
var today = new Date(Date.now() - tzOffset).toISOString().slice(0,10); // Perbaikan: gunakan waktu lokal

function opt(sel,list){list.forEach(function(c){var o=d.createElement('option');o.textContent=c;sel.appendChild(o)})}
opt($('b-kat'),K.kategoriBerita||[]);opt($('g-kat'),K.kategoriGaleri||[]);$('b-tgl').value=$('g-tgl').value=today;
d.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){d.querySelectorAll('.tabs button').forEach(function(x){x.className=x===b?'on':''});
 d.querySelectorAll('[data-pane]').forEach(function(p){p.hidden=p.getAttribute('data-pane')!==b.getAttribute('data-t')})}});
function ext(f){var m=/\.(\w+)$/.exec(f.name);return m?m[1].toLowerCase().replace('jpeg','jpg'):'jpg'}
function tpl(s){return String(s).replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${')}
function dl(f,name){var a=d.createElement('a');a.href=URL.createObjectURL(f);a.download=name;d.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},600)}
function dlAll(list){list.forEach(function(x,i){setTimeout(function(){dl(x.f,x.n)},i*500)})}
function flist(ul,list,dir){ul.textContent='';list.forEach(function(x){var li=d.createElement('li');li.textContent=x.n+'  ←  '+x.f.name;ul.appendChild(li)})}
function copy(btn,ta){ta.select();var ok=function(){var t=btn.textContent;btn.textContent='Tersalin ✓';setTimeout(function(){btn.textContent=t},1800)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(ta.value).then(ok,function(){d.execCommand('copy');ok()});else{d.execCommand('copy');ok()}}
function q(s){return JSON.stringify(s)}

/* BERITA */
var bTouched=false,bFiles=[];
$('b-judul').oninput=function(){if(!bTouched)$('b-id').value=A.slug(this.value)};
$('b-id').oninput=function(){bTouched=true;this.value=A.slug(this.value)};
$('b-files').onchange=function(){bFiles=[].slice.call(this.files);mkB()};
function bNames(){var id=A.slug($('b-id').value||$('b-judul').value);return bFiles.map(function(f,i){return {f:f,n:id+'-'+(i+1)+'.'+ext(f)}})}
function mkB(){flist($('b-fl'),bNames())}
$('b-judul').addEventListener('input',mkB);$('b-id').addEventListener('input',mkB);
$('b-prev').onclick=function(){$('b-pv').hidden=false;A.renderBody($('b-pvb'),$('b-isi').value)};
$('b-make').onclick=function(){var e=$('b-err');e.hidden=true;var j=$('b-judul').value.trim(),isi=$('b-isi').value.trim();
 if(!j){e.textContent='Judul wajib diisi.';e.hidden=false;return}
 var id=A.slug($('b-id').value||j),fs=bNames().map(function(x){return 'img/berita/'+x.n}),L=[' {','  id:'+q(id)+',','  judul:'+q(j)+',','  tanggal:'+q($('b-tgl').value)+',','  kategori:'+q($('b-kat').value)+','];
 if($('b-ring').value.trim())L.push('  ringkasan:'+q($('b-ring').value.trim())+',');
 if(fs[0])L.push('  gambar:'+q(fs[0])+',');if(fs.length>1)L.push('  foto:'+JSON.stringify(fs.slice(1))+',');
 L.push(isi?'  isi:`'+tpl(isi.replace(/\r/g,''))+'`':'  isi:""',' },','');
 $('b-out').value=L.join('\n');$('b-res').hidden=false;$('b-dl').hidden=!fs.length;$('b-res').scrollIntoView({behavior:'smooth'})};
$('b-copy').onclick=function(){copy(this,$('b-out'))};$('b-dl').onclick=function(){dlAll(bNames())};

/* GALERI */
var gFiles=[];
$('g-files').onchange=function(){gFiles=[].slice.call(this.files);mkG()};
function gNames(){var k=A.slug($('g-kat').value),t=$('g-tgl').value||today,cnt={};return gFiles.map(function(f){var v=/^video/.test(f.type)||/\.(mp4|webm)$/i.test(f.name),n=(cnt[v]=(cnt[v]||0)+1);
 return {f:f,v:v,n:k+'-'+t+'-'+n+'.'+ext(f)}})}
function mkG(){flist($('g-fl'),gNames())}
$('g-kat').onchange=$('g-tgl').oninput=mkG;
$('g-make').onclick=function(){var e=$('g-err');e.hidden=true;var cap=$('g-cap').value.trim(),link=$('g-link').value.trim(),kat=$('g-kat').value,t=$('g-tgl').value,L=[];
 
 // Perbaikan: Validasi URL menggunakan new URL()
 if(link) {
   try {
     var urlObj = new URL(link);
     if(urlObj.protocol !== 'https:' && urlObj.protocol !== 'http:') throw new Error();
   } catch(err) {
     e.textContent='Tautan video harus berupa URL yang valid (contoh: https://youtube.com/...)'; e.hidden=false; return;
   }
 }
 
 gNames().forEach(function(x){L.push(' {kat:'+q(kat)+', '+(x.v?'video:'+q('video/'+x.n):'foto:'+q('img/galeri/'+x.n))+(cap?', caption:'+q(cap):'')+', tanggal:'+q(t)+'},')});
 if(link)L.push(' {kat:'+q(kat)+', link:'+q(link)+(cap?', caption:'+q(cap):'')+', tanggal:'+q(t)+'},');
 if(!L.length){e.textContent='Pilih foto/video atau isi tautan video terlebih dahulu.';e.hidden=false;return}
 $('g-out').value=L.join('\n')+'\n';$('g-res').hidden=false;$('g-dl').hidden=!gFiles.length;$('g-res').scrollIntoView({behavior:'smooth'})};
$('g-copy').onclick=function(){copy(this,$('g-out'))};$('g-dl').onclick=function(){dlAll(gNames())};
})();