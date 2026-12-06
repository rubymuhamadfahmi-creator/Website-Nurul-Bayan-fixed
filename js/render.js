/* Menampilkan Berita, Artikel, Galeri, dan SPMB dari file data (js/berita.js, artikel.js, galeri.js, konten.js).
   Tidak perlu diedit. */
(function(){
var d=document,K=window.NBI_KONTEN||{},P=d.body.getAttribute('data-page')||'';
function $(id){return d.getElementById(id)}
function safeUrl(u){return /^(https?:\/\/|img\/|video\/|artikel-pdf\/|\.\/)/.test(u||'')?u:''}
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function slug(s){return String(s||'').toLowerCase().replace(/[’'`"]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'artikel'}
function isArabic(s){var a=(s.match(/[\u0600-\u06FF]/g)||[]).length,l=(s.match(/[A-Za-z\u0600-\u06FF]/g)||[]).length;return l>0&&a/l>.6}
function plain(t){return String(t||'').replace(/^#{1,3}\s+/gm,'').replace(/^[-*>]\s+/gm,'').replace(/^\d+\.\s+/gm,'').replace(/\*\*|\*/g,'').replace(/^---$/gm,'').replace(/\s+/g,' ').trim()}
function fmtDate(s){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');if(!m)return '';var dt=new Date(+m[1],+m[2]-1,+m[3]);try{return dt.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}catch(e){return s}}
function words(t){var p=plain(t);return p?p.split(' ').length:0}
function minutes(a){var w=words(a.isi);return w?Math.max(1,Math.round(w/200)):0}
function excerpt(a){if(a.ringkasan)return a.ringkasan;var p=plain(a.isi);return p.length>170?p.slice(0,167).replace(/\s+\S*$/,'')+'…':p}
function inline(parent,txt){var re=/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g,last=0,m;
 while((m=re.exec(txt))){if(m.index>last)parent.appendChild(d.createTextNode(txt.slice(last,m.index)));
  var t=m[0];parent.appendChild(t.charAt(1)==='*'?el('strong',null,t.slice(2,-2)):el('em',null,t.slice(1,-1)));last=m.index+t.length}
 if(last<txt.length)parent.appendChild(d.createTextNode(txt.slice(last)))}
function renderBody(box,text){box.textContent='';
 String(text||'').replace(/\r/g,'').split(/\n\s*\n/).forEach(function(b){b=b.replace(/^\s+|\s+$/g,'');if(!b)return;var L=b.split('\n'),n;
  if(/^---+$/.test(b)){box.appendChild(el('hr'));return}
  if(/^###\s+/.test(b)){n=el('h3');inline(n,b.replace(/^###\s+/,''));box.appendChild(n);return}
  if(/^##\s+/.test(b)){n=el('h2');inline(n,b.replace(/^##\s+/,''));box.appendChild(n);return}
  if(L.every(function(l){return /^[-*•]\s+/.test(l)})){n=el('ul');L.forEach(function(l){var li=el('li');inline(li,l.replace(/^[-*•]\s+/,''));n.appendChild(li)});box.appendChild(n);return}
  if(L.every(function(l){return /^\d+[.)]\s+/.test(l)})){n=el('ol');L.forEach(function(l){var li=el('li');inline(li,l.replace(/^\d+[.)]\s+/,''));n.appendChild(li)});box.appendChild(n);return}
  if(/^>\s?/.test(b)){n=el('blockquote');inline(n,L.map(function(l){return l.replace(/^>\s?/,'')}).join(' '));box.appendChild(n);return}
  n=el('p');if(isArabic(b)){n.className='ar';n.setAttribute('dir','rtl');n.setAttribute('lang','ar')}inline(n,b);box.appendChild(n)})}

window.NBI_ART={renderBody:renderBody,slug:slug,plain:plain,isArabic:isArabic};

function prep(list,needBody){return (list||[]).filter(function(a){return a&&a.judul&&(!needBody||a.isi||safeUrl(a.pdf))}).map(function(a){var o={};for(var k in a)o[k]=a[k];o.id=slug(a.id||a.judul);return o})
 .sort(function(x,y){return String(y.tanggal||'').localeCompare(String(x.tanggal||''))})}
var BER=prep(window.NBI_BERITA),ART=prep(window.NBI_ARTIKEL,true),GAL=(window.NBI_GALERI||[]).filter(function(g){return g&&(g.foto||g.video||g.link)});
var PH='img/placeholder.png';

/* kartu */
function card(a,base,sm){
 var c=el('a','nc'+(sm?' sm':''));c.href=base+'?id='+encodeURIComponent(a.id);
 var cv=el('div','cv'),g=safeUrl(a.gambar);if(g){var i=el('img');i.src=g;i.alt='';i.loading='lazy';i.onerror=function(){this.src=PH;};cv.appendChild(i)}else cv.appendChild(el('span',null,'[Foto]'));
 if(safeUrl(a.pdf))cv.appendChild(el('span','bdg','PDF'));c.appendChild(cv);
 var b=el('div','bd');if(a.kategori)b.appendChild(el('p','ct',a.kategori));b.appendChild(el('h3',null,a.judul));
 var ex=excerpt(a);if(ex&&!sm)b.appendChild(el('p','ex',ex));
 var m=[fmtDate(a.tanggal),minutes(a)&&base==='artikel.html'?minutes(a)+' menit baca':''].filter(Boolean).join(' · ');if(m)b.appendChild(el('p','dt',m));
 c.appendChild(b);return c}
function phCard(cat,sm){var c=el('article','nc'+(sm?' sm':''));c.appendChild(el('div','cv','[Foto berita]'));var b=el('div','bd');b.appendChild(el('p','ct',cat));b.appendChild(el('h3',null,'[Judul berita]'));
 if(!sm)b.appendChild(el('p','ex','[Ringkasan berita dalam satu atau dua kalimat]'));b.appendChild(el('p','dt','[Tanggal]'));c.appendChild(b);return c}
function chips(box,cats,cur,count,pick){box.textContent='';cats.forEach(function(c){var b=el('button','chip'+(c===cur?' on':''));b.type='button';b.setAttribute('aria-pressed',String(c===cur));b.appendChild(d.createTextNode(c));
 if(count)b.appendChild(el('em',null,String(count(c))));b.onclick=function(){pick(c)};box.appendChild(b)})}
function meta(t,desc){d.title=t+' — '+(K.nama||'');var m=d.querySelector('meta[name=description]');if(m&&desc)m.setAttribute('content',desc);var o=d.querySelector('meta[property="og:title"]');if(o)o.setAttribute('content',t)}

/* halaman baca (berita & artikel) */
function reader(a,base){
 $('lst').hidden=true;
 var side = d.getElementById('nb-side');
 if(side) side.hidden = true; // Sembunyikan sidebar saat mode baca

 var root=$('rd');root.hidden=false;root.textContent='';meta(a.judul,excerpt(a));
 var art=el('article','rd'),url=location.origin+location.pathname+'?id='+encodeURIComponent(a.id);
 if(a.kategori)art.appendChild(el('p','kt',a.kategori));art.appendChild(el('h2','t',a.judul));
 var mt=el('div','meta');[a.penulis?'Oleh '+a.penulis:'',fmtDate(a.tanggal),base==='artikel.html'&&minutes(a)?minutes(a)+' menit baca':''].forEach(function(t){if(t)mt.appendChild(el('span',null,t))});art.appendChild(mt);
 var g=safeUrl(a.gambar);if(g){var f=el('figure'),im=el('img');im.src=g;im.alt='';im.onerror=function(){this.src=PH;};f.appendChild(im);art.appendChild(f)}
 var body=el('div','art-text');
 if(a.isi){var bar=el('div','bar'),SZ=[.98,1.05,1.12,1.25,1.4],s=2;
  function ap(){body.style.setProperty('--afs',SZ[s])}
  [['A−',function(){if(s>0){s--;ap()}}],['A+',function(){if(s<SZ.length-1){s++;ap()}}],['Cetak',function(){window.print()}]].forEach(function(x){var b=el('button',null,x[0]);b.type='button';b.onclick=x[1];bar.appendChild(b)});
  art.appendChild(bar);renderBody(body,a.isi);ap();art.appendChild(body)}
 var fs=(a.foto||[]).map(safeUrl).filter(Boolean);if(fs.length){var gl=el('div','gal');fs.forEach(function(u){var i=el('img');i.src=u;i.alt=a.judul;i.loading='lazy';i.onerror=function(){this.style.display='none'};gl.appendChild(i)});art.appendChild(gl)}
 var pf=safeUrl(a.pdf);if(pf){var pb=el('div','pdfbox');pb.appendChild(el('h3',null,a.isi?'Versi PDF':'Baca artikel (PDF)'));pb.appendChild(el('p',null,'Baca atau unduh dokumen aslinya.'));
  var fr=el('iframe');fr.src=pf+'#view=FitH';fr.title='PDF: '+a.judul;fr.loading='lazy';pb.appendChild(fr);var ac=el('div','acts'),o=el('a','btn p','Buka PDF');o.href=pf;o.target='_blank';o.rel='noopener';var dl=el('a','btn','Unduh PDF');dl.href=pf;dl.setAttribute('download','');ac.appendChild(o);ac.appendChild(dl);pb.appendChild(ac);art.appendChild(pb)}
 var sh=el('div','share');sh.appendChild(el('b',null,'Bermanfaat? Bagikan.'));var ac2=el('div','acts'),w=el('a','btn w','Bagikan ke WhatsApp');w.href='https://wa.me/?text='+encodeURIComponent(a.judul+'\n'+url);w.target='_blank';w.rel='noopener';
 var cp=el('button','btn','Salin tautan');cp.type='button';cp.onclick=function(){function ok(){cp.textContent='Tautan tersalin ✓';setTimeout(function(){cp.textContent='Salin tautan'},1800)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(ok,function(){});else{var t=el('textarea');t.value=url;d.body.appendChild(t);t.select();try{d.execCommand('copy');ok()}catch(e){}d.body.removeChild(t)}};
 ac2.appendChild(w);ac2.appendChild(cp);sh.appendChild(ac2);art.appendChild(sh);
 var bk=el('a','back','← Semua '+(base==='artikel.html'?'artikel':'berita'));bk.href=base;art.appendChild(bk);root.appendChild(art);scrollTo(0,0)}
function qid(){try{return new URLSearchParams(location.search).get('id')}catch(e){return null}}

/* BERITA */
function pageBerita(){
 var cats=['Semua'].concat(K.kategoriBerita||[]);BER.forEach(function(a){if(a.kategori&&cats.indexOf(a.kategori)<0)cats.push(a.kategori)});
 var id=qid(),hit=id&&BER.filter(function(a){return a.id===slug(id)})[0];if(hit)return reader(hit,'berita.html');
 var cur='Semua',ch=$('chips'),gr=$('grid');
 var all=BER.length?BER:['Prestasi','Kegiatan Sekolah','Akademik','Info Pendidikan','Profil Lembaga','Prestasi','Kegiatan Sekolah','Akademik'].map(function(c){return {ph:1,kategori:c}});
 function paint(){chips(ch,cats,cur,function(c){return c==='Semua'?all.length:all.filter(function(x){return x.kategori===c}).length},function(c){cur=c;paint()});
  gr.textContent='';all.filter(function(x){return cur==='Semua'||x.kategori===cur}).forEach(function(a){gr.appendChild(a.ph?phCard(a.kategori):card(a,'berita.html'))})}
 paint()}
/* ARTIKEL */
function pageArtikel(){
 var id=qid(),hit=id&&ART.filter(function(a){return a.id===slug(id)})[0];if(hit)return reader(hit,'artikel.html');
 var cats=['Semua'];ART.forEach(function(a){if(a.kategori&&cats.indexOf(a.kategori)<0)cats.push(a.kategori)});
 var cur='Semua',ch=$('chips'),gr=$('grid'),q=$('q'),em=$('empty');
 if(!ART.length){$('tools').hidden=true;em.hidden=false;return}
 function paint(){var s=(q.value||'').toLowerCase().trim();if(cats.length>2)chips(ch,cats,cur,null,function(c){cur=c;paint()});else ch.hidden=true;gr.textContent='';var n=0;
  ART.forEach(function(a){if(cur!=='Semua'&&a.kategori!==cur)return;if(s&&(a.judul+' '+(a.kategori||'')+' '+(a.penulis||'')+' '+excerpt(a)+' '+plain(a.isi)).toLowerCase().indexOf(s)<0)return;gr.appendChild(card(a,'artikel.html'));n++});em.hidden=n>0;if(!n)em.textContent='Artikel tidak ditemukan. Coba kata kunci atau kategori lain.'}
 q.addEventListener('input',paint);paint()}
/* GALERI */
function pageGaleri(){
 var cats=['Semua'].concat(K.kategoriGaleri||[]);GAL.forEach(function(g){if(g.kat&&cats.indexOf(g.kat)<0)cats.push(g.kat)});
 var cur='Semua',ch=$('chips'),fo=$('fotos'),vi=$('videos'),FOTO_RINGKAS=4,VIDEO_RINGKAS=2,FOTO_HAL=12,VIDEO_HAL=6,nF=FOTO_HAL,nV=VIDEO_HAL;
 var PL='<svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#F6B21A"/><path d="M10 8l6 4-6 4z" fill="#073B66"/></svg>';
 function figur(g){var f=el('figure','gfig'),i=el('img');f.style.maxWidth='min(100%,340px)';i.src=g.foto;i.alt=g.caption||('Foto '+g.kat);i.loading='lazy';i.onerror=function(){this.src=PH;};f.appendChild(i);
  var c=el('figcaption');c.appendChild(el('b',null,g.kat||''));c.appendChild(el('span',null,g.caption||''));f.appendChild(c);return f}
 function vid(g){var w=el('div','gvid'),n;w.style.maxWidth='min(100%,480px)';
  if(g.video){n=el('video');n.controls=true;n.preload='metadata';n.src=g.video}else if(g.link){n=el('a','v');n.href=g.link;n.target='_blank';n.rel='noopener';n.innerHTML=PL+'<span>Tonton video</span>'}else{n=el('div','v');n.innerHTML=PL+'<span style="font-size:13px;color:#9BD3F5;font-weight:500">Video akan tampil di sini</span>'}
  w.appendChild(n);var p=el('p');p.appendChild(el('b',null,g.kat||''));p.appendChild(d.createTextNode(' '+(g.caption||'')));w.appendChild(p);return w}
 function tombol(teks,fn){var b=el('button',null,teks);b.type='button';b.onclick=fn;b.style.cssText='min-height:44px;padding:0 22px;border:2px solid #073B66;background:#fff;color:#073B66;border-radius:999px;font:700 15px inherit;font-family:inherit;cursor:pointer';return b}
 function baris(){var r=el('div');r.style.cssText='flex:1 1 100%;display:flex;flex-wrap:wrap;gap:16px';return r}
 function kepala(kat,n,fn){var h=el('div');h.style.cssText='flex:1 1 100%;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:4px';
  var t=el('h3',null,kat);t.style.cssText='margin:0;font-size:18px;font-weight:800;color:#073B66';h.appendChild(t);
  if(fn)h.appendChild(tombol('Lihat semua ('+n+') →',fn));return h}
 function ke(c){cur=c;nF=FOTO_HAL;nV=VIDEO_HAL;paint();var t=$('chips');if(t&&t.scrollIntoView)t.scrollIntoView({block:'start',behavior:'smooth'})}
 function paint(){chips(ch,cats,cur,null,function(c){cur=c;nF=FOTO_HAL;nV=VIDEO_HAL;paint()});fo.textContent='';vi.textContent='';
  var semua=cur==='Semua',sel=GAL.filter(function(g){return semua||g.kat===cur}),
   ph=sel.filter(function(g){return g.foto&&safeUrl(g.foto)}),
   vd=sel.filter(function(g){return g.video&&safeUrl(g.video)||g.link&&/^https:\/\//.test(g.link)}),
   pc=cats.slice(1).filter(function(c){return semua||c===cur});
  /* FOTO */
  if(!ph.length){pc.forEach(function(c){fo.appendChild(figur({kat:c,foto:PH,caption:'[Foto akan tampil di sini]'}))})}
  else if(semua){cats.slice(1).forEach(function(c){var it=ph.filter(function(g){return g.kat===c});if(!it.length)return;
    fo.appendChild(kepala(c,it.length,it.length>FOTO_RINGKAS?function(){ke(c)}:null));var r=baris();it.slice(0,FOTO_RINGKAS).forEach(function(g){r.appendChild(figur(g))});fo.appendChild(r)})}
  else{ph.slice(0,nF).forEach(function(g){fo.appendChild(figur(g))});
   if(ph.length>nF){var w=el('div');w.style.cssText='flex:1 1 100%;text-align:center';w.appendChild(tombol('Tampilkan lebih banyak ('+(ph.length-nF)+' lagi)',function(){nF+=FOTO_HAL;paint()}));fo.appendChild(w)}}
  /* VIDEO */
  if(!vd.length){pc.forEach(function(c){vi.appendChild(vid({kat:c,empty:1}))})}
  else if(semua){cats.slice(1).forEach(function(c){var it=vd.filter(function(g){return g.kat===c});if(!it.length)return;
    vi.appendChild(kepala(c,it.length,it.length>VIDEO_RINGKAS?function(){ke(c)}:null));var r=baris();it.slice(0,VIDEO_RINGKAS).forEach(function(g){r.appendChild(vid(g))});vi.appendChild(r)})}
  else{vd.slice(0,nV).forEach(function(g){vi.appendChild(vid(g))});
   if(vd.length>nV){var w2=el('div');w2.style.cssText='flex:1 1 100%;text-align:center';w2.appendChild(tombol('Tampilkan lebih banyak ('+(vd.length-nV)+' lagi)',function(){nV+=VIDEO_HAL;paint()}));vi.appendChild(w2)}}}
 paint()}
/* BERANDA */
function pageBeranda(){
 var hb=$('home-berita');(BER.length?BER.slice(0,3).map(function(a){return card(a,'berita.html',1)}):['Kegiatan','Prestasi','Info Pendidikan'].map(function(c){return phCard(c,1)})).forEach(function(c){hb.appendChild(c)});
 var ha=$('home-artikel');if(ART.length){$('artikel').hidden=false;ART.slice(0,3).forEach(function(a){ha.appendChild(card(a,'artikel.html',1))})}
 var hg=$('home-galeri'),ph=GAL.filter(function(g){return g.foto&&safeUrl(g.foto)}).slice(0,4);
 if(ph.length)ph.forEach(function(g){var i=el('img','hf');i.src=g.foto;i.alt=g.caption||('Foto '+g.kat);i.loading='lazy';i.onerror=function(){this.src=PH;};hg.appendChild(i)});else for(var n=0;n<4;n++)hg.appendChild(el('div','ph','[Foto kegiatan]'))}
/* SPMB */
function pageSpmb(){
 var T=[{id:'rqa',label:'RQA',sub:'Setingkat TK (TK IT)',c:'#F28A30',f:'#12202E'},{id:'tqa',label:'TQA',sub:'Setingkat SD/MI',c:'#F6B21A',f:'#12202E'},{id:'tmq',label:'TMQ',sub:'Boarding SMP & SMA',c:'#2E3192',f:'#FFFFFF'},{id:'tpq',label:'TPQ',sub:'Taman Pendidikan Al-Qur\u2019an',c:'#1E8A3A',f:'#FFFFFF'}];
 var cur='rqa',sub=0,tb=$('spmb-tabs'),sb=$('sub-tabs');
 function fromHash(){var h=String(location.hash||'').replace('#','');if(h==='tkit')h='rqa';if(T.some(function(t){return t.id===h}))cur=h}
 function btn(label,on,c,f,fn,st){var b=el('button',null);b.type='button';b.setAttribute('aria-pressed',String(on));b.style.cssText=st+';border:2px solid '+(on?c:'#C5D5E3')+';background:'+(on?c:'#fff')+';color:'+(on?f:'#12202E')+';font-family:inherit;cursor:pointer';b.onclick=fn;return b}
 function paint(){tb.textContent='';T.forEach(function(t){var b=btn('',t.id===cur,t.c,t.f,function(){cur=t.id;paint()},'flex:1 1 140px;min-height:64px;padding:10px 16px;border-radius:14px;text-align:left');
   var a=el('span',null,t.label);a.style.cssText='display:block;font-size:18px;font-weight:800';var s=el('span',null,t.sub);s.style.cssText='display:block;font-size:12px;font-weight:600';b.appendChild(a);b.appendChild(s);tb.appendChild(b)});
  d.querySelectorAll('[data-tab]').forEach(function(s){s.hidden=s.getAttribute('data-tab')!==cur});
  if(sb){sb.textContent='';(K.tpqSub||[]).forEach(function(x,i){var b=btn('',i===sub,'#1E8A3A','#FFFFFF',function(){sub=i;paint()},'min-height:48px;padding:0 20px;border-radius:999px;font-size:15px;font-weight:700');b.textContent=x;sb.appendChild(b)});var sl=$('sub-label');if(sl)sl.textContent=(K.tpqSub||[])[sub]||''}
  var lb=$('sp-label'),cl=$('sp-contacts');if(lb)lb.textContent=T.filter(function(t){return t.id===cur})[0].label;
  if(cl){cl.textContent='';(K.panitia||[]).filter(function(p){return p.jenjang===cur}).forEach(function(p){var a=el('a','wa2');a.href=p.wa?'https://wa.me/'+p.wa:'#';a.appendChild(el('b',null,p.nama));a.appendChild(el('small',null,p.peran+' · '+p.hp));cl.appendChild(a)})}}
 var KATJ={rqa:'RQA (TK IT)',tqa:'TQA',tmq:'TMQ',tpq:'TPQ'};
 d.querySelectorAll('[data-foto]').forEach(function(i){var j=i.getAttribute('data-foto'),n=+i.getAttribute('data-i'),u=((K.fotoJenjang||{})[j]||[])[n];
  /* kosong di konten.js → pakai foto galeri sesuai kategori jenjang (terbaru dulu) */
  if(!safeUrl(u)){var gf=GAL.filter(function(g){return g.spmb!==false&&g.kat===KATJ[j]&&g.foto&&safeUrl(g.foto)});u=gf[n]&&gf[n].foto}
  if(safeUrl(u)){i.src=safeUrl(u);} i.onerror=function(){this.src=PH;};});
 
 // PERBAIKAN: Mencegah link video kosong melompat ke atas
 d.querySelectorAll('[data-video]').forEach(function(a){
   var vj=a.getAttribute('data-video'),u=(K.videoJenjang||{})[vj];
   /* kosong di konten.js → pakai video/tautan dari Galeri sesuai kategori jenjang */
   if(!/^https?:\/\//.test(u||'')){var gv=GAL.filter(function(g){return g.spmb!==false&&g.kat===KATJ[vj]&&((g.link&&/^https?:\/\//.test(g.link))||(g.video&&safeUrl(g.video)))})[0];
     if(gv){u=(gv.link&&/^https?:\/\//.test(gv.link))?gv.link:(/^https?:\/\//.test(gv.video)?gv.video:encodeURI(safeUrl(gv.video)))}}
   if(/^https?:\/\//.test(u||'')||/^video\//.test(u||'')){
     a.href=u; a.target='_blank'; a.rel='noopener';
     var sp=a.querySelectorAll('span')[1]; if(sp) sp.hidden=true;
     /* pratinjau: thumbnail YouTube, atau bingkai pertama file .mp4 */
     var yt=/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/.exec(u),pv=null;
     if(yt){pv=el('img');pv.src='https://img.youtube.com/vi/'+yt[1]+'/hqdefault.jpg';pv.alt=''}
     else if(/\.(mp4|webm|mov)(\?|#|$)/i.test(u)){pv=el('video');pv.src=u+'#t=0.5';pv.muted=true;pv.preload='metadata';pv.setAttribute('playsinline','');pv.setAttribute('aria-hidden','true')}
     if(pv){a.style.position='relative';a.style.overflow='hidden';
       pv.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0';
       var ov=el('span');ov.style.cssText='position:absolute;inset:0;background:linear-gradient(rgba(7,59,102,.25),rgba(7,59,102,.65));z-index:1';
       a.insertBefore(ov,a.firstChild);a.insertBefore(pv,a.firstChild);
       [].slice.call(a.children).forEach(function(c){if(c!==pv&&c!==ov){c.style.position='relative';c.style.zIndex='2'}})}
   } else {
     a.removeAttribute('href');
     a.style.cursor='default';
     a.onclick=function(e){e.preventDefault();};
   }
 });
 
 fromHash();paint();addEventListener('hashchange',function(){fromHash();paint()})}
var run={beranda:pageBeranda,berita:pageBerita,artikel:pageArtikel,galeri:pageGaleri,spmb:pageSpmb}[P];if(run)run();
})();
