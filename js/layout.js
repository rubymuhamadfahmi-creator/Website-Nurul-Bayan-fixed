/* Membangun banner, menu, sidebar, footer, menu bawah (HP), chat SPMB & salam.
   Isi diambil dari js/konten.js. Tidak perlu diedit. */
(function(){
var d=document,K=window.NBI_KONTEN||{},P=d.body.getAttribute('data-page')||'',NA=(window.NBI_ARTIKEL||[]).length;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mk(html){var t=d.createElement('div');t.innerHTML=html;return t}
var SVG=function(p,w,x){return '<svg width="'+(w||24)+'" height="'+(w||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(x||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
var IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',news:'<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M8 9h5M8 13h5"/>',
 cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 spk:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>'};
var NAV=[['Beranda','index.html','beranda'],['Tentang','index.html#tentang'],['Struktur','struktur.html','struktur'],['Visi & Misi','index.html#visi'],['Jenjang Pendidikan','index.html#jenjang'],['Berita','berita.html','berita']];
if(NA)NAV.push(['Artikel','artikel.html','artikel']);NAV.push(['Galeri','galeri.html','galeri'],['Kontak','index.html#kontak']);
var QL=[['Beranda','index.html','beranda'],['Tentang Lembaga','index.html#tentang'],['Struktur Organisasi','struktur.html','struktur'],['Visi & Misi','index.html#visi'],['Jenjang Pendidikan','index.html#jenjang'],['Berita','berita.html','berita']];
if(NA)QL.push(['Artikel','artikel.html','artikel']);QL.push(['Galeri','galeri.html','galeri']);
function ql(list,extra){return list.map(function(x){return '<a href="'+x[1]+'"'+(x[2]===P?' class="on"':'')+'>'+esc(x[0])+'</a>'}).join('')+(extra||'')}
function wa(p){return p.wa?'https://wa.me/'+p.wa:'#'}
function contacts(js){return js.map(function(l){var ps=(K.panitia||[]).filter(function(p){return p.jenjang===l}),n=ps.length?ps[0].label:l;
 return '<p class="lab">'+esc(n)+'</p>'+ps.map(function(p){return '<a class="wa" href="'+wa(p)+'">'+esc(p.nama)+' · '+esc(p.hp)+'</a>'}).join('')}).join('')}

/* banner + header */
var top=mk('<a class="banner" href="spmb.html">'+esc(P==='spmb'?K.bannerSpmb:K.banner)+'</a>'+
'<header class="hdr"><div class="hdr-in"><a class="brand" href="index.html"><img src="img/logo.png" alt="Logo Yayasan '+esc(K.nama)+'"><span><b>'+esc(K.nama)+'</b><small>'+esc(K.lokasi)+'</small></span></a>'+
'<nav class="menu deskonly" aria-label="Menu utama">'+NAV.map(function(x){return '<a href="'+x[1]+'"'+(x[2]===P?' class="on" aria-current="page"':'')+'>'+esc(x[0])+'</a>'}).join('')+'<a class="cta'+(P==='spmb'?' on':'')+'" href="spmb.html">SPMB</a></nav></div></header>');
while(top.lastChild)d.body.insertBefore(top.lastChild,d.body.firstChild);

/* sidebar */
var sd=d.getElementById('nb-side');
if(sd){
 if(sd.getAttribute('data-variant')==='spmb'){
  sd.innerHTML='<div class="card"><h2 style="margin:0 0 4px">Hubungi Panitia <span id="sp-label"></span></h2><p style="margin:0 0 12px;font-size:14px;color:#4A5B6B">'+esc(K.jam)+'. Klik untuk chat WhatsApp.</p><div id="sp-contacts"></div></div>'+
  '<nav class="card" aria-label="Menu cepat"><h2>Menu Cepat</h2><div class="ql">'+ql(QL.slice(0,NA?7:6))+'</div></nav><div class="info"><h2>Alamat pendaftaran</h2><p>'+esc(K.alamatDaftar)+'</p></div>';
 }else{
  sd.innerHTML='<a class="promo" href="spmb.html"><span class="pill">Telah Dibuka</span><b>'+esc(K.spmbJudul)+'</b><span class="s">'+esc(K.spmbRingkas)+'</span><span class="g">Lihat info pendaftaran →</span></a>'+
  '<nav class="card" aria-label="Menu cepat"><h2>Menu Cepat</h2><div class="ql">'+ql(QL,'<a href="spmb.html" class="on">'+esc(K.spmbJudul)+'</a>')+'</div></nav>'+
  '<div class="card"><h2 style="margin:0 0 4px">Hubungi Panitia</h2><p style="margin:0 0 12px;font-size:14px;color:#4A5B6B">'+esc(K.jam)+'. Klik untuk chat WhatsApp.</p>'+contacts(['rqa','tqa'])+'</div>'+
  '<div class="info"><h2>Ikuti Kami</h2><p>'+esc(K.sosialTeks)+'</p></div>';
 }
}
d.querySelectorAll('[data-k]').forEach(function(e){var v=K[e.getAttribute('data-k')];if(v)e.textContent=v});

/* footer */
var full=P==='beranda',F=mk('<footer class="ftr'+(full?' full':'')+'"><div class="ftr-in"><div class="who"><img src="img/logo.png" alt=""><div><b>'+esc(K.nama)+'</b><p>'+esc(K.alamat)+'</p></div></div>'+
 (full?'<div class="col"><h4>Menu</h4><a href="index.html#tentang">Tentang</a><a href="index.html#visi">Visi &amp; Misi</a><a href="index.html#jenjang">Jenjang Pendidikan</a><a href="berita.html">Berita</a>'+(NA?'<a href="artikel.html">Artikel</a>':'')+'<a href="galeri.html">Galeri</a><a href="spmb.html">'+esc(K.spmbJudul)+'</a><a href="index.html#kontak">Kontak</a></div>':'<a class="back" href="index.html">← Kembali ke beranda</a>')+
 '</div><div class="copy"><p>© '+new Date().getFullYear()+' Yayasan '+esc(K.nama)+'. Semua hak dilindungi.</p></div></footer>');
d.body.appendChild(F.firstChild);

/* dock HP + chat + menu samping */
var box=d.createElement('div');d.body.appendChild(box);var st={more:false,chat:false,ans:-1};
var act={beranda:'home',berita:'berita',spmb:'spmb'}[P]||'';
function col(k){return act===k?'#0B6FB8':'#4A5B6B'}
function dock(){
 var h='<nav class="dock-nav" aria-label="Navigasi bawah"><a href="index.html" style="color:'+col('home')+'">'+SVG(IC.home)+'<span class="t">Home</span></a>'+
 '<a href="berita.html" style="color:'+col('berita')+'">'+SVG(IC.news)+'<span class="t">Berita</span></a>'+
 '<a href="spmb.html" aria-label="SPMB" style="color:'+(act==='spmb'?'#0B6FB8':'#12202E')+'"><span class="cap">'+SVG(IC.cap,26,2.2)+'</span><span class="t">SPMB</span></a>'+
 '<button type="button" data-a="more" aria-label="Menu lainnya" aria-expanded="'+st.more+'"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg><span class="t">More</span></button></nav>'+
 '<button class="dock-chat" type="button" data-a="chat" aria-label="Tanya info SPMB" aria-expanded="'+st.chat+'">'+SVG(IC.chat,28)+'<i>Tanya</i></button>';
 if(st.chat){var Q=K.tanya||[];h+='<section class="dock-panel" aria-label="Tanya info SPMB"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px"><div><h2>Tanya Info SPMB</h2><p class="s">Jawaban otomatis dari brosur SPMB. Pilih pertanyaan:</p></div><button type="button" class="xbtn" data-a="chat" aria-label="Tutup">'+SVG(IC.x,20,2.4)+'</button></div>'+
  '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">'+Q.map(function(x,i){return '<button type="button" class="qb" data-a="ans" data-i="'+i+'">'+esc(x.q)+'</button>'}).join('')+'</div>'+
  (st.ans>=0&&Q[st.ans]?'<div class="ans"><b>'+esc(Q[st.ans].q)+'</b><p>'+esc(Q[st.ans].a)+'</p><a href="spmb.html" style="display:inline-flex;align-items:center;min-height:44px;font-weight:800;text-decoration:none">Buka halaman SPMB →</a></div>':'')+'</section>'}
 if(st.more)h+='<button type="button" class="ovl" data-a="close" aria-label="Tutup menu"></button><aside class="drawer" aria-label="Menu"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px"><h2 style="margin:0;font-size:20px;font-weight:800;color:#073B66">Menu</h2><button type="button" class="xbtn" data-a="close" aria-label="Tutup menu">'+SVG(IC.x,20,2.4)+'</button></div>'+
  '<a class="promo" href="spmb.html" style="padding:16px 18px;margin-bottom:12px;border-radius:14px"><span style="display:block;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase">Telah Dibuka</span><span style="display:block;font-size:20px;font-weight:800">'+esc(K.spmbJudul)+'</span><span style="display:block;font-size:14px">'+esc(K.spmbMenu)+'</span></a>'+
  '<div class="ql">'+ql(QL.concat([['Kontak','index.html#kontak']]))+'</div><h3 style="margin:20px 0 4px;font-size:16px;font-weight:800;color:#073B66">Hubungi Panitia</h3><p style="margin:0 0 8px;font-size:13px;color:#4A5B6B">'+esc(K.jam)+'</p>'+
  (K.panitia||[]).filter(function(p){return p.jenjang==='rqa'||p.jenjang==='tqa'}).map(function(p){return '<a class="wa" href="'+wa(p)+'">'+esc(p.label)+' · '+esc(p.nama)+'</a>'}).join('')+'</aside>';
 box.innerHTML=h+'<div class="dock-spacer"></div>'}
box.addEventListener('click',function(e){var t=e.target.closest('[data-a]');if(!t)return;var a=t.getAttribute('data-a');
 if(a==='more')st={more:!st.more,chat:false,ans:-1};else if(a==='chat')st={more:false,chat:!st.chat,ans:-1};else if(a==='close')st.more=false;else if(a==='ans')st.ans=+t.getAttribute('data-i');dock()});
dock();

/* salam pembuka (khusus beranda) */
if(P==='beranda'){
 var entered=false;try{entered=sessionStorage.getItem('nb_salam')==='1'}catch(e){}
 var sal=d.createElement('div');d.body.appendChild(sal);
 function play(){try{var a=new Audio('audio/salam.mp4'),p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
 function remember(){try{sessionStorage.setItem('nb_salam','1')}catch(e){}}
 function salam(){sal.innerHTML=entered?'<button class="salam-btn" type="button" aria-label="Putar ulang salam" data-s="play">'+SVG(IC.spk)+'</button>':
  '<div role="dialog" aria-modal="true" aria-label="Selamat datang" style="position:fixed;left:0;right:0;top:0;bottom:0;z-index:65;background:#073B66;display:flex;align-items:center;justify-content:center;padding:160px 24px 24px;box-sizing:border-box;overflow:auto"><div style="max-width:460px;width:100%;text-align:center;color:#fff">'+
  '<img src="img/logo.png" alt="Logo Yayasan '+esc(K.nama)+'" style="width:140px;height:140px;object-fit:contain"><p lang="ar" dir="rtl" style="margin:12px 0 4px;font-family:\'Amiri\',serif;font-size:38px;line-height:1.5;color:#F6B21A">السلام عليكم ورحمة الله وبركاته</p>'+
  '<h1 style="margin:0 0 10px;font-size:clamp(26px,6vw,34px);line-height:1.2;font-weight:800">Assalamu\'alaikum</h1><p style="margin:0 0 28px;font-size:17px;color:#DCEBF7">Selamat datang di '+esc(K.nama)+', '+esc(K.lokasi)+'</p>'+
  '<button type="button" data-s="in" style="display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 40px;border:0;border-radius:14px;background:#F6B21A;color:#12202E;font-family:inherit;font-size:18px;font-weight:800;cursor:pointer">'+SVG(IC.spk.split('<path d="M18')[0],24,2.2)+'Masuk</button>'+
  '<p style="margin:14px 0 4px;font-size:13px;color:#9BD3F5">Ketuk "Masuk" untuk mendengar salam</p><button type="button" data-s="silent" style="min-height:44px;padding:0 16px;border:0;background:transparent;color:#DCEBF7;font-family:inherit;font-size:15px;font-weight:600;text-decoration:underline;cursor:pointer">Masuk tanpa suara</button></div></div>'}
 sal.addEventListener('click',function(e){var t=e.target.closest('[data-s]');if(!t)return;var s=t.getAttribute('data-s');
  if(s==='play'){play();return}if(s==='in')play();remember();entered=true;salam()});
 salam();
 function fit(){var dlg=sal.querySelector('[role=dialog]'),hd=d.querySelector('.hdr');if(dlg&&hd)dlg.style.paddingTop=(hd.offsetTop+hd.offsetHeight+20)+'px'}
 fit();addEventListener('resize',fit);addEventListener('load',fit);
 function dismiss(){if(entered)return;remember();entered=true;salam()}
 d.addEventListener('keydown',function(e){if(e.key==='Escape')dismiss()});
 d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.hdr a'))dismiss()});
}
})();
/* URL bersih: tanpa .html dan tanpa index (hanya di domain yrpnurulbayan.my.id) */
(function(){
if(!/(^|\.)yrpnurulbayan\.my\.id$/.test(location.hostname))return;
function clean(u){
 if(!u||/^([a-z][a-z0-9+.\-]*:|\/|#)/i.test(u))return u;
 var m=u.match(/^(?:\.\/)?([a-z0-9_\-]+)\.html(?=$|[?#])(.*)$/i);
 if(!m)return u;
 return (m[1].toLowerCase()==='index'?'./':m[1])+m[2];
}
function fix(){var l=document.querySelectorAll('a[href]');for(var i=0;i<l.length;i++){var v=l[i].getAttribute('href'),n=clean(v);if(n!==v)l[i].setAttribute('href',n)}}
fix();
var t=0;try{new MutationObserver(function(){if(t)return;t=requestAnimationFrame(function(){t=0;fix()})}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
var p=location.pathname,np=p.replace(/\/index\.html$/,'/').replace(/\.html$/,'');
if(np!==p){try{history.replaceState(null,'',np+location.search+location.hash)}catch(e){}}
try{var c=document.querySelector('link[rel="canonical"]')||document.head.appendChild(document.createElement('link'));c.rel='canonical';c.href='https://yrpnurulbayan.my.id'+np}catch(e){}
})();
