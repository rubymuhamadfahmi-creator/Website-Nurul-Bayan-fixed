/* Membangun banner, menu, sidebar, footer, menu bawah (HP), chat SPMB & salam.
   Isi diambil dari js/konten.js. Tidak perlu diedit. */
(function(){
/* alamat bersih: hilangkan .html di bilah alamat */
try{var pp=location.pathname;if(/\.html$/.test(pp)&&pp!=='/404.html'&&pp.indexOf('/admin/')<0){history.replaceState(null,'',pp.replace(/(^|\/)index\.html$/,'$1').replace(/\.html$/,'')+location.search+location.hash)}}catch(e){}
var d=document,K=window.NBI_KONTEN||{},P=d.body.getAttribute('data-page')||'',NA=(window.NBI_ARTIKEL||[]).length;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mk(html){var t=d.createElement('div');t.innerHTML=html;return t}
var SVG=function(p,w,x){return '<svg width="'+(w||24)+'" height="'+(w||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(x||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
var IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',news:'<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M8 9h5M8 13h5"/>',
 cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 spk:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>'};
var NAV=[['Beranda','/','beranda'],['Tentang','/#tentang'],['Struktur','/struktur','struktur'],['Visi & Misi','/#visi'],['Jenjang Pendidikan','/#jenjang'],['Berita','/berita','berita']];
if(NA)NAV.push(['Artikel','/artikel','artikel']);NAV.push(['Galeri','/galeri','galeri'],['Kontak','/#kontak']);
var QL=[['Beranda','/','beranda'],['Tentang Lembaga','/#tentang'],['Struktur Organisasi','/struktur','struktur'],['Visi & Misi','/#visi'],['Jenjang Pendidikan','/#jenjang'],['Berita','/berita','berita']];
if(NA)QL.push(['Artikel','/artikel','artikel']);QL.push(['Galeri','/galeri','galeri']);
function ql(list,extra){return list.map(function(x){return '<a href="'+x[1]+'"'+(x[2]===P?' class="on"':'')+'>'+esc(x[0])+'</a>'}).join('')+(extra||'')}
function wa(p){return p.wa?'https://wa.me/'+p.wa:'#'}
function contacts(js){return js.map(function(l){var ps=(K.panitia||[]).filter(function(p){return p.jenjang===l}),n=ps.length?ps[0].label:l;
 return '<p class="lab">'+esc(n)+'</p>'+ps.map(function(p){return '<a class="wa" href="'+wa(p)+'">'+esc(p.nama)+' · '+esc(p.hp)+'</a>'}).join('')}).join('')}

/* banner + header */
var top=mk('<a class="banner" href="/spmb">'+esc(P==='spmb'?K.bannerSpmb:K.banner)+'</a>'+
'<header class="hdr"><div class="hdr-in"><a class="brand" href="/"><img src="/img/logo.png" alt="Logo Yayasan '+esc(K.nama)+'"><span><b>'+esc(K.nama)+'</b><small>'+esc(K.lokasi)+'</small></span></a>'+
'<nav class="menu deskonly" aria-label="Menu utama">'+NAV.map(function(x){return '<a href="'+x[1]+'"'+(x[2]===P?' class="on" aria-current="page"':'')+'>'+esc(x[0])+'</a>'}).join('')+'<a class="cta'+(P==='spmb'?' on':'')+'" href="/spmb">SPMB</a></nav></div></header>');
while(top.lastChild)d.body.insertBefore(top.lastChild,d.body.firstChild);

/* sidebar */
var sd=d.getElementById('nb-side');
if(sd){
 if(sd.getAttribute('data-variant')==='spmb'){
  sd.innerHTML='<div class="card"><h2 style="margin:0 0 4px">Hubungi Panitia <span id="sp-label"></span></h2><p style="margin:0 0 12px;font-size:14px;color:#4A5B6B">'+esc(K.jam)+'. Klik untuk chat WhatsApp.</p><div id="sp-contacts"></div></div>'+
  '<nav class="card" aria-label="Menu cepat"><h2>Menu Cepat</h2><div class="ql">'+ql(QL.slice(0,NA?7:6))+'</div></nav><div class="info"><h2>Alamat pendaftaran</h2><p>'+esc(K.alamatDaftar)+'</p></div>';
 }else{
  sd.innerHTML='<a class="promo" href="/spmb"><span class="pill">Telah Dibuka</span><b>'+esc(K.spmbJudul)+'</b><span class="s">'+esc(K.spmbRingkas)+'</span><span class="g">Lihat info pendaftaran →</span></a>'+
  '<nav class="card" aria-label="Menu cepat"><h2>Menu Cepat</h2><div class="ql">'+ql(QL,'<a href="/spmb" class="on">'+esc(K.spmbJudul)+'</a>')+'</div></nav>'+
  '<div class="card"><h2 style="margin:0 0 4px">Hubungi Panitia</h2><p style="margin:0 0 12px;font-size:14px;color:#4A5B6B">'+esc(K.jam)+'. Klik untuk chat WhatsApp.</p>'+contacts(['rqa','tqa'])+'</div>'+
  '<div class="info"><h2>Ikuti Kami</h2><p>'+esc(K.sosialTeks)+'</p></div>';
 }
}
d.querySelectorAll('[data-k]').forEach(function(e){var v=K[e.getAttribute('data-k')];if(v)e.textContent=v});

/* Ikon sosial media: Font Awesome Free (CC BY 4.0, fontawesome.com) */
var SOC={"Facebook":{vb:"0 0 320 512",d:"M80 299.3l0 212.7 116 0 0-212.7 86.5 0 18-97.8-104.5 0 0-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 .4 37 1.2l0-88.7C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4l0 42.1-66 0 0 97.8 66 0z",c:"#3B5998"},
"Instagram":{vb:"0 0 448 512",d:"M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",c:"#E4146F"},
"YouTube":{vb:"0 0 576 512",d:"M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z",c:"#D61F26"},
"TikTok":{vb:"0 0 448 512",d:"M448.5 209.9c-44 .1-87-13.6-122.8-39.2l0 178.7c0 33.1-10.1 65.4-29 92.6s-45.6 48-76.6 59.6-64.8 13.5-96.9 5.3-60.9-25.9-82.7-50.8-35.3-56-39-88.9 2.9-66.1 18.6-95.2 40-52.7 69.6-67.7 62.9-20.5 95.7-16l0 89.9c-15-4.7-31.1-4.6-46 .4s-27.9 14.6-37 27.3-14 28.1-13.9 43.9 5.2 31 14.5 43.7 22.4 22.1 37.4 26.9 31.1 4.8 46-.1 28-14.4 37.2-27.1 14.2-28.1 14.2-43.8l0-349.4 88 0c-.1 7.4 .6 14.9 1.9 22.2 3.1 16.3 9.4 31.9 18.7 45.7s21.3 25.6 35.2 34.6c19.9 13.1 43.2 20.1 67 20.1l0 87.4z",c:"#5E6670"},
"Threads":{vb:"0 0 448 512",d:"M340.8 238c-.6-69.6-38.3-111.5-102-111.5-42.5 0-78.3 19.2-97.1 49.9l41.2 28.7c10.7-16.8 25.4-30.8 52.4-30.8 30.5 0 46.3 17 50.8 48.5-14.7-2.3-29.5-3.5-44.6-3.5-82.4 0-121.1 37.3-121.1 86.6s38.8 79.7 95.9 79.7c62.7 0 100.1-42.2 115.4-94.5 15.9 7.2 26.9 24 26.9 49.3 0 67.6-78 104.5-144.1 104.5-97.5 0-161.3-64-161.3-168.2 0-127.6 84.3-209.4 197.6-209.4 76 0 113.6 33.4 139.2 78.1L432 115.9c-27.8-58-89.9-99.5-183.1-99.5-148.5 0-249.5 105.4-249.5 258.2 0 139.8 98.9 220.9 216.7 220.9 97.4 0 195.8-56.8 195.8-154 0-50.8-29.2-84.5-71.2-103.5zM214.4 334.9c-21.5 0-40.4-10.2-40.4-29 0-29.6 36.4-38.6 72-38.6 13.5 0 26.8 .9 38.5 3.5-8.4 38.5-33.4 64.2-70 64.2l0 0z",c:"#1F2937"},
"X":{vb:"0 0 448 512",d:"M357.2 48L427.8 48 273.6 224.2 455 464 313 464 201.7 318.6 74.5 464 3.8 464 168.7 275.5-5.2 48 140.4 48 240.9 180.9 357.2 48zM332.4 421.8l39.1 0-252.4-333.8-42 0 255.3 333.8z",c:"#1DA1F2"}};
function socHtml(){var L=K.sosial||[],o='';for(var i=0;i<L.length;i++){var s=SOC[L[i].n];if(!s||!/^https?:\/\//.test(L[i].u||''))continue;
 o+='<a class="soc" href="'+esc(L[i].u)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(L[i].n)+' Rumah Pendidikan Nurul Bayan" title="'+esc(L[i].n)+'" style="background:'+s.c+'"><svg viewBox="'+s.vb+'" width="20" height="20" aria-hidden="true" focusable="false"><path fill="#fff" d="'+s.d+'"/></svg></a>'}return o}
function petaHtml(){var u=K.petaEmbed||('https://maps.google.com/maps?q='+encodeURIComponent(K.petaCari||K.alamat||'')+'&z=16&output=embed');
 return '<iframe title="Peta lokasi '+esc(K.nama||'')+'" src="'+esc(u)+'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>'}

/* footer */
var full=P==='beranda',F=mk('<footer class="ftr'+(full?' full':'')+'"><div class="ftr-in"><div class="who"><img src="/img/logo.png" alt=""><div><b>'+esc(K.nama)+'</b><p>'+esc(K.alamat)+'</p></div></div>'+(socHtml()?'<div class="col sos"><h4>Ikuti Kami</h4><div class="socs">'+socHtml()+'</div></div>':'')+
 (full?'<div class="col"><h4>Menu</h4><a href="/#tentang">Tentang</a><a href="/#visi">Visi &amp; Misi</a><a href="/#jenjang">Jenjang Pendidikan</a><a href="/berita">Berita</a>'+(NA?'<a href="/artikel">Artikel</a>':'')+'<a href="/galeri">Galeri</a><a href="/spmb">'+esc(K.spmbJudul)+'</a><a href="/#kontak">Kontak</a></div>':'<a class="back" href="/">← Kembali ke beranda</a>')+
 '</div><div class="copy"><p>© '+new Date().getFullYear()+' Yayasan '+esc(K.nama)+'. Semua hak dilindungi.</p></div></footer>');
d.body.appendChild(F.firstChild);
var pe=d.getElementById('peta');if(pe)pe.innerHTML=petaHtml();var sk=d.getElementById('sosial-kontak');if(sk)sk.innerHTML=socHtml();

/* dock HP + chat + menu samping */
var box=d.createElement('div');d.body.appendChild(box);var st={more:false,chat:false,ans:-1};
var act={beranda:'home',berita:'berita',spmb:'spmb'}[P]||'';
function col(k){return act===k?'#0B6FB8':'#4A5B6B'}
function dock(){
 var h='<nav class="dock-nav" aria-label="Navigasi bawah"><a href="/" style="color:'+col('home')+'">'+SVG(IC.home)+'<span class="t">Home</span></a>'+
 '<a href="/berita" style="color:'+col('berita')+'">'+SVG(IC.news)+'<span class="t">Berita</span></a>'+
 '<a href="/spmb" aria-label="SPMB" style="color:'+(act==='spmb'?'#0B6FB8':'#12202E')+'"><span class="cap">'+SVG(IC.cap,26,2.2)+'</span><span class="t">SPMB</span></a>'+
 '<button type="button" data-a="more" aria-label="Menu lainnya" aria-expanded="'+st.more+'"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg><span class="t">More</span></button></nav>'+
 '<button class="dock-chat" type="button" data-a="chat" aria-label="Tanya info SPMB" aria-expanded="'+st.chat+'">'+SVG(IC.chat,28)+'<i>Tanya</i></button>';
 if(st.chat){var Q=K.tanya||[];h+='<section class="dock-panel" aria-label="Tanya info SPMB"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px"><div><h2>Tanya Info SPMB</h2><p class="s">Jawaban otomatis dari brosur SPMB. Pilih pertanyaan:</p></div><button type="button" class="xbtn" data-a="chat" aria-label="Tutup">'+SVG(IC.x,20,2.4)+'</button></div>'+
  '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">'+Q.map(function(x,i){return '<button type="button" class="qb" data-a="ans" data-i="'+i+'">'+esc(x.q)+'</button>'}).join('')+'</div>'+
  (st.ans>=0&&Q[st.ans]?'<div class="ans"><b>'+esc(Q[st.ans].q)+'</b><p>'+esc(Q[st.ans].a)+'</p><a href="/spmb" style="display:inline-flex;align-items:center;min-height:44px;font-weight:800;text-decoration:none">Buka halaman SPMB →</a></div>':'')+'</section>'}
 if(st.more)h+='<button type="button" class="ovl" data-a="close" aria-label="Tutup menu"></button><aside class="drawer" aria-label="Menu"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px"><h2 style="margin:0;font-size:20px;font-weight:800;color:#073B66">Menu</h2><button type="button" class="xbtn" data-a="close" aria-label="Tutup menu">'+SVG(IC.x,20,2.4)+'</button></div>'+
  '<a class="promo" href="/spmb" style="padding:16px 18px;margin-bottom:12px;border-radius:14px"><span style="display:block;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase">Telah Dibuka</span><span style="display:block;font-size:20px;font-weight:800">'+esc(K.spmbJudul)+'</span><span style="display:block;font-size:14px">'+esc(K.spmbMenu)+'</span></a>'+
  '<div class="ql">'+ql(QL.concat([['Kontak','/#kontak']]))+'</div><h3 style="margin:20px 0 4px;font-size:16px;font-weight:800;color:#073B66">Hubungi Panitia</h3><p style="margin:0 0 8px;font-size:13px;color:#4A5B6B">'+esc(K.jam)+'</p>'+
  (K.panitia||[]).filter(function(p){return p.jenjang==='rqa'||p.jenjang==='tqa'}).map(function(p){return '<a class="wa" href="'+wa(p)+'">'+esc(p.label)+' · '+esc(p.nama)+'</a>'}).join('')+'</aside>';
 box.innerHTML=h+'<div class="dock-spacer"></div>'}
box.addEventListener('click',function(e){var t=e.target.closest('[data-a]');if(!t)return;var a=t.getAttribute('data-a');
 if(a==='more')st={more:!st.more,chat:false,ans:-1};else if(a==='chat')st={more:false,chat:!st.chat,ans:-1};else if(a==='close')st.more=false;else if(a==='ans')st.ans=+t.getAttribute('data-i');dock()});
dock();
/* efek riak saat disentuh */
box.addEventListener('pointerdown',function(e){var t=e.target.closest('.dock-nav a,.dock-nav button,.dock-chat');if(!t)return;
 var r=t.getBoundingClientRect(),sz=Math.max(r.width,r.height)*1.6,s=d.createElement('span');s.className='rip';
 s.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+(e.clientX-r.left-sz/2)+'px;top:'+(e.clientY-r.top-sz/2)+'px';
 if(t.classList.contains('dock-chat'))return;
 t.appendChild(s);setTimeout(function(){s.remove()},600)});

/* salam pembuka (khusus beranda) */
if(P==='beranda'){
 var entered=false;try{entered=sessionStorage.getItem('nb_salam')==='1'}catch(e){}
 var sal=d.createElement('div');d.body.appendChild(sal);
 function play(){try{var a=new Audio('audio/salam.mp4'),p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
 function remember(){try{sessionStorage.setItem('nb_salam','1')}catch(e){}}
 function salam(){sal.innerHTML=entered?'<button class="salam-btn" type="button" aria-label="Putar ulang salam" data-s="play">'+SVG(IC.spk)+'</button>':
  '<div role="dialog" aria-modal="true" aria-label="Selamat datang" style="position:fixed;left:0;right:0;top:0;bottom:0;z-index:65;background:#073B66;display:flex;align-items:center;justify-content:center;padding:160px 24px 24px;box-sizing:border-box;overflow:auto"><div style="max-width:460px;width:100%;text-align:center;color:#fff">'+
  '<img src="/img/logo.png" alt="Logo Yayasan '+esc(K.nama)+'" style="width:140px;height:140px;object-fit:contain"><p lang="ar" dir="rtl" style="margin:12px 0 4px;font-family:\'Amiri\',serif;font-size:38px;line-height:1.5;color:#F6B21A">السلام عليكم ورحمة الله وبركاته</p>'+
  '<h1 style="margin:0 0 10px;font-size:clamp(26px,6vw,34px);line-height:1.2;font-weight:800">Assalamu\'alaikum</h1><p style="margin:0 0 28px;font-size:17px;color:#DCEBF7">Selamat datang di '+esc(K.nama)+', '+esc(K.lokasi)+'</p>'+
  '<button type="button" data-s="in" style="display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 40px;border:0;border-radius:14px;background:#F6B21A;color:#12202E;font-family:inherit;font-size:18px;font-weight:800;cursor:pointer">'+SVG(IC.spk.split('<path d="M18')[0],24,2.2)+'Masuk</button>'+
  '<p style="margin:14px 0 4px;font-size:13px;color:#9BD3F5">Ketuk "Masuk" untuk mendengar salam</p><button type="button" data-s="silent" style="min-height:44px;padding:0 16px;border:0;background:transparent;color:#DCEBF7;font-family:inherit;font-size:15px;font-weight:600;text-decoration:underline;cursor:pointer">Masuk tanpa suara</button></div></div>'}
 sal.addEventListener('click',function(e){var t=e.target.closest('[data-s]');if(!t)return;var s=t.getAttribute('data-s');
  if(s==='play'){play();return}if(s==='in')play();remember();entered=true;salam()});
 salam();
 /* beri jarak otomatis di bawah banner + header agar logo sambutan tidak tertutup */
 function fit(){var dlg=sal.querySelector('[role=dialog]'),hd=d.querySelector('.hdr');if(dlg&&hd)dlg.style.paddingTop=(hd.offsetTop+hd.offsetHeight+20)+'px'}
 fit();addEventListener('resize',fit);addEventListener('load',fit);
 function dismiss(){if(entered)return;remember();entered=true;salam()}
 d.addEventListener('keydown',function(e){if(e.key==='Escape')dismiss()});
 d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.hdr a'))dismiss()});
}
})();
