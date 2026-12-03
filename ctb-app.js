<script type='text/javascript'>//<![CDATA[
(function(){
var META={"merge-pdf": ["merge", "#e5322d", "Merge PDF"], "split-pdf": ["split", "#e5322d", "Split PDF"], "compress-pdf": ["compress", "#16a34a", "Compress PDF"], "pdf-to-word": ["doc", "#2b579a", "PDF to Word"], "pdf-to-excel": ["table", "#16a34a", "PDF to Excel"], "pdf-to-powerpoint": ["slides", "#d24726", "PDF to PowerPoint"], "word-to-pdf": ["doc2", "#2b579a", "Word to PDF"], "excel-to-pdf": ["table2", "#16a34a", "Excel to PDF"], "powerpoint-to-pdf": ["slides2", "#d24726", "PowerPoint to PDF"], "pdf-to-jpg": ["image", "#d97706", "PDF to JPG"], "jpg-to-pdf": ["image2", "#d97706", "JPG to PDF"], "pdf-to-png": ["image", "#d97706", "PDF to PNG"], "sign-pdf": ["pen", "#7c3aed", "Sign PDF"], "add-watermark": ["drop", "#7c3aed", "Add Watermark"], "rotate-pdf": ["rotate", "#e5322d", "Rotate PDF"], "html-to-pdf": ["code2", "#e5322d", "HTML to PDF"], "unlock-pdf": ["unlock", "#0d9488", "Unlock PDF"], "protect-pdf": ["lock", "#0d9488", "Protect PDF"], "organize-pdf": ["grid", "#e5322d", "Organize PDF"], "repair-pdf": ["wrench", "#16a34a", "Repair PDF"], "add-page-numbers": ["hash", "#7c3aed", "Add Page Numbers"], "scan-to-pdf": ["scan2", "#e5322d", "Scan to PDF"], "ocr-pdf": ["ocr", "#16a34a", "OCR PDF"], "compare-pdf": ["compare", "#7c3aed", "Compare PDF"], "redact-pdf": ["redact", "#0d9488", "Redact PDF"], "crop-pdf": ["crop", "#7c3aed", "Crop PDF"], "pdf-forms": ["form", "#7c3aed", "PDF Forms"], "extract-pages": ["pextract", "#e5322d", "Extract Pages"], "remove-pages": ["pminus", "#e5322d", "Remove Pages"], "jpg-to-png": ["imgconv", "#0891b2", "JPG to PNG"], "png-to-jpg": ["imgconv", "#0891b2", "PNG to JPG"], "webp-to-jpg": ["imgconv", "#0891b2", "WebP to JPG"], "jpg-to-webp": ["imgconv", "#0891b2", "JPG to WebP"], "image-resizer": ["imgresize", "#0891b2", "Image Resizer"], "image-compressor": ["imgcompress", "#16a34a", "Image Compressor"], "image-cropper": ["imgcrop", "#0891b2", "Image Cropper"], "rotate-image": ["imgrotate", "#0891b2", "Rotate Image"], "flip-image": ["flip", "#0891b2", "Flip Image"], "image-to-pdf": ["image2", "#d97706", "Image to PDF"], "pdf-to-image": ["image", "#d97706", "PDF to Image"], "background-remover": ["wand", "#db2777", "Background Remover"], "passport-photo-maker": ["user", "#db2777", "Passport Photo Maker"], "collage-maker": ["collage", "#db2777", "Collage Maker"], "csv-to-excel": ["table", "#16a34a", "CSV to Excel"], "text-to-pdf": ["text2", "#e5322d", "Text to PDF"], "txt-to-docx": ["text", "#2b579a", "TXT to DOCX"], "json-formatter": ["json", "#d97706", "JSON Formatter"], "zip-file-creator": ["archive", "#d97706", "ZIP File Creator"], "zip-extractor": ["unzip", "#d97706", "ZIP Extractor"], "url-encoder": ["percent", "#4f46e5", "URL Encoder"], "url-decoder": ["link", "#4f46e5", "URL Decoder"], "qr-code-generator": ["qr", "#111827", "QR Code Generator"], "qr-code-reader": ["qrscan", "#111827", "QR Code Reader"], "base64-encoder": ["b64", "#4f46e5", "Base64 Encoder"], "base64-decoder": ["b64", "#4f46e5", "Base64 Decoder"]};
var q=document.getElementById('q'),cards=[].slice.call(document.querySelectorAll('#grid .card')),cat='all';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function render(){if(!q)return;var v=q.value.trim().toLowerCase(),k=0;cards.forEach(function(c){var ok=(cat=='all'||c.getAttribute('data-c')==cat)&&(!v||c.getAttribute('data-t').indexOf(v)>-1);c.hidden=!ok;if(ok)k++});document.getElementById('empty').style.display=k?'none':'block';[].forEach.call(document.querySelectorAll('#chips button'),function(b){b.className=b.getAttribute('data-k')==cat?'on':''})}
window.setCat=function(c){cat=c;render()};
if(q)q.addEventListener('input',function(){cat='all';render()});var qs=new URLSearchParams(location.search).get('q');if(q&&qs){q.value=qs;render()}
function hh(){var m=location.hash.match(/^#cat-(\w+)/);if(m&&q){window.setCat(m[1]);var a=document.getElementById('all');if(a)a.scrollIntoView()}}
addEventListener('hashchange',hh);hh();
var ar=document.getElementById('arts');
if(ar&&window.fetch)fetch('/feeds/posts/summary?alt=json&max-results=3').then(function(r){return r.json()}).then(function(j){var e=j.feed.entry||[];if(!e.length)return;ar.innerHTML=e.map(function(p){var u=p.link.filter(function(l){return l.rel=='alternate'})[0].href;return '<a href="'+u+'"><small>'+esc(p.category?p.category[0].term:'Article')+'</small><h3>'+esc(p.title.$t)+'</h3><small>'+esc((p.summary?p.summary.$t:'').slice(0,100))+'</small></a>'}).join('');document.getElementById('latest').hidden=false}).catch(function(){});

function boot(el){
var id=el.getAttribute('data-tool'),B='https://cdnjs.cloudflare.com/ajax/libs/',J='https://cdn.jsdelivr.net/npm/',U='https://unpkg.com/';
var LIB={
  pdf:[B+'pdf-lib/1.17.1/pdf-lib.min.js',J+'pdf-lib@1.17.1/dist/pdf-lib.min.js'],
  zip:[B+'jszip/3.10.1/jszip.min.js',J+'jszip@3.10.1/dist/jszip.min.js'],
  pjs:[B+'pdf.js/3.11.174/pdf.min.js',J+'pdfjs-dist@3.11.174/build/pdf.min.js'],
  xl:[B+'xlsx/0.18.5/xlsx.full.min.js',J+'xlsx@0.18.5/dist/xlsx.full.min.js'],
  qr:[B+'qrcodejs/1.0.0/qrcode.min.js',J+'qrcodejs@1.0.0/qrcode.min.js'],
  jspdf:[B+'jspdf/2.5.1/jspdf.umd.min.js',J+'jspdf@2.5.1/dist/jspdf.umd.min.js'],
  h2c:[B+'html2canvas/1.4.1/html2canvas.min.js',J+'html2canvas@1.4.1/dist/html2canvas.min.js'],
  mam:[B+'mammoth/1.4.2/mammoth.browser.min.js',J+'mammoth@1.4.2/mammoth.browser.min.js'],
  pptx:[J+'pptxgenjs@3.12.0/dist/pptxgen.bundle.js',B+'PptxGenJS/3.12.0/pptxgen.bundle.js',U+'pptxgenjs@3.12.0/dist/pptxgen.bundle.js'],
  jsqr:[J+'jsqr@1.4.0/dist/jsQR.min.js',B+'jsQR/1.4.0/jsQR.min.js',U+'jsqr@1.4.0/dist/jsQR.js'],
  tess:[J+'tesseract.js@5.1.0/dist/tesseract.min.js',B+'tesseract.js/5.1.0/tesseract.min.js',U+'tesseract.js@5.1.0/dist/tesseract.min.js']
},loaded={},pjsWorkerUrl=B+'pdf.js/3.11.174/pdf.worker.min.js';

function loadSeq(urls,idx,k){
  return new Promise(function(ok,no){
    if(idx>=urls.length){no(new Error('Could not load a required library ('+k+'). Check your connection.'));return}
    var s=document.createElement('script');
    s.src=urls[idx];
    s.onload=function(){
      if(k==='pjs'){pjsWorkerUrl=urls[idx].replace('pdf.min.js','pdf.worker.min.js')}
      ok();
    };
    s.onerror=function(){
      s.remove();
      loadSeq(urls,idx+1,k).then(ok,no);
    };
    document.head.appendChild(s);
  });
}
function L(k){
  if(k==='pptx'&&window.PptxGenJS)return Promise.resolve();
  if(k==='jsqr'&&window.jsQR)return Promise.resolve();
  if(k==='pjs'&&window.pdfjsLib)return Promise.resolve();
  if(k==='pdf'&&window.PDFLib)return Promise.resolve();
  if(k==='zip'&&window.JSZip)return Promise.resolve();
  if(k==='xl'&&window.XLSX)return Promise.resolve();
  if(k==='qr'&&window.QRCode)return Promise.resolve();
  if(k==='jspdf'&&window.jspdf)return Promise.resolve();
  if(k==='h2c'&&window.html2canvas)return Promise.resolve();
  if(k==='mam'&&window.mammoth)return Promise.resolve();
  if(k==='tess'&&window.Tesseract)return Promise.resolve();
  return loaded[k]||(loaded[k]=loadSeq(LIB[k],0,k).catch(function(e){delete loaded[k];throw e}));
}

function N(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function tb(c,t,x){return new Promise(function(r){c.toBlob(r,t,x)})}
function ab(f){return f.arrayBuffer()}
function bn(f){return f.name.replace(/\.[^.]+$/,'')}
function pick(s,n){var o=[];String(s).split(',').forEach(function(p){var m=p.trim().match(/^(\d+)(?:-(\d+))?$/);if(!m)return;for(var i=+m[1];i<=(m[2]?+m[2]:+m[1]);i++)if(i>=1&&i<=n)o.push(i-1)});if(!o.length)throw new Error('Enter valid page numbers, e.g. 1-3,5.');return o}
function PL(b){return PDFLib.PDFDocument.load(b,{ignoreEncryption:true})}
function PB(d){return d.save().then(function(b){return new Blob([b],{type:'application/pdf'})})}
function bm(f){return createImageBitmap(f)}
function conv(type,ext,fill){return async function(fs,o,out){for(var f of fs){var b=await bm(f),c=cv(b.width,b.height),x=c.getContext('2d');if(fill){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(b,0,0);out(await tb(c,type,.92),bn(f)+'.'+ext)}}}
function pimg(type,ext){return async function(fs,o,out){pdfjsLib.GlobalWorkerOptions.workerSrc=pjsWorkerUrl;for(var f of fs){var d=await pdfjsLib.getDocument({data:await ab(f)}).promise;for(var i=1;i<=d.numPages;i++){var p=await d.getPage(i),vp=p.getViewport({scale:2}),c=cv(vp.width,vp.height),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);await p.render({canvasContext:x,viewport:vp}).promise;out(await tb(c,type,.92),bn(f)+'-page'+i+'.'+ext)}}}}
function st(t){var p=busy.querySelector('.pc');if(p)p.textContent=t}
async function pdfDoc(f,pw){await L('pjs');pdfjsLib.GlobalWorkerOptions.workerSrc=pjsWorkerUrl;var opts={data:await ab(f)};if(pw)opts.password=pw;return pdfjsLib.getDocument(opts).promise}
async function pcv(p,s,mod){var vp=p.getViewport({scale:s}),c=cv(Math.ceil(vp.width),Math.ceil(vp.height)),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);await p.render({canvasContext:x,viewport:vp}).promise;if(mod)await mod(x,vp,p);return c}
async function raster(f,pw,s,q,mod){var d=await pdfDoc(f,pw),o=await PDFLib.PDFDocument.create();for(var i=1;i<=d.numPages;i++){st('Page '+i+' of '+d.numPages);var p=await d.getPage(i),c=await pcv(p,s,mod),im=await o.embedJpg(await ab(await tb(c,'image/jpeg',q))),v=p.getViewport({scale:1});o.addPage([v.width,v.height]).drawImage(im,{x:0,y:0,width:v.width,height:v.height})}return o}
async function plines(f){var d=await pdfDoc(f),pg=[];for(var i=1;i<=d.numPages;i++){var t=await(await d.getPage(i)).getTextContent(),r={};t.items.forEach(function(it){if(!it.str)return;var y=Math.round(it.transform[5]/4);(r[y]=r[y]||[]).push(it)});pg.push(Object.keys(r).map(Number).sort(function(a,b){return b-a}).map(function(k){return r[k].sort(function(a,b){return a.transform[4]-b.transform[4]})}))}return pg}
function ltx(r){var s='',l=null;r.forEach(function(it){if(l&&it.transform[4]-(l.transform[4]+l.width)>1.5&&!/\s$/.test(s))s+=' ';s+=it.str;l=it});return s.trim()}
function xe(s){return String(s).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}

async function mkdocxRich(blocks){
  await L('zip');
  var z=new JSZip(),H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  z.file('[Content_Types].xml',H+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
  z.file('_rels/.rels',H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  var bodyXml=blocks.map(function(b){
    if(b===null||b.type==='pageBreak')return'<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
    if(b.type==='table'){
      var rowsXml=(b.rows||[]).map(function(row,ri){
        var cellsXml=row.map(function(cell){
          var shd=ri===0?'<w:shd w:val="clear" w:color="auto" w:fill="E2E8F0"/>':'';
          var bld=ri===0?'<w:b/>':'';
          return'<w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/>'+shd+'</w:tcPr><w:p><w:r><w:rPr>'+bld+'<w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">'+xe(cell)+'</w:t></w:r></w:p></w:tc>';
        }).join('');
        return'<w:tr>'+cellsXml+'</w:tr>';
      }).join('');
      return'<w:tbl><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/></w:tblBorders></w:tblPr>'+rowsXml+'</w:tbl><w:p/>';
    }
    var txt=typeof b==='string'?b:(b.text||'');
    var pPr='';
    if(b&&b.align&&b.align!=='left'){
      var jc=b.align==='center'?'center':(b.align==='right'?'right':'both');
      pPr+='<w:jc w:val="'+jc+'"/>';
    }
    var rPr='';
    if(b&&b.bold)rPr+='<w:b/>';
    if(b&&b.italic)rPr+='<w:i/>';
    if(b&&b.heading){
      var sz=b.heading===1?'36':(b.heading===2?'28':'24');
      rPr+='<w:b/><w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/>';
      pPr+='<w:spacing w:before="200" w:after="100"/>';
    }else if(b&&b.size){
      var hpt=Math.round(b.size*2);
      rPr+='<w:sz w:val="'+hpt+'"/><w:szCs w:val="'+hpt+'"/>';
    }
    return'<w:p>'+(pPr?'<w:pPr>'+pPr+'</w:pPr>':'')+'<w:r>'+(rPr?'<w:rPr>'+rPr+'</w:rPr>':'')+'<w:t xml:space="preserve">'+xe(txt)+'</w:t></w:r></w:p>';
  }).join('');
  z.file('word/document.xml',H+'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+bodyXml+'</w:body></w:document>');
  return z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function mkdocx(ps){return mkdocxRich(ps)}

async function hpdf(h,out,name,opts){
  opts=opts||{};
  await L('h2c');await L('pdf');
  var isLetter=(opts.pageSize==='Letter');
  var pw=isLetter?612:595, ph=isLetter?792:842;
  var doc=new DOMParser().parseFromString(h,'text/html');
  doc.querySelectorAll('script,iframe,object,embed,meta,base,form').forEach(function(e){e.remove()});
  doc.querySelectorAll('*').forEach(function(e){[].slice.call(e.attributes).forEach(function(a){if(/^on/i.test(a.name)||/^\s*javascript:/i.test(a.value))e.removeAttribute(a.name)})});
  var styles=[].map.call(doc.querySelectorAll('style'),function(s){return s.outerHTML}).join('');
  var d=N('div');
  d.style.cssText='position:absolute;left:-99999px;top:0;width:'+(isLetter?'816px':'794px')+';box-sizing:border-box;padding:38px;background:#fff;color:#111;font:14px/1.55 Arial,Helvetica,sans-serif';
  d.innerHTML='<style>img{max-width:100%}table{border-collapse:collapse;width:100%}td,th{border:1px solid #94a3b8;padding:6px 8px;font-size:12.5px}th{background:#f1f5f9;font-weight:700}h1,h2,h3{color:#111;margin:.6em 0 .3em}</style>'+styles+doc.body.innerHTML;
  document.body.appendChild(d);
  var o=await PDFLib.PDFDocument.create();
  try{
    var rootRect=d.getBoundingClientRect();
    var breakYs=[0];
    var allEls=d.querySelectorAll('*');
    for(var i=0;i<allEls.length;i++){
      var el2=allEls[i];
      var cs=window.getComputedStyle(el2);
      var stAttr=(el2.getAttribute('style')||'').toLowerCase();
      var hasBefore=(cs.pageBreakBefore==='always'||cs.breakBefore==='page'||/page-break-before\s*:\s*always|break-before\s*:\s*page/.test(stAttr)||el2.classList.contains('page-break-before'));
      var hasAfter=(cs.pageBreakAfter==='always'||cs.breakAfter==='page'||/page-break-after\s*:\s*always|break-after\s*:\s*page/.test(stAttr)||el2.classList.contains('page-break')||el2.classList.contains('page-break-after'));
      var r2=el2.getBoundingClientRect();
      if(hasBefore){var yTop=Math.round(r2.top-rootRect.top);if(yTop>10)breakYs.push(yTop)}
      if(hasAfter){var yBot=Math.round(r2.bottom-rootRect.top);if(yBot>10)breakYs.push(yBot)}
    }
    var c=await html2canvas(d,{scale:2,backgroundColor:'#fff',useCORS:true});
    var scaleFactor=c.width/d.offsetWidth;
    var totalH=c.height;
    breakYs.push(d.offsetHeight);
    breakYs=breakYs.map(function(y){return Math.min(totalH,Math.max(0,Math.round(y*scaleFactor)))}).sort(function(a,b){return a-b});
    var cleanBreaks=[0];
    breakYs.forEach(function(y){if(y-cleanBreaks[cleanBreaks.length-1]>20)cleanBreaks.push(y)});
    if(cleanBreaks[cleanBreaks.length-1]<totalH-10)cleanBreaks.push(totalH);
    var sc=pw/c.width,maxSliceH=Math.floor(ph/sc);
    for(var bIdx=0;bIdx<cleanBreaks.length-1;bIdx++){
      var segStart=cleanBreaks[bIdx],segEnd=cleanBreaks[bIdx+1];
      for(var y=segStart;y<segEnd;y+=maxSliceH){
        var hh=Math.min(maxSliceH,segEnd-y);
        if(hh<8)continue;
        var s=cv(c.width,hh);
        var sctx=s.getContext('2d');
        sctx.fillStyle='#fff';sctx.fillRect(0,0,c.width,hh);
        sctx.drawImage(c,0,y,c.width,hh,0,0,c.width,hh);
        var im=await o.embedJpg(await ab(await tb(s,'image/jpeg',.92)));
        o.addPage([pw,ph]).drawImage(im,{x:0,y:ph-hh*sc,width:pw,height:hh*sc});
      }
    }
  }finally{document.body.removeChild(d)}
  out(await PB(o),name);
}

function diff(a,b){var n=a.length,m=b.length,t=[],i,j;if(n>3000||m>3000)throw new Error('The documents are too long to compare here (limit: 3000 lines each).');for(i=0;i<=n;i++)t.push(new Uint16Array(m+1));for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)t[i][j]=a[i]==b[j]?t[i+1][j+1]+1:Math.max(t[i+1][j],t[i][j+1]);var r=[];i=0;j=0;while(i<n&&j<m){if(a[i]==b[j]){r.push([0,a[i]]);i++;j++}else if(t[i+1][j]>=t[i][j+1]){r.push([-1,a[i]]);i++}else{r.push([1,b[j]]);j++}}while(i<n)r.push([-1,a[i++]]);while(j<m)r.push([1,b[j++]]);return r}
function flatLines(pg){var o=[];pg.forEach(function(p){p.forEach(function(r){var s=ltx(r);if(s)o.push(s)})});return o}
async function getPdfForm(f){await L('pdf');return PL(await ab(f))}
function fit(b,w,h,vb){var s=Math.max(w/b.width,h/b.height),sw=w/s,sh=h/s;return[(b.width-sw)/2,(b.height-sh)*(vb==null?.5:vb),sw,sh]}
function mkPad(){var w=N('div','pad'),c=cv(420,150),x=c.getContext('2d'),dr=0;c.className='padc';x.lineWidth=3;x.lineCap='round';x.strokeStyle='#111';c.style.touchAction='none';
function pt(e){var r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]}
c.onpointerdown=function(e){dr=1;c.dirty=1;var p=pt(e);x.beginPath();x.moveTo(p[0],p[1]);c.setPointerCapture(e.pointerId)};
c.onpointermove=function(e){if(!dr)return;var p=pt(e);x.lineTo(p[0],p[1]);x.stroke()};c.onpointerup=function(){dr=0};
var b=N('button','btn','Clear signature');b.type='button';b.onclick=function(){x.clearRect(0,0,c.width,c.height);c.dirty=0};w.appendChild(c);w.appendChild(b);c.value=c;w.cv=c;return w}

var A=['90','180','270'],IMG='image/*',PDFA='application/pdf';
var LV={'High':[.85,2],'Medium (recommended)':[.6,1.5],'Low (smallest)':[.4,1.2]};
var LG={'English (eng)':'eng','Bengali / Bangla (ben)':'ben','Bengali + English (ben+eng)':'ben+eng','Hindi (hin)':'hin','Spanish (spa)':'spa','French (fra)':'fra','German (deu)':'deu','Arabic (ara)':'ara'};

var TL={
'jpg-to-png':{a:IMG,m:1,P:1,run:conv('image/png','png')},
'png-to-jpg':{a:IMG,m:1,P:1,run:conv('image/jpeg','jpg',1)},
'webp-to-jpg':{a:IMG,m:1,P:1,run:conv('image/jpeg','jpg',1)},
'jpg-to-webp':{a:IMG,m:1,P:1,run:conv('image/webp','webp')},
'image-resizer':{a:IMG,m:1,P:1,o:[['w','Width (px)',''],['h','Height (px)','']],run:async function(fs,o,out){for(var f of fs){var b=await bm(f),w=+o.w,h=+o.h;if(!w&&!h)throw new Error('Enter a width or a height.');if(!w)w=Math.round(b.width*h/b.height);if(!h)h=Math.round(b.height*w/b.width);var c=cv(w,h),png=f.type=='image/png',x=c.getContext('2d');if(!png){x.fillStyle='#fff';x.fillRect(0,0,w,h)}x.drawImage(b,0,0,w,h);out(await tb(c,png?'image/png':'image/jpeg',.92),bn(f)+'-'+w+'x'+h+'.'+(png?'png':'jpg'))}}},
'image-compressor':{a:IMG,m:1,P:1,o:[['q','Quality (10-100)','70']],run:async function(fs,o,out){var qq=Math.min(100,Math.max(10,+o.q||70))/100;for(var f of fs){var b=await bm(f),c=cv(b.width,b.height),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0);var r=await tb(c,'image/jpeg',qq);out(r,bn(f)+'-compressed.jpg','('+Math.round(f.size/1024)+' KB to '+Math.round(r.size/1024)+' KB)')}}},
'rotate-image':{a:IMG,m:1,P:1,o:[['a','Rotate by (degrees)','',A]],run:async function(fs,o,out){for(var f of fs){var b=await bm(f),a=+o.a,s=a==180,c=s?cv(b.width,b.height):cv(b.height,b.width),x=c.getContext('2d');x.translate(c.width/2,c.height/2);x.rotate(a*Math.PI/180);x.drawImage(b,-b.width/2,-b.height/2);out(await tb(c,'image/png'),bn(f)+'-rotated.png')}}},
'flip-image':{a:IMG,m:1,P:1,o:[['d','Direction','',['Horizontal','Vertical']]],run:async function(fs,o,out){for(var f of fs){var b=await bm(f),c=cv(b.width,b.height),x=c.getContext('2d');if(o.d=='Horizontal'){x.translate(c.width,0);x.scale(-1,1)}else{x.translate(0,c.height);x.scale(1,-1)}x.drawImage(b,0,0);out(await tb(c,'image/png'),bn(f)+'-flipped.png')}}},
'pdf-to-jpg':{a:PDFA,l:['pjs'],run:pimg('image/jpeg','jpg')},
'pdf-to-image':{a:PDFA,l:['pjs'],run:pimg('image/jpeg','jpg')},
'pdf-to-png':{a:PDFA,l:['pjs'],run:pimg('image/png','png')},
'merge-pdf':{a:PDFA,m:1,l:['pdf'],run:async function(fs,o,out){if(fs.length<2)throw new Error('Choose at least two PDF files.');var d=await PDFLib.PDFDocument.create();for(var f of fs){var s=await PL(await ab(f));(await d.copyPages(s,s.getPageIndices())).forEach(function(p){d.addPage(p)})}out(await PB(d),'merged.pdf')}},
'split-pdf':{a:PDFA,l:['pdf'],run:async function(fs,o,out){var s=await PL(await ab(fs[0]));for(var i=0;i<s.getPageCount();i++){var d=await PDFLib.PDFDocument.create();d.addPage((await d.copyPages(s,[i]))[0]);out(await PB(d),bn(fs[0])+'-page-'+(i+1)+'.pdf')}}},
'organize-pdf':{a:PDFA,l:['pdf'],o:[['r','New page order (e.g. 3,1,2). Pages not listed are removed.','']],run:async function(fs,o,out){var s=await PL(await ab(fs[0])),d=await PDFLib.PDFDocument.create();(await d.copyPages(s,pick(o.r,s.getPageCount()))).forEach(function(p){d.addPage(p)});out(await PB(d),bn(fs[0])+'-organized.pdf')}},
'rotate-pdf':{a:PDFA,l:['pdf'],o:[['a','Rotate all pages by (degrees)','',A]],run:async function(fs,o,out){var d=await PL(await ab(fs[0]));d.getPages().forEach(function(p){p.setRotation(PDFLib.degrees((p.getRotation().angle+ +o.a)%360))});out(await PB(d),bn(fs[0])+'-rotated.pdf')}},
'add-page-numbers':{a:PDFA,l:['pdf'],run:async function(fs,o,out){var d=await PL(await ab(fs[0])),f=await d.embedFont(PDFLib.StandardFonts.Helvetica);d.getPages().forEach(function(p,i){p.drawText(String(i+1),{x:p.getWidth()/2-4,y:22,size:11,font:f})});out(await PB(d),bn(fs[0])+'-numbered.pdf')}},
'csv-to-excel':{a:'.csv,text/csv',l:['xl'],run:async function(fs,o,out){var wb=XLSX.read(await fs[0].text(),{type:'string'});out(new Blob([XLSX.write(wb,{type:'array',bookType:'xlsx'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),bn(fs[0])+'.xlsx')}},
'json-formatter':{t:1,acts:[['Format',function(v){return JSON.stringify(JSON.parse(v),null,2)}],['Minify',function(v){return JSON.stringify(JSON.parse(v))}]]},
'base64-encoder':{t:1,acts:[['Encode',function(v){return btoa(unescape(encodeURIComponent(v)))}]]},
'base64-decoder':{t:1,acts:[['Decode',function(v){return decodeURIComponent(escape(atob(v.trim())))}]]},
'url-encoder':{t:1,acts:[['Encode',encodeURIComponent]]},
'url-decoder':{t:1,acts:[['Decode',function(v){return decodeURIComponent(v.trim())}]]},
'zip-file-creator':{a:'*/*',m:1,l:['zip'],run:async function(fs,o,out){var z=new JSZip();fs.forEach(function(f){z.file(f.name,f)});out(await z.generateAsync({type:'blob'}),'files.zip')}},
'compress-pdf':{a:PDFA,m:1,P:1,l:['pjs','pdf'],n:'Pages are re-saved as compressed images, so text in the result can no longer be selected.',o:[['q','Compression level','',['Medium (recommended)','Low (smallest)','High']]],run:async function(fs,o,out){var v=LV[o.q];for(var f of fs){var b=await PB(await raster(f,'',v[1],v[0]));out(b,bn(f)+'-compressed.pdf','('+sz(f.size)+' → '+sz(b.size)+')')}}},
'word-to-pdf':{a:'.docx',m:1,l:['mam','h2c','pdf'],n:'Text, headings, lists, tables and images are kept. Complex layouts may look different.',run:async function(fs,o,out){for(var f of fs){var r=await mammoth.convertToHtml({arrayBuffer:await ab(f)});await hpdf(r.value,out,bn(f)+'.pdf')}}},
'sign-pdf':{a:PDFA,l:['pdf'],o:[['sig','Draw your signature','','pad'],['pg','Page number','1'],['pos','Position','',['Bottom right','Bottom left','Bottom center','Top right']],['sw','Signature width (pt)','150']],run:async function(fs,o,out){if(!o.sig||!o.sig.dirty)throw new Error('Please draw your signature first.');var d=await PL(await ab(fs[0])),im=await d.embedPng(await ab(await tb(o.sig,'image/png'))),pgs=d.getPages(),p=pgs[Math.min(Math.max(+o.pg||1,1),pgs.length)-1],w=Math.min(+o.sw||150,p.getWidth()-40),h=w*150/420,W=p.getWidth(),H=p.getHeight(),x=o.pos=='Bottom left'?30:o.pos=='Bottom center'?(W-w)/2:W-w-30,y=o.pos=='Top right'?H-h-30:30;p.drawImage(im,{x:x,y:y,width:w,height:h});out(await PB(d),bn(fs[0])+'-signed.pdf')}},
'repair-pdf':{a:PDFA,l:['pdf','pjs'],n:'Rebuilds the file from its readable pages. Badly damaged files may not be recoverable.',run:async function(fs,o,out){var f=fs[0],b=await ab(f);try{var s=await PDFLib.PDFDocument.load(b,{ignoreEncryption:true,throwOnInvalidObject:false}),d=await PDFLib.PDFDocument.create();(await d.copyPages(s,s.getPageIndices())).forEach(function(p){d.addPage(p)});out(await PB(d),bn(f)+'-repaired.pdf')}catch(e){out(await PB(await raster(f,'',2,.85)),bn(f)+'-repaired.pdf','(rebuilt from page images)')}}},
'scan-to-pdf':{a:IMG,m:1,l:['pdf'],n:'On a phone, choose “Camera” in the file picker to scan pages directly.',o:[['mode','Scan mode','',['Color','Grayscale','Black and white']]],run:async function(fs,o,out){var d=await PDFLib.PDFDocument.create();for(var f of fs){var b=await bm(f),s=Math.min(1,1700/Math.max(b.width,b.height)),c=cv(Math.round(b.width*s),Math.round(b.height*s)),x=c.getContext('2d');x.drawImage(b,0,0,c.width,c.height);if(o.mode!='Color'){var id=x.getImageData(0,0,c.width,c.height),p=id.data;for(var i=0;i<p.length;i+=4){var g=.3*p[i]+.59*p[i+1]+.11*p[i+2];if(o.mode!='Grayscale')g=g>150?255:0;p[i]=p[i+1]=p[i+2]=g}x.putImageData(id,0,0)}var im=await d.embedJpg(await ab(await tb(c,'image/jpeg',.88))),k=Math.min(555/c.width,802/c.height),w=c.width*k,h=c.height*k;d.addPage([595,842]).drawImage(im,{x:(595-w)/2,y:(842-h)/2,width:w,height:h})}out(await PB(d),'scan.pdf')}},
'compare-pdf':{a:PDFA,m:1,l:['pjs'],n:'Select exactly two text-based PDFs. The report lists removed and added lines.',run:async function(fs,o,out){if(fs.length!=2)throw new Error('Please select exactly two PDF files.');var A=flatLines(await plines(fs[0])),B=flatLines(await plines(fs[1])),r=diff(A,B),rm=0,ad=0,h='<!doctype html><meta charset="utf-8"><title>PDF comparison</title><body style="font:14px/1.5 Arial;max-width:800px;margin:20px auto"><h1>PDF comparison</h1><p>A: '+xe(fs[0].name)+' &middot; B: '+xe(fs[1].name)+'</p>';r.forEach(function(x){if(x[0]<0)rm++;if(x[0]>0)ad++;h+='<div style="padding:2px 6px;'+(x[0]<0?'background:#fde8e8;text-decoration:line-through">− ':x[0]>0?'background:#e6f6ec">+ ':'color:#555">  ')+xe(x[1])+'</div>'});out(new Blob([h.replace('<p>','<p><b>'+rm+' removed, '+ad+' added.</b> ')],{type:'text/html'}),'pdf-comparison.html',rm+ad?'('+rm+' removed, '+ad+' added)':'(no text differences)')}},
'pdf-forms':{a:PDFA,l:['pdf'],n:'Select a PDF with fillable fields; the fields appear below for you to complete.',o:[['flat','Flatten after filling','',['No','Yes']]],scan:async function(f){var fl=(await getPdfForm(f)).getForm().getFields();if(!fl.length)throw new Error('This PDF has no fillable form fields.');return fl.slice(0,60).map(function(x,i){var n=x.getName();if(x instanceof PDFLib.PDFCheckBox)return['f'+i,n+' (checkbox)','',['No','Yes']];if(x instanceof PDFLib.PDFDropdown||x instanceof PDFLib.PDFRadioGroup)return['f'+i,n,'',['(unchanged)'].concat(x.getOptions())];return['f'+i,n,'']})},run:async function(fs,o,out){var d=await PL(await ab(fs[0])),fm=d.getForm();fm.getFields().slice(0,60).forEach(function(x,i){var v=o['f'+i];if(v===undefined)return;if(x instanceof PDFLib.PDFCheckBox){v=='Yes'?x.check():x.uncheck()}else if(x instanceof PDFLib.PDFDropdown||x instanceof PDFLib.PDFRadioGroup){if(v!='(unchanged)')x.select(v)}else if(x instanceof PDFLib.PDFTextField&&v!=='')x.setText(v)});if(o.flat=='Yes')fm.flatten();out(await PB(d),bn(fs[0])+'-filled.pdf')}},
'passport-photo-maker':{a:IMG,m:1,P:1,n:'The photo is cropped around the centre, slightly above middle. Use a front-facing photo with your head centred.',o:[['sz','Photo size','',['35 x 45 mm','2 x 2 inch (51 x 51 mm)','40 x 50 mm','45 x 55 mm']],['sh','Output','',['Single photo','4 x 6 inch print sheet']]],run:async function(fs,o,out){var S={'35 x 45 mm':[35,45],'2 x 2 inch (51 x 51 mm)':[50.8,50.8],'40 x 50 mm':[40,50],'45 x 55 mm':[45,55]}[o.sz],w=Math.round(S[0]/25.4*300),h=Math.round(S[1]/25.4*300);for(var f of fs){var b=await bm(f),r=fit(b,w,h,.3),c=cv(w,h),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(b,r[0],r[1],r[2],r[3],0,0,w,h);if(o.sh.indexOf('sheet')<0){out(await tb(c,'image/jpeg',.95),bn(f)+'-passport.jpg');continue}var g=20,cols=Math.floor((1200+g)/(w+g)),rows=Math.floor((1800+g)/(h+g));if(cols<1||rows<1)throw new Error('This size does not fit on a 4 x 6 inch sheet.');var sc=cv(1200,1800),sx=sc.getContext('2d');sx.fillStyle='#fff';sx.fillRect(0,0,1200,1800);var ox=(1200-(cols*w+(cols-1)*g))/2,oy=(1800-(rows*h+(rows-1)*g))/2;for(var a=0;a<rows;a++)for(var e=0;e<cols;e++)sx.drawImage(c,ox+e*(w+g),oy+a*(h+g));out(await tb(sc,'image/jpeg',.95),bn(f)+'-sheet-'+cols*rows+'.jpg')}}},

'pdf-to-powerpoint':{
  a:PDFA,m:1,l:['pjs','pptx'],
  n:'Converts each PDF page into a crisp PowerPoint (.pptx) slide preserving exact page order and aspect ratio.',
  run:async function(fs,o,out){
    var PptxCtor=window.PptxGenJS||(window.pptxgen&&window.pptxgen.default)||window.pptxgen;
    if(!PptxCtor)throw new Error('PowerPoint library could not initialize. Please refresh and try again.');
    for(var f of fs){
      var d=await pdfDoc(f);
      var p1=await d.getPage(1),v=p1.getViewport({scale:1});
      var P=new PptxCtor();
      var wIn=Math.max(1,v.width/72),hIn=Math.max(1,v.height/72);
      P.defineLayout({name:'CTB_CUSTOM',width:wIn,height:hIn});
      P.layout='CTB_CUSTOM';
      for(var i=1;i<=d.numPages;i++){
        st('Converting page '+i+' of '+d.numPages+' to slide…');
        var pg=await d.getPage(i),vp=pg.getViewport({scale:1});
        var c=await pcv(pg,1.8);
        var slide=P.addSlide();
        slide.addImage({data:c.toDataURL('image/jpeg',.9),x:0,y:0,w:vp.width/72,h:vp.height/72});
      }
      var blob=await P.write({outputType:'blob'});
      out(blob,bn(f)+'.pptx','('+d.numPages+' slide'+(d.numPages>1?'s':'')+')');
    }
  }
},

'pdf-to-excel':{
  a:PDFA,m:1,l:['pjs','xl'],
  n:'Detects table columns and rows across each page and preserves numeric values and headers in Excel (.xlsx).',
  run:async function(fs,o,out){
    function parseCellVal(raw){
      var t=String(raw||'').trim();
      if(!t)return '';
      if(/^[+-]?\$?\s*\d{1,3}(,\d{3})*(\.\d+)?%?$/.test(t)||/^[+-]?\d+(\.\d+)?$/.test(t)){
        var cleaned=t.replace(/[$,%\s]/g,'');
        var num=Number(cleaned);
        if(!isNaN(num)&&cleaned!=='')return t.indexOf('%')>-1?num/100:num;
      }
      return t;
    }
    for(var f of fs){
      var d=await pdfDoc(f),wb=XLSX.utils.book_new();
      for(var i=1;i<=d.numPages;i++){
        st('Extracting tables from page '+i+' of '+d.numPages+'…');
        var pg=await d.getPage(i),tc=await pg.getTextContent();
        var items=tc.items.filter(function(it){return it.str&&it.str.trim()});
        if(!items.length){XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([['']]),'Page '+i);continue}
        items.sort(function(a,b){return b.transform[5]-a.transform[5]||a.transform[4]-b.transform[4]});
        var rows=[];
        items.forEach(function(it){
          var y=it.transform[5],h=Math.abs(it.height||it.transform[3]||10);
          var tol=Math.max(4,h*0.45);
          var row=rows.find(function(r){return Math.abs(r.y-y)<=tol});
          if(!row){row={y:y,items:[]};rows.push(row)}
          row.items.push(it);
        });
        rows.sort(function(a,b){return b.y-a.y});
        var rowCells=rows.map(function(r){
          r.items.sort(function(a,b){return a.transform[4]-b.transform[4]});
          var segs=[];
          r.items.forEach(function(it){
            var x0=it.transform[4],w=it.width||0,x1=x0+w;
            var last=segs[segs.length-1];
            if(last&&(x0-last.x1)<8){
              last.text+=(x0-last.x1>1.5&&!/\s$/.test(last.text)?' ':'')+it.str;
              last.x1=Math.max(last.x1,x1);
            }else{segs.push({x0:x0,x1:x1,text:it.str})}
          });
          return segs;
        });
        var xCenters=[];
        rowCells.forEach(function(segs){if(segs.length>=2)segs.forEach(function(s){xCenters.push(s.x0)})});
        xCenters.sort(function(a,b){return a-b});
        var colAnchors=[];
        xCenters.forEach(function(x){
          var found=colAnchors.find(function(c){return Math.abs(c.x-x)<24});
          if(found){found.x=(found.x*found.n+x)/(found.n+1);found.n++}
          else colAnchors.push({x:x,n:1});
        });
        colAnchors.sort(function(a,b){return a.x-b.x});
        var aoa=rowCells.map(function(segs){
          if(colAnchors.length<=1||segs.length===1&&colAnchors.length>2&&segs[0].x0<=colAnchors[0].x+15){
            return segs.map(function(s){return parseCellVal(s.text)});
          }
          var arr=new Array(colAnchors.length).fill('');
          segs.forEach(function(s){
            var bestIdx=0,bestDist=Infinity;
            colAnchors.forEach(function(ca,idx){var dist=Math.abs(ca.x-s.x0);if(dist<bestDist){bestDist=dist;bestIdx=idx}});
            var val=s.text.trim();
            arr[bestIdx]=arr[bestIdx]?(arr[bestIdx]+' '+val):val;
          });
          return arr.map(parseCellVal);
        });
        var ws=XLSX.utils.aoa_to_sheet(aoa.length?aoa:[['']]);
        var colWidths=[];
        aoa.forEach(function(r){r.forEach(function(v,ci){var len=String(v==null?'':v).length;colWidths[ci]=Math.min(50,Math.max(colWidths[ci]||10,len+3))})});
        ws['!cols']=colWidths.map(function(w){return{wch:w}});
        XLSX.utils.book_append_sheet(wb,ws,'Page '+i);
      }
      out(new Blob([XLSX.write(wb,{type:'array',bookType:'xlsx'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),bn(f)+'.xlsx','('+d.numPages+' sheet'+(d.numPages>1?'s':'')+')');
    }
  }
},

'powerpoint-to-pdf':{
  a:'.pptx',m:1,l:['zip','h2c','pdf'],
  n:'Converts every PowerPoint slide into its own dedicated PDF page in exact order, preserving text, tables and embedded images.',
  run:async function(fs,o,out){
    for(var f of fs){
      var z=await JSZip.loadAsync(f);
      var slideFiles=Object.keys(z.files).filter(function(n){return/^ppt\/slides\/slide\d+\.xml$/.test(n)}).sort(function(a,b){return parseInt(a.match(/\d+/)[0],10)-parseInt(b.match(/\d+/)[0],10)});
      if(!slideFiles.length)throw new Error('No slides found in this PowerPoint file.');
      var slideW=960,slideH=540;
      var presFile=z.file('ppt/presentation.xml');
      if(presFile){
        var presXml=await presFile.async('string');
        var szM=presXml.match(/<p:sldSz[^>]*cx="(\d+)"[^>]*cy="(\d+)"/);
        if(szM){
          var cx=parseInt(szM[1],10),cy=parseInt(szM[2],10);
          if(cx>0&&cy>0){slideW=960;slideH=Math.round(960*(cy/cx))}
        }
      }
      var pdfOut=await PDFLib.PDFDocument.create();
      var dp=new DOMParser();
      for(var i=0;i<slideFiles.length;i++){
        st('Rendering slide '+(i+1)+' of '+slideFiles.length+'…');
        var sPath=slideFiles[i],sNum=sPath.match(/\d+/)[0];
        var xmlStr=await z.file(sPath).async('string');
        var xdoc=dp.parseFromString(xmlStr,'application/xml');
        var relMap={};
        var relPath='ppt/slides/_rels/slide'+sNum+'.xml.rels';
        if(z.file(relPath)){
          var relXml=await z.file(relPath).async('string');
          var rdoc=dp.parseFromString(relXml,'application/xml');
          [].forEach.call(rdoc.getElementsByTagName('Relationship'),function(rel){
            var rid=rel.getAttribute('Id'),tgt=rel.getAttribute('Target');
            if(rid&&tgt)relMap[rid]=tgt.replace(/^\.\.\//,'ppt/');
          });
        }
        var slideHtml='<div style="width:'+slideW+'px;height:'+slideH+'px;box-sizing:border-box;padding:42px 48px;background:#ffffff;color:#0f172a;font-family:Arial,Helvetica,sans-serif;display:flex;flex-direction:column;justify-content:flex-start;overflow:hidden;position:relative;border:1px solid #e2e8f0">';
        var spTree=xdoc.getElementsByTagName('p:spTree')[0]||xdoc.documentElement;
        var children=[].slice.call(spTree.children||spTree.childNodes);
        for(var ci=0;ci<children.length;ci++){
          var node=children[ci],tag=node.nodeName;
          if(tag==='p:sp'){
            var ph=node.getElementsByTagName('p:ph')[0];
            var phType=ph?(ph.getAttribute('type')||''):'';
            var isTitle=(phType==='title'||phType==='ctrTitle');
            var paras=[].slice.call(node.getElementsByTagName('a:p'));
            paras.forEach(function(p){
              var runs=[].slice.call(p.getElementsByTagName('a:t')).map(function(t){return t.textContent}).join('');
              if(!runs.trim())return;
              if(isTitle)slideHtml+='<h1 style="margin:0 0 16px;font-size:30px;line-height:1.22;color:#0f172a;font-weight:700">'+xe(runs)+'</h1>';
              else{
                var lvl=p.getElementsByTagName('a:pPr')[0];
                var indent=lvl&&lvl.getAttribute('lvl')?(parseInt(lvl.getAttribute('lvl'),10)*20):0;
                slideHtml+='<p style="margin:0 0 10px;padding-left:'+indent+'px;font-size:17px;line-height:1.45;color:#1e293b">'+xe(runs)+'</p>';
              }
            });
          }else if(tag==='p:graphicFrame'){
            var tbl=node.getElementsByTagName('a:tbl')[0];
            if(tbl){
              slideHtml+='<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:14px">';
              [].slice.call(tbl.getElementsByTagName('a:tr')).forEach(function(tr,ri){
                slideHtml+='<tr>';
                [].slice.call(tr.getElementsByTagName('a:tc')).forEach(function(tc){
                  var cellTxt=[].slice.call(tc.getElementsByTagName('a:t')).map(function(t){return t.textContent}).join(' ');
                  var cellTag=ri===0?'th':'td';
                  var bg=ri===0?'background:#f1f5f9;font-weight:700;':'';
                  slideHtml+='<'+cellTag+' style="border:1px solid #94a3b8;padding:7px 10px;text-align:left;'+bg+'">'+xe(cellTxt)+'</'+cellTag+'>';
                });
                slideHtml+='</tr>';
              });
              slideHtml+='</table>';
            }
          }else if(tag==='p:pic'){
            var blip=node.getElementsByTagName('a:blip')[0];
            var embedId=blip?blip.getAttribute('r:embed'):null;
            if(embedId&&relMap[embedId]&&z.file(relMap[embedId])){
              var imgB64=await z.file(relMap[embedId]).async('base64');
              var ext=relMap[embedId].split('.').pop().toLowerCase();
              var mime=ext==='png'?'image/png':(ext==='gif'?'image/gif':'image/jpeg');
              slideHtml+='<div style="margin:8px 0;text-align:center"><img src="data:'+mime+';base64,'+imgB64+'" style="max-width:85%;max-height:'+(slideH-140)+'px;object-fit:contain"/></div>';
            }
          }
        }
        slideHtml+='<div style="position:absolute;bottom:14px;right:22px;font-size:12px;color:#64748b">Slide '+(i+1)+' / '+slideFiles.length+'</div></div>';
        var host=N('div');
        host.style.cssText='position:absolute;left:-99999px;top:0;width:'+slideW+'px;height:'+slideH+'px;background:#fff';
        host.innerHTML=slideHtml;
        document.body.appendChild(host);
        var canvas;
        try{canvas=await html2canvas(host,{scale:1.75,backgroundColor:'#ffffff',width:slideW,height:slideH})}
        finally{document.body.removeChild(host)}
        var jpgImg=await pdfOut.embedJpg(await ab(await tb(canvas,'image/jpeg',.92)));
        var ptW=slideW*0.75,ptH=slideH*0.75;
        pdfOut.addPage([ptW,ptH]).drawImage(jpgImg,{x:0,y:0,width:ptW,height:ptH});
      }
      out(await PB(pdfOut),bn(f)+'.pdf','('+slideFiles.length+' page'+(slideFiles.length>1?'s':'')+')');
    }
  }
},

'unlock-pdf':{
  a:PDFA,m:1,l:['pjs','pdf'],
  n:'Enter the password for an encrypted PDF to verify access and save an unlocked copy.',
  customUI:function(ctx){
    var box=N('div','ctb-ws');box.hidden=true;
    box.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Unlock Encrypted PDF</span><span class="ctb-badge">Password Required</span></div>'
      +'<div class="ctb-pw-row" style="grid-template-columns:1fr"><div class="ctb-pw-box"><label for="ctb-unlk-pw">PDF Password</label><div class="ctb-pw-inp"><input id="ctb-unlk-pw" type="password" placeholder="Enter the PDF password"/><button type="button" class="ctb-pw-eye">Show</button></div></div></div>';
    var inp=box.querySelector('#ctb-unlk-pw'),eye=box.querySelector('.ctb-pw-eye');
    eye.onclick=function(){var show=inp.type==='password';inp.type=show?'text':'password';eye.textContent=show?'Hide':'Show'};
    ctx.afterList(box);
    ctx.onFiles(function(fs){box.hidden=!fs.length;if(fs.length)inp.focus()});
    ctx.setRun('Unlock PDF',async function(fs,o,out){
      var pw=inp.value;
      if(!pw)throw new Error('Please enter the PDF password to unlock this document.');
      for(var f of fs){
        var doc;
        try{doc=await pdfDoc(f,pw)}
        catch(err){if(err&&err.name==='PasswordException')throw new Error('Incorrect password. Please check your password and try again.');throw err}
        var pdfOut=await PDFLib.PDFDocument.create();
        for(var i=1;i<=doc.numPages;i++){
          st('Unlocking page '+i+' of '+doc.numPages+'…');
          var p=await doc.getPage(i),c=await pcv(p,2),im=await pdfOut.embedJpg(await ab(await tb(c,'image/jpeg',.9))),v=p.getViewport({scale:1});
          pdfOut.addPage([v.width,v.height]).drawImage(im,{x:0,y:0,width:v.width,height:v.height});
        }
        out(await PB(pdfOut),bn(f)+'-unlocked.pdf');
      }
    });
  }
},

'protect-pdf':{
  a:PDFA,l:['pjs','jspdf'],
  n:'Encrypts your PDF with a user password so it cannot be opened without entering the password.',
  customUI:function(ctx){
    var box=N('div','ctb-ws');box.hidden=true;
    box.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Set PDF Encryption Password</span><span class="ctb-badge">AES/RC4 Encrypted</span></div>'
      +'<div class="ctb-pw-row">'
      +'<div class="ctb-pw-box"><label for="ctb-prot-pw1">Password</label><div class="ctb-pw-inp"><input id="ctb-prot-pw1" type="password" placeholder="Enter password"/><button type="button" class="ctb-pw-eye">Show</button></div></div>'
      +'<div class="ctb-pw-box"><label for="ctb-prot-pw2">Confirm Password</label><div class="ctb-pw-inp"><input id="ctb-prot-pw2" type="password" placeholder="Re-enter password"/><button type="button" class="ctb-pw-eye">Show</button></div></div>'
      +'</div>';
    var pw1=box.querySelector('#ctb-prot-pw1'),pw2=box.querySelector('#ctb-prot-pw2');
    [].forEach.call(box.querySelectorAll('.ctb-pw-eye'),function(btn){
      btn.onclick=function(){var inp=btn.previousElementSibling;var show=inp.type==='password';inp.type=show?'text':'password';btn.textContent=show?'Hide':'Show'};
    });
    ctx.afterList(box);
    ctx.onFiles(function(fs){box.hidden=!fs.length;if(fs.length)pw1.focus()});
    ctx.setRun('Protect PDF',async function(fs,o,out){
      var p1=pw1.value,p2=pw2.value;
      if(!p1)throw new Error('Please enter a password.');
      if(p1!==p2)throw new Error('Passwords do not match. Please enter the same password in both fields.');
      var d=await pdfDoc(fs[0]),J=window.jspdf.jsPDF,doc;
      for(var i=1;i<=d.numPages;i++){
        st('Encrypting page '+i+' of '+d.numPages+'…');
        var p=await d.getPage(i),v=p.getViewport({scale:1}),c=await pcv(p,2),or=v.width>v.height?'l':'p';
        if(i==1)doc=new J({unit:'pt',format:[v.width,v.height],orientation:or,encryption:{userPassword:p1,ownerPassword:p1,userPermissions:['print']}});
        else doc.addPage([v.width,v.height],or);
        doc.addImage(c.toDataURL('image/jpeg',.88),'JPEG',0,0,v.width,v.height);
      }
      out(doc.output('blob'),bn(fs[0])+'-protected.pdf');
    });
  }
},

'ocr-pdf':{
  a:'application/pdf,image/*',m:1,l:['tess','pdf','pjs'],
  n:'Supports Bengali (বাংলা), Bengali + English, and other languages with high-resolution preprocessing for accurate কার, ফলা, যুক্তাক্ষর and numerals.',
  o:[['lg','Recognition Language','',Object.keys(LG)],['enhance','Scan Enhancement','',['Auto-enhance contrast (recommended)','Original scan']]],
  run:async function(fs,o,out){
    var langCode=LG[o.lg]||'ben+eng';
    var w=await Tesseract.createWorker(langCode,1,{langPath:'https://tessdata.projectnaptha.com/4.0.0'});
    var m=await PDFLib.PDFDocument.create(),tx='',n=0;
    try{
      for(var f of fs){
        var cs=[];
        if(f.type=='application/pdf'||/\.pdf$/i.test(f.name)){
          var d=await pdfDoc(f);
          for(var i=1;i<=d.numPages;i++)cs.push(await pcv(await d.getPage(i),2.8));
        }else{
          var b=await bm(f),scale=b.width<1400?2:1,c=cv(Math.round(b.width*scale),Math.round(b.height*scale));
          var ctx2=c.getContext('2d');ctx2.fillStyle='#fff';ctx2.fillRect(0,0,c.width,c.height);ctx2.drawImage(b,0,0,c.width,c.height);
          cs.push(c);
        }
        for(var c2 of cs){
          n++;st('Recognizing page '+n+' ('+langCode+')…');
          if(o.enhance.indexOf('Auto')===0){
            var x2=c2.getContext('2d'),id=x2.getImageData(0,0,c2.width,c2.height),px=id.data;
            for(var k=0;k<px.length;k+=4){
              var g=0.299*px[k]+0.587*px[k+1]+0.114*px[k+2];
              g=g<165?Math.max(0,g*0.75):Math.min(255,g*1.12);
              px[k]=px[k+1]=px[k+2]=g;
            }
            x2.putImageData(id,0,0);
          }
          var r=await w.recognize(c2,{},{pdf:true});
          var pageTxt=(r.data.text||'').normalize('NFC');
          tx+=(n>1?'\n--- Page '+n+' ---\n':'')+pageTxt+'\n';
          if(r.data.pdf){
            var s=await PL(new Uint8Array(r.data.pdf));
            (await m.copyPages(s,s.getPageIndices())).forEach(function(p){m.addPage(p)});
          }
        }
      }
    }finally{await w.terminate()}
    out(await PB(m),bn(fs[0])+'-searchable.pdf');
    out(new Blob(['\uFEFF'+tx],{type:'text/plain;charset=utf-8'}),bn(fs[0])+'-text.txt');
    return tx.trim();
  }
},

'crop-pdf':{
  a:PDFA,l:['pjs','pdf'],
  n:'Drag or resize the crop selection box directly on the PDF preview, or fine-tune margins in points below.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Interactive PDF Cropper</span><div style="display:flex;gap:6px;align-items:center"><button type="button" class="btn sm" id="ctb-cp-prev">◀ Prev</button><span class="ctb-badge" id="ctb-cp-pg">Page 1 / 1</span><button type="button" class="btn sm" id="ctb-cp-next">Next ▶</button><button type="button" class="btn sm" id="ctb-cp-rst">Reset Box</button></div></div>'
      +'<div style="text-align:center;overflow:auto;padding:6px 0"><div class="ctb-crop-stage" id="ctb-cp-stage"><canvas id="ctb-cp-cv"></canvas><div class="ctb-crop-box" id="ctb-cp-box"><div class="ctb-crop-grid"></div><span class="ctb-hdl nw" data-h="nw"></span><span class="ctb-hdl ne" data-h="ne"></span><span class="ctb-hdl sw" data-h="sw"></span><span class="ctb-hdl se" data-h="se"></span><span class="ctb-hdl n" data-h="n"></span><span class="ctb-hdl s" data-h="s"></span><span class="ctb-hdl w" data-h="w"></span><span class="ctb-hdl e" data-h="e"></span></div></div></div>'
      +'<details style="margin-top:12px"><summary style="font-size:13px;font-weight:700;cursor:pointer">Advanced Numerical Margins (pt)</summary><div class="ctb-ctrl-grid" style="margin-top:8px">'
      +'<label>Top (pt)<input type="number" id="ctb-cp-t" value="0" min="0"/></label>'
      +'<label>Bottom (pt)<input type="number" id="ctb-cp-b" value="0" min="0"/></label>'
      +'<label>Left (pt)<input type="number" id="ctb-cp-l" value="0" min="0"/></label>'
      +'<label>Right (pt)<input type="number" id="ctb-cp-r" value="0" min="0"/></label>'
      +'<label>Apply to<select id="ctb-cp-scope"><option value="all">All pages</option><option value="cur">Current page only</option></select></label>'
      +'</div></details>'
      +'<div class="acts" style="margin-top:12px"><button type="button" class="btn" id="ctb-cp-preview-btn">Preview Cropped Page</button></div>'
      +'<div id="ctb-cp-resprev" style="margin-top:12px;text-align:center" hidden></div>';
    ctx.afterList(ws);
    var doc=null,curPage=1,ptW=595,ptH=842,boxState={x:0.08,y:0.08,w:0.84,h:0.84};
    var stage=ws.querySelector('#ctb-cp-stage'),cvEl=ws.querySelector('#ctb-cp-cv'),boxEl=ws.querySelector('#ctb-cp-box');
    var inT=ws.querySelector('#ctb-cp-t'),inB=ws.querySelector('#ctb-cp-b'),inL=ws.querySelector('#ctb-cp-l'),inR=ws.querySelector('#ctb-cp-r'),resPrev=ws.querySelector('#ctb-cp-resprev');
    function syncInputsFromBox(){inL.value=Math.round(boxState.x*ptW);inR.value=Math.round((1-boxState.x-boxState.w)*ptW);inT.value=Math.round(boxState.y*ptH);inB.value=Math.round((1-boxState.y-boxState.h)*ptH)}
    function syncBoxFromInputs(){var l=Math.max(0,+inL.value||0),r=Math.max(0,+inR.value||0),t=Math.max(0,+inT.value||0),b=Math.max(0,+inB.value||0);if(l+r>=ptW-20||t+b>=ptH-20)return;boxState.x=l/ptW;boxState.y=t/ptH;boxState.w=(ptW-l-r)/ptW;boxState.h=(ptH-t-b)/ptH;renderBox()}
    function renderBox(){boxEl.style.left=(boxState.x*100)+'%';boxEl.style.top=(boxState.y*100)+'%';boxEl.style.width=(boxState.w*100)+'%';boxEl.style.height=(boxState.h*100)+'%'}
    [inT,inB,inL,inR].forEach(function(el2){el2.addEventListener('input',syncBoxFromInputs)});
    var drag=null;
    boxEl.addEventListener('pointerdown',function(e){e.preventDefault();drag={h:e.target.getAttribute('data-h')||'move',sx:e.clientX,sy:e.clientY,orig:Object.assign({},boxState)};boxEl.setPointerCapture(e.pointerId)});
    boxEl.addEventListener('pointermove',function(e){
      if(!drag)return;var rect=stage.getBoundingClientRect(),dx=(e.clientX-drag.sx)/rect.width,dy=(e.clientY-drag.sy)/rect.height,o=drag.orig,minS=0.06;
      if(drag.h==='move'){boxState.x=Math.min(1-o.w,Math.max(0,o.x+dx));boxState.y=Math.min(1-o.h,Math.max(0,o.y+dy))}
      else{
        var nx=o.x,ny=o.y,nw=o.w,nh=o.h;
        if(drag.h.indexOf('w')>-1){var adx=Math.min(o.w-minS,Math.max(-o.x,dx));nx=o.x+adx;nw=o.w-adx}
        if(drag.h.indexOf('e')>-1){nw=Math.min(1-o.x,Math.max(minS,o.w+dx))}
        if(drag.h.indexOf('n')>-1){var ady=Math.min(o.h-minS,Math.max(-o.y,dy));ny=o.y+ady;nh=o.h-ady}
        if(drag.h.indexOf('s')>-1){nh=Math.min(1-o.y,Math.max(minS,o.h+dy))}
        boxState={x:nx,y:ny,w:nw,h:nh};
      }
      renderBox();syncInputsFromBox();
    });
    boxEl.addEventListener('pointerup',function(){drag=null});
    async function renderPage(num){
      if(!doc)return;curPage=Math.min(Math.max(1,num),doc.numPages);
      ws.querySelector('#ctb-cp-pg').textContent='Page '+curPage+' / '+doc.numPages;
      var p=await doc.getPage(curPage),v1=p.getViewport({scale:1});ptW=v1.width;ptH=v1.height;
      var sc=Math.min(1.4,560/ptW),vp=p.getViewport({scale:sc});
      cvEl.width=Math.round(vp.width);cvEl.height=Math.round(vp.height);
      var x=cvEl.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cvEl.width,cvEl.height);
      await p.render({canvasContext:x,viewport:vp}).promise;renderBox();syncInputsFromBox();
    }
    ws.querySelector('#ctb-cp-prev').onclick=function(){renderPage(curPage-1)};
    ws.querySelector('#ctb-cp-next').onclick=function(){renderPage(curPage+1)};
    ws.querySelector('#ctb-cp-rst').onclick=function(){boxState={x:0,y:0,w:1,h:1};renderBox();syncInputsFromBox();resPrev.hidden=true};
    ws.querySelector('#ctb-cp-preview-btn').onclick=function(){
      var sx=Math.round(boxState.x*cvEl.width),sy=Math.round(boxState.y*cvEl.height),sw=Math.max(10,Math.round(boxState.w*cvEl.width)),sh=Math.max(10,Math.round(boxState.h*cvEl.height));
      var pc=cv(sw,sh);pc.getContext('2d').drawImage(cvEl,sx,sy,sw,sh,0,0,sw,sh);
      resPrev.innerHTML='<p class="sub" style="margin-bottom:6px;font-weight:700">Cropped Preview (Page '+curPage+')</p><img src="'+pc.toDataURL()+'" style="max-width:100%;max-height:260px;border:1px solid var(--line);border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.1)"/>';
      resPrev.hidden=false;
    };
    ctx.onFiles(async function(fs){resPrev.hidden=true;if(!fs.length){ws.hidden=true;doc=null;return}ws.hidden=false;boxState={x:0.06,y:0.06,w:0.88,h:0.88};doc=await pdfDoc(fs[0]);await renderPage(1)});
    ctx.setRun('Apply Crop & Download PDF',async function(fs,o,out){
      var d=await PL(await ab(fs[0])),pages=d.getPages(),scope=ws.querySelector('#ctb-cp-scope').value;
      pages.forEach(function(p,idx){
        if(scope==='cur'&&idx!==curPage-1)return;
        var s=p.getSize(),l=boxState.x*s.width,r=(1-boxState.x-boxState.w)*s.width,t=boxState.y*s.height,b=(1-boxState.y-boxState.h)*s.height,w=s.width-l-r,h=s.height-t-b;
        if(w<15||h<15)throw new Error('The selected crop area is too small.');
        p.setCropBox(l,b,w,h);p.setMediaBox(l,b,w,h);
      });
      out(await PB(d),bn(fs[0])+'-cropped.pdf');
    });
  }
},

'redact-pdf':{
  a:PDFA,l:['pjs','pdf'],
  n:'Searches inside the PDF text layer, previews exact matches, and permanently burns black redactions into the page so underlying text cannot be copied or recovered.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Search & Redact Sensitive Text</span><span class="ctb-badge" id="ctb-rd-stat">Ready</span></div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="ctb-rd-q" type="text" placeholder="Enter exact word or phrase to redact (comma-separated for multiple)" style="flex:1;min-width:220px;padding:10px 12px;border:1px solid var(--line);border-radius:9px;font:inherit"/><button type="button" class="btn" id="ctb-rd-find">Find Matches</button></div>'
      +'<div id="ctb-rd-res" style="margin-top:10px"></div>';
    ctx.afterList(ws);
    var qInp=ws.querySelector('#ctb-rd-q'),findBtn=ws.querySelector('#ctb-rd-find'),resDiv=ws.querySelector('#ctb-rd-res'),stat=ws.querySelector('#ctb-rd-stat');
    var curFile=null,foundMatches=[];
    async function searchMatches(f){
      var terms=qInp.value.split(',').map(function(s){return s.trim()}).filter(Boolean);
      if(!terms.length)throw new Error('Enter at least one word or phrase to search.');
      var d=await pdfDoc(f),matches=[];
      for(var i=1;i<=d.numPages;i++){
        var pg=await d.getPage(i),tc=await pg.getTextContent();
        tc.items.forEach(function(it,itemIdx){
          if(!it.str)return;
          var lo=it.str.toLowerCase();
          terms.forEach(function(term){
            var tLo=term.toLowerCase(),pos=lo.indexOf(tLo);
            while(pos>-1){matches.push({page:i,itemIdx:itemIdx,start:pos,len:term.length,term:term,context:it.str,checked:true});pos=lo.indexOf(tLo,pos+term.length)}
          });
        });
      }
      return matches;
    }
    findBtn.onclick=async function(){
      if(!curFile)return;
      resDiv.innerHTML='<p class="sub">Searching PDF content…</p>';
      try{
        foundMatches=await searchMatches(curFile);
        if(!foundMatches.length){stat.textContent='0 matches';resDiv.innerHTML='<div class="alert" style="margin:0">Text not found in this PDF. No redaction will be applied.</div>';return}
        stat.textContent=foundMatches.length+' match'+(foundMatches.length>1?'es':'')+' found';
        var html='<p style="font-size:13px;font-weight:700;margin:0 0 6px;color:#15803d">✓ Found '+foundMatches.length+' match'+(foundMatches.length>1?'es':'')+'. Uncheck any match you want to keep:</p><div class="ctb-match-list">';
        foundMatches.forEach(function(m,idx){html+='<label class="ctb-match-item"><input type="checkbox" data-m="'+idx+'" checked="checked"/> <span class="ctb-badge">Page '+m.page+'</span> <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">…'+esc(m.context)+'…</span></label>'});
        html+='</div>';resDiv.innerHTML=html;
        [].forEach.call(resDiv.querySelectorAll('input[type=checkbox]'),function(cb){cb.onchange=function(){foundMatches[+cb.getAttribute('data-m')].checked=cb.checked}});
      }catch(e){resDiv.innerHTML='<div class="alert" style="margin:0">⚠ '+esc(e.message)+'</div>'}
    };
    ctx.onFiles(function(fs){curFile=fs[0]||null;foundMatches=[];resDiv.innerHTML='';stat.textContent='Ready';ws.hidden=!curFile});
    ctx.setRun('Apply Redaction & Download PDF',async function(fs,o,out){
      var matches=foundMatches.length?foundMatches:await searchMatches(fs[0]);
      var active=matches.filter(function(m){return m.checked});
      if(!active.length)throw new Error('Text not found (or no matches selected). PDF was not modified.');
      var d=await raster(fs[0],'',2,.88,async function(x,vp,pg){
        var pNum=pg.pageNumber,pageMatches=active.filter(function(m){return m.page===pNum});
        if(!pageMatches.length)return;
        var tc=await pg.getTextContent();
        pageMatches.forEach(function(m){
          var it=tc.items[m.itemIdx];if(!it)return;
          var tr=pdfjsLib.Util.transform(vp.transform,it.transform),fs2=Math.hypot(tr[2],tr[3]),L2=Math.max(1,it.str.length),wd=it.width*vp.scale;
          x.fillStyle='#000000';x.fillRect(tr[4]+wd*m.start/L2-2,tr[5]-fs2*0.88,wd*m.len/L2+4,fs2*1.15);
        });
      });
      out(await PB(d),bn(fs[0])+'-redacted.pdf','('+active.length+' redaction'+(active.length>1?'s':'')+' applied)');
    });
  }
},

'remove-pages':{
  a:PDFA,l:['pjs','pdf'],
  n:'Click or tap the pages you want to delete. Remaining pages keep their exact content and order.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Select Pages to Remove <span class="ctb-badge" id="ctb-rm-cnt">0 selected</span></span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" id="ctb-rm-all">Select All</button><button type="button" class="btn sm" id="ctb-rm-clr">Clear Selection</button></div></div><div class="ctb-grid-cards" id="ctb-rm-grid"></div>';
    ctx.afterList(ws);
    var grid=ws.querySelector('#ctb-rm-grid'),cnt=ws.querySelector('#ctb-rm-cnt'),selected=new Set(),totalPages=0;
    function updateStat(){
      cnt.textContent=selected.size+' to remove · '+(totalPages-selected.size)+' remaining';
      [].forEach.call(grid.children,function(card){var idx=+card.getAttribute('data-i'),isDel=selected.has(idx);card.className='ctb-pcard'+(isDel?' del':'');card.querySelector('.pchk').textContent=isDel?'✕':''});
    }
    ws.querySelector('#ctb-rm-all').onclick=function(){for(var i=0;i<totalPages;i++)selected.add(i);updateStat()};
    ws.querySelector('#ctb-rm-clr').onclick=function(){selected.clear();updateStat()};
    ctx.onFiles(async function(fs){
      grid.innerHTML='';selected.clear();if(!fs.length){ws.hidden=true;return}ws.hidden=false;
      var doc=await pdfDoc(fs[0]);totalPages=doc.numPages;updateStat();
      for(var i=1;i<=totalPages;i++){
        var p=await doc.getPage(i),c=await pcv(p,0.45),card=N('div','ctb-pcard');card.setAttribute('data-i',i-1);
        card.innerHTML='<span class="pchk"></span><img src="'+c.toDataURL('image/jpeg',.75)+'" alt="Page '+i+'"/><div class="pnum">Page '+i+'</div>';
        (function(idx){card.onclick=function(){if(selected.has(idx))selected.delete(idx);else selected.add(idx);updateStat()}})(i-1);
        grid.appendChild(card);
      }
    });
    ctx.setRun('Remove Selected Pages',async function(fs,o,out){
      if(!selected.size)throw new Error('Select at least one page to remove.');
      if(selected.size>=totalPages)throw new Error('You cannot remove every page from the PDF.');
      var s=await PL(await ab(fs[0])),keep=[];for(var i=0;i<totalPages;i++)if(!selected.has(i))keep.push(i);
      var d=await PDFLib.PDFDocument.create();(await d.copyPages(s,keep)).forEach(function(p){d.addPage(p)});
      out(await PB(d),bn(fs[0])+'-edited.pdf','('+keep.length+' page'+(keep.length>1?'s':'')+' kept)');
    });
  }
},

'zip-extractor':{
  a:'.zip,application/zip,application/x-zip-compressed',l:['zip'],
  n:'Inspects your ZIP archive, displays internal files and folders, and extracts selected or all files.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Archive Contents <span class="ctb-badge" id="ctb-zp-cnt">0 files</span></span><div style="display:flex;gap:6px"><button type="button" class="btn sm" id="ctb-zp-all">Select All</button><button type="button" class="btn sm" id="ctb-zp-none">Deselect All</button></div></div><ul class="ctb-zip-list" id="ctb-zp-list"></ul>';
    ctx.afterList(ws);
    var ul=ws.querySelector('#ctb-zp-list'),cnt=ws.querySelector('#ctb-zp-cnt'),entries=[];
    function syncCount(){var sel=entries.filter(function(e){return e.checked}).length;cnt.textContent=sel+' of '+entries.length+' selected'}
    ws.querySelector('#ctb-zp-all').onclick=function(){entries.forEach(function(e){e.checked=true;e.cb.checked=true});syncCount()};
    ws.querySelector('#ctb-zp-none').onclick=function(){entries.forEach(function(e){e.checked=false;e.cb.checked=false});syncCount()};
    ctx.onFiles(async function(fs){
      ul.innerHTML='';entries=[];if(!fs.length){ws.hidden=true;return}ws.hidden=false;await L('zip');
      var z=await JSZip.loadAsync(fs[0]);
      Object.keys(z.files).forEach(function(path){
        var entry=z.files[path];if(entry.dir)return;
        var item={path:path,name:path.split('/').pop(),entry:entry,checked:true};
        var li=N('li','ctb-zip-item'),cb=N('input');cb.type='checkbox';cb.checked=true;cb.onchange=function(){item.checked=cb.checked;syncCount()};item.cb=cb;
        var dlBtn=N('button','btn sm','⬇ Save');dlBtn.type='button';
        dlBtn.onclick=async function(){var blob=await entry.async('blob');var a=N('a');a.href=URL.createObjectURL(blob);a.download=item.name;a.click()};
        li.appendChild(cb);li.appendChild(N('span','zname',esc(path)));li.appendChild(dlBtn);ul.appendChild(li);entries.push(item);
      });
      if(!entries.length)ul.innerHTML='<li class="ctb-zip-item">This ZIP archive contains no files.</li>';
      syncCount();
    });
    ctx.setRun('Extract Selected Files',async function(fs,o,out){
      var picked=entries.filter(function(e){return e.checked});
      if(!picked.length)throw new Error('Select at least one file from the archive to extract.');
      for(var i=0;i<picked.length;i++){st('Extracting '+(i+1)+' of '+picked.length+': '+picked[i].name);out(await picked[i].entry.async('blob'),picked[i].name)}
    });
  }
},

'collage-maker':{
  a:IMG,m:1,
  n:'Upload 2 to 9 images, choose a grid layout (2, 3, 4, 6, or 9 photos), reorder photos, customize spacing and borders, and create your collage.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Collage Studio</span><span class="ctb-badge" id="ctb-cl-cnt">0 images</span></div>'
      +'<div style="font-size:13px;font-weight:700;margin-bottom:4px">Layout Preset:</div>'
      +'<div class="ctb-col-presets" id="ctb-cl-presets">'
      +'<button type="button" class="ctb-col-preset act" data-cols="2">2-Photo Split</button>'
      +'<button type="button" class="ctb-col-preset" data-cols="3">3-Photo Strip</button>'
      +'<button type="button" class="ctb-col-preset" data-cols="2x2">4-Photo Grid (2×2)</button>'
      +'<button type="button" class="ctb-col-preset" data-cols="3x2">6-Photo Grid (3×2)</button>'
      +'<button type="button" class="ctb-col-preset" data-cols="3x3">9-Photo Grid (3×3)</button></div>'
      +'<div class="ctb-ctrl-grid">'
      +'<label>Spacing / Gap (px)<input type="range" id="ctb-cl-gap" min="0" max="40" value="14"/></label>'
      +'<label>Corner Radius (px)<input type="range" id="ctb-cl-rad" min="0" max="40" value="8"/></label>'
      +'<label>Background Color<input type="color" id="ctb-cl-bg" value="#ffffff"/></label></div>'
      +'<div id="ctb-cl-order" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"></div>'
      +'<div style="margin-top:14px;text-align:center"><canvas id="ctb-cl-prev" style="max-width:100%;max-height:340px;border-radius:10px;border:1px solid var(--line);box-shadow:0 4px 14px rgba(0,0,0,.08)"></canvas></div>';
    ctx.afterList(ws);
    var bitmaps=[],preset='2',prevCv=ws.querySelector('#ctb-cl-prev'),orderDiv=ws.querySelector('#ctb-cl-order');
    var gapInp=ws.querySelector('#ctb-cl-gap'),radInp=ws.querySelector('#ctb-cl-rad'),bgInp=ws.querySelector('#ctb-cl-bg');
    [].forEach.call(ws.querySelectorAll('.ctb-col-preset'),function(btn){
      btn.onclick=function(){[].forEach.call(ws.querySelectorAll('.ctb-col-preset'),function(b){b.classList.remove('act')});btn.classList.add('act');preset=btn.getAttribute('data-cols');renderCollage(prevCv,360)};
    });
    [gapInp,radInp,bgInp].forEach(function(el2){el2.addEventListener('input',function(){renderCollage(prevCv,360)})});
    function renderOrderBar(){
      orderDiv.innerHTML='';
      bitmaps.forEach(function(item,idx){
        var pill=N('div','','<span style="font-size:12px;font-weight:700">#'+(idx+1)+' '+esc(item.name.slice(0,12))+'</span>');
        pill.style.cssText='display:flex;align-items:center;gap:4px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:4px 8px';
        if(idx>0){var l=N('button','btn sm','◀');l.type='button';l.style.padding='2px 6px';l.style.minHeight='24px';l.onclick=function(){var t=bitmaps[idx-1];bitmaps[idx-1]=bitmaps[idx];bitmaps[idx]=t;renderOrderBar();renderCollage(prevCv,360)};pill.appendChild(l)}
        if(idx<bitmaps.length-1){var r=N('button','btn sm','▶');r.type='button';r.style.padding='2px 6px';r.style.minHeight='24px';r.onclick=function(){var t=bitmaps[idx+1];bitmaps[idx+1]=bitmaps[idx];bitmaps[idx]=t;renderOrderBar();renderCollage(prevCv,360)};pill.appendChild(r)}
        orderDiv.appendChild(pill);
      });
    }
    function renderCollage(targetCv,cellSize){
      if(!bitmaps.length)return;
      var cols=preset==='2'?2:(preset==='3'?3:(preset==='2x2'?2:3));
      var maxItems=preset==='2'?2:(preset==='3'?3:(preset==='2x2'?4:(preset==='3x2'?6:9)));
      var items=bitmaps.slice(0,Math.max(maxItems,bitmaps.length===1?1:maxItems));
      if(bitmaps.length<maxItems)items=bitmaps;
      var rows=Math.max(1,Math.ceil(items.length/cols));
      var g=Math.round((+gapInp.value||0)*(cellSize/600)),rad=Math.round((+radInp.value||0)*(cellSize/600));
      targetCv.width=cols*cellSize+g*(cols+1);targetCv.height=rows*cellSize+g*(rows+1);
      var x=targetCv.getContext('2d');x.fillStyle=bgInp.value||'#ffffff';x.fillRect(0,0,targetCv.width,targetCv.height);
      items.forEach(function(item,i){
        var cx=g+(i%cols)*(cellSize+g),cy=g+Math.floor(i/cols)*(cellSize+g),r=fit(item.bm,cellSize,cellSize);
        x.save();if(rad>0){x.beginPath();if(x.roundRect)x.roundRect(cx,cy,cellSize,cellSize,rad);else x.rect(cx,cy,cellSize,cellSize);x.clip()}
        x.drawImage(item.bm,r[0],r[1],r[2],r[3],cx,cy,cellSize,cellSize);x.restore();
      });
    }
    ctx.onFiles(async function(fs){
      ws.querySelector('#ctb-cl-cnt').textContent=fs.length+' image'+(fs.length===1?'':'s');
      if(!fs.length){ws.hidden=true;bitmaps=[];return}
      ws.hidden=false;bitmaps=[];for(var f of fs)bitmaps.push({name:f.name,bm:await bm(f)});
      preset=fs.length>=9?'3x3':(fs.length>=6?'3x2':(fs.length>=4?'2x2':(fs.length===3?'3':'2')));
      [].forEach.call(ws.querySelectorAll('.ctb-col-preset'),function(b){b.classList.toggle('act',b.getAttribute('data-cols')===preset)});
      renderOrderBar();renderCollage(prevCv,360);
    });
    ctx.setRun('Create Collage',async function(fs,o,out){
      if(bitmaps.length<2)throw new Error('Please upload at least two images to create a collage.');
      var outCv=cv(100,100);renderCollage(outCv,800);out(await tb(outCv,'image/png'),'collage.png');
    });
  }
},

'qr-code-reader':{
  a:IMG,
  n:'Scans uploaded QR code images using native browser decoding and multi-scale jsQR detection.',
  run:async function(fs){
    var b=await bm(fs[0]);
    if('BarcodeDetector' in window){
      try{var bd=new window.BarcodeDetector({formats:['qr_code']});var codes=await bd.detect(b);if(codes&&codes.length&&codes[0].rawValue)return codes[0].rawValue}catch(e){}
    }
    await L('jsqr');
    var scales=[1,0.65,1.5];
    for(var si=0;si<scales.length;si++){
      var baseScale=Math.min(1,1600/Math.max(b.width,b.height))*scales[si];
      var w=Math.max(60,Math.round(b.width*baseScale)),h=Math.max(60,Math.round(b.height*baseScale));
      var c=cv(w,h),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(b,0,0,w,h);
      var id=x.getImageData(0,0,w,h),r=window.jsQR(id.data,w,h,{inversionAttempts:'attemptBoth'});
      if(r&&r.data)return r.data;
    }
    throw new Error('No QR code was detected in this image. Please try a sharper, well-lit image.');
  }
},

'pdf-to-word':{
  a:PDFA,m:1,l:['pjs','zip'],
  n:'Extracts headings, paragraphs, tables, and page breaks into a structured Microsoft Word (.docx) document.',
  run:async function(fs,o,out){
    for(var f of fs){
      var d=await pdfDoc(f),blocks=[],hasText=false;
      for(var i=1;i<=d.numPages;i++){
        st('Structuring page '+i+' of '+d.numPages+'…');
        var pg=await d.getPage(i),tc=await pg.getTextContent(),vp=pg.getViewport({scale:1});
        var items=tc.items.filter(function(it){return it.str&&it.str.trim()});
        if(!items.length)continue;hasText=true;
        items.sort(function(a,b){return b.transform[5]-a.transform[5]||a.transform[4]-b.transform[4]});
        var rows=[];
        items.forEach(function(it){
          var y=it.transform[5],fsz=Math.hypot(it.transform[0],it.transform[1])||11;
          var r=rows.find(function(rw){return Math.abs(rw.y-y)<=Math.max(4,fsz*0.4)});
          if(!r){r={y:y,maxFont:fsz,items:[]};rows.push(r)}
          r.maxFont=Math.max(r.maxFont,fsz);r.items.push(it);
        });
        rows.sort(function(a,b){return b.y-a.y});
        var tableBuffer=[];
        function flushTable(){
          if(tableBuffer.length>=2)blocks.push({type:'table',rows:tableBuffer});
          else if(tableBuffer.length===1)blocks.push({text:tableBuffer[0].join('   ')});
          tableBuffer=[];
        }
        rows.forEach(function(r){
          r.items.sort(function(a,b){return a.transform[4]-b.transform[4]});
          var cells=[],cur='',lastX=null,firstX=r.items[0].transform[4];
          r.items.forEach(function(it){
            var x0=it.transform[4];
            if(lastX!==null&&(x0-lastX)>22){cells.push(cur.trim());cur=''}
            else if(lastX!==null&&(x0-lastX)>1.8&&!/\s$/.test(cur))cur+=' ';
            cur+=it.str;lastX=x0+(it.width||0);
          });
          if(cur.trim())cells.push(cur.trim());
          if(cells.length>=2)tableBuffer.push(cells);
          else{
            flushTable();
            var lineText=cells[0]||'',heading=r.maxFont>=18?1:(r.maxFont>=14?2:0),align=(firstX>vp.width*0.32&&lastX<vp.width*0.72)?'center':'left';
            blocks.push({text:lineText,heading:heading,align:align});
          }
        });
        flushTable();
        if(i<d.numPages)blocks.push({type:'pageBreak'});
      }
      if(!hasText)throw new Error('No selectable text found. This looks like a scanned PDF; use OCR PDF first.');
      out(await mkdocxRich(blocks),bn(f)+'.docx');
    }
  }
},

'excel-to-pdf':{
  a:'.xlsx,.xls,.csv',m:1,l:['xl','h2c','pdf'],
  n:'Preserves formula totals, currency and number formatting, borders, and page scaling across all sheets.',
  run:async function(fs,o,out){
    for(var f of fs){
      var wb=XLSX.read(await ab(f),{type:'array',cellFormula:true,cellNF:true,cellStyles:true});
      var htmlParts=wb.SheetNames.map(function(sheetName,sIdx){
        var ws=wb.Sheets[sheetName];if(!ws||!ws['!ref'])return'';
        var range=XLSX.utils.decode_range(ws['!ref']);
        function resolveCell(r,c){
          var addr=XLSX.utils.encode_cell({r:r,c:c}),cell=ws[addr];
          if(!cell)return{txt:'',num:false};
          if(cell.w!=null&&cell.w!=='')return{txt:cell.w,num:cell.t==='n'};
          if(cell.v!=null&&cell.v!==''){
            if(cell.t==='n'){
              var fmt=cell.z||'',isCur=/[$€£¥৳]/.test(fmt),isPct=/%/.test(fmt);
              var valStr=isPct?(cell.v*100).toFixed(2)+'%':cell.v.toLocaleString(undefined,{maximumFractionDigits:2});
              if(isCur)valStr=(fmt.match(/[$€£¥৳]/)||['$'])[0]+valStr;
              return{txt:valStr,num:true};
            }
            return{txt:String(cell.v),num:false};
          }
          if(cell.f){
            var m=cell.f.toUpperCase().match(/^(SUM|AVERAGE|COUNT|MIN|MAX)\(([A-Z]+\d+):([A-Z]+\d+)\)$/);
            if(m){
              var fn=m[1],s=XLSX.utils.decode_cell(m[2]),e=XLSX.utils.decode_cell(m[3]),vals=[];
              for(var rr=s.r;rr<=e.r;rr++)for(var cc=s.c;cc<=e.c;cc++){var vObj=resolveCell(rr,cc),nVal=parseFloat(String(vObj.txt).replace(/[^0-9.-]/g,''));if(!isNaN(nVal))vals.push(nVal)}
              var res=0;
              if(fn==='SUM')res=vals.reduce(function(a,b){return a+b},0);
              else if(fn==='AVERAGE')res=vals.length?vals.reduce(function(a,b){return a+b},0)/vals.length:0;
              else if(fn==='COUNT')res=vals.length;
              else if(fn==='MIN')res=vals.length?Math.min.apply(null,vals):0;
              else if(fn==='MAX')res=vals.length?Math.max.apply(null,vals):0;
              var curSym=(cell.z&&cell.z.match(/[$€£¥৳]/))?cell.z.match(/[$€£¥৳]/)[0]:'';
              return{txt:curSym+res.toLocaleString(undefined,{minimumFractionDigits:curSym?2:0,maximumFractionDigits:2}),num:true};
            }
          }
          return{txt:'',num:false};
        }
        var tbl='<div style="'+(sIdx>0?'page-break-before:always;':'')+'margin-bottom:18px"><h2 style="margin:0 0 10px;font-size:18px;color:#0f172a">'+xe(sheetName)+'</h2><table style="width:100%;border-collapse:collapse;font-size:12px">';
        for(var r=range.s.r;r<=range.e.r;r++){
          tbl+='<tr>';var isHeader=(r===range.s.r);
          for(var c=range.s.c;c<=range.e.c;c++){
            var info=resolveCell(r,c),tag=isHeader?'th':'td',align=info.num?'text-align:right;':'text-align:left;',bg=isHeader?'background:#e2e8f0;font-weight:700;':'';
            tbl+='<'+tag+' style="border:1px solid #94a3b8;padding:6px 8px;'+align+bg+'">'+xe(info.txt)+'</'+tag+'>';
          }
          tbl+='</tr>';
        }
        return tbl+'</table></div>';
      });
      await hpdf(htmlParts.join(''),out,bn(f)+'.pdf');
    }
  }
},

'html-to-pdf':{
  t:1,noOut:1,l:['h2c','pdf'],btn:'Convert HTML to PDF',
  n:'Supports full HTML/CSS, tables, and explicit page breaks (use style="page-break-before: always;" or class="page-break").',
  o:[['ps','Page Size','',['A4','Letter']]],
  run:async function(v,o,out){await hpdf(v,out,'document.pdf',{pageSize:o.ps||'A4'})}
},

'extract-pages':{
  a:PDFA,l:['pjs','pdf'],
  n:'Click or tap pages to select them for extraction, or enter a custom page range below.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Select Pages to Extract <span class="ctb-badge" id="ctb-ex-cnt">0 of 0 selected</span></span><div style="display:flex;gap:6px"><button type="button" class="btn sm" id="ctb-ex-all">Select All</button><button type="button" class="btn sm" id="ctb-ex-clr">Clear</button></div></div><div class="ctb-grid-cards" id="ctb-ex-grid"></div><div class="opt" style="margin-top:12px"><label>Manual page range (optional): <input type="text" id="ctb-ex-rng" placeholder="e.g. 1-3, 5"/></label></div>';
    ctx.afterList(ws);
    var grid=ws.querySelector('#ctb-ex-grid'),cnt=ws.querySelector('#ctb-ex-cnt'),rngInp=ws.querySelector('#ctb-ex-rng'),selected=new Set(),totalPages=0;
    function syncUI(){
      cnt.textContent=selected.size+' of '+totalPages+' selected';
      [].forEach.call(grid.children,function(card){var idx=+card.getAttribute('data-i'),on=selected.has(idx);card.className='ctb-pcard'+(on?' sel':'');card.querySelector('.pchk').textContent=on?'✓':''});
    }
    rngInp.addEventListener('input',function(){if(!rngInp.value.trim())return;try{selected=new Set(pick(rngInp.value,totalPages));syncUI()}catch(e){}});
    ws.querySelector('#ctb-ex-all').onclick=function(){for(var i=0;i<totalPages;i++)selected.add(i);rngInp.value='';syncUI()};
    ws.querySelector('#ctb-ex-clr').onclick=function(){selected.clear();rngInp.value='';syncUI()};
    ctx.onFiles(async function(fs){
      grid.innerHTML='';selected.clear();rngInp.value='';if(!fs.length){ws.hidden=true;return}ws.hidden=false;
      var doc=await pdfDoc(fs[0]);totalPages=doc.numPages;syncUI();
      for(var i=1;i<=totalPages;i++){
        var p=await doc.getPage(i),c=await pcv(p,0.45),card=N('div','ctb-pcard');card.setAttribute('data-i',i-1);
        card.innerHTML='<span class="pchk"></span><img src="'+c.toDataURL('image/jpeg',.75)+'" alt="Page '+i+'"/><div class="pnum">Page '+i+'</div>';
        (function(idx){card.onclick=function(){if(selected.has(idx))selected.delete(idx);else selected.add(idx);rngInp.value='';syncUI()}})(i-1);
        grid.appendChild(card);
      }
    });
    ctx.setRun('Extract Selected Pages',async function(fs,o,out){
      var indices=rngInp.value.trim()?pick(rngInp.value,totalPages):Array.from(selected).sort(function(a,b){return a-b});
      if(!indices.length)throw new Error('Select at least one page to extract.');
      var s=await PL(await ab(fs[0])),d=await PDFLib.PDFDocument.create();
      (await d.copyPages(s,indices)).forEach(function(p){d.addPage(p)});
      out(await PB(d),bn(fs[0])+'-extracted.pdf','('+indices.length+' page'+(indices.length>1?'s':'')+')');
    });
  }
},

'image-cropper':{
  a:IMG,
  n:'Drag and resize the crop frame directly on your image, choose aspect ratio presets, or rotate before downloading.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-ws-bar"><span class="ctb-ws-title">Interactive Image Cropper</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" id="ctb-ic-rot">↻ Rotate 90°</button><button type="button" class="btn sm" id="ctb-ic-rst">Reset</button></div></div>'
      +'<div class="ctb-col-presets" id="ctb-ic-ar"><button type="button" class="ctb-col-preset act" data-ar="free">Free Crop</button><button type="button" class="ctb-col-preset" data-ar="1:1">1:1 Square</button><button type="button" class="ctb-col-preset" data-ar="4:3">4:3</button><button type="button" class="ctb-col-preset" data-ar="16:9">16:9</button><button type="button" class="ctb-col-preset" data-ar="9:16">9:16 Story</button></div>'
      +'<div style="text-align:center;margin-top:10px"><div class="ctb-crop-stage" id="ctb-ic-stage"><canvas id="ctb-ic-cv"></canvas><div class="ctb-crop-box" id="ctb-ic-box"><div class="ctb-crop-grid"></div><span class="ctb-hdl nw" data-h="nw"></span><span class="ctb-hdl ne" data-h="ne"></span><span class="ctb-hdl sw" data-h="sw"></span><span class="ctb-hdl se" data-h="se"></span><span class="ctb-hdl n" data-h="n"></span><span class="ctb-hdl s" data-h="s"></span><span class="ctb-hdl w" data-h="w"></span><span class="ctb-hdl e" data-h="e"></span></div></div></div>'
      +'<div class="acts" style="margin-top:12px"><button type="button" class="btn" id="ctb-ic-prevbtn">Preview Crop</button></div>'
      +'<div id="ctb-ic-res" style="margin-top:10px;text-align:center" hidden></div>';
    ctx.afterList(ws);
    var srcCanvas=null,rotDeg=0,arMode='free',box={x:0.1,y:0.1,w:0.8,h:0.8};
    var stage=ws.querySelector('#ctb-ic-stage'),cvEl=ws.querySelector('#ctb-ic-cv'),boxEl=ws.querySelector('#ctb-ic-box'),resDiv=ws.querySelector('#ctb-ic-res');
    function renderBox(){boxEl.style.left=(box.x*100)+'%';boxEl.style.top=(box.y*100)+'%';boxEl.style.width=(box.w*100)+'%';boxEl.style.height=(box.h*100)+'%'}
    function applyAspect(ar){
      arMode=ar;if(ar==='free'||!cvEl.width)return;
      var parts=ar.split(':'),ratio=(+parts[0])/(+parts[1]),targetNormRatio=ratio/(cvEl.width/cvEl.height),w=0.8,h=w/targetNormRatio;
      if(h>0.8){h=0.8;w=h*targetNormRatio}box={x:(1-w)/2,y:(1-h)/2,w:w,h:h};renderBox();
    }
    [].forEach.call(ws.querySelectorAll('#ctb-ic-ar button'),function(b){b.onclick=function(){[].forEach.call(ws.querySelectorAll('#ctb-ic-ar button'),function(x){x.classList.remove('act')});b.classList.add('act');applyAspect(b.getAttribute('data-ar'))}});
    var drag=null;
    boxEl.addEventListener('pointerdown',function(e){e.preventDefault();drag={h:e.target.getAttribute('data-h')||'move',sx:e.clientX,sy:e.clientY,orig:Object.assign({},box)};boxEl.setPointerCapture(e.pointerId)});
    boxEl.addEventListener('pointermove',function(e){
      if(!drag)return;var rect=stage.getBoundingClientRect(),dx=(e.clientX-drag.sx)/rect.width,dy=(e.clientY-drag.sy)/rect.height,o=drag.orig,minS=0.06;
      if(drag.h==='move'){box.x=Math.min(1-o.w,Math.max(0,o.x+dx));box.y=Math.min(1-o.h,Math.max(0,o.y+dy))}
      else{
        var nx=o.x,ny=o.y,nw=o.w,nh=o.h;
        if(drag.h.indexOf('w')>-1){var adx=Math.min(o.w-minS,Math.max(-o.x,dx));nx=o.x+adx;nw=o.w-adx}
        if(drag.h.indexOf('e')>-1){nw=Math.min(1-o.x,Math.max(minS,o.w+dx))}
        if(drag.h.indexOf('n')>-1){var ady=Math.min(o.h-minS,Math.max(-o.y,dy));ny=o.y+ady;nh=o.h-ady}
        if(drag.h.indexOf('s')>-1){nh=Math.min(1-o.y,Math.max(minS,o.h+dy))}
        if(arMode!=='free'){var p=arMode.split(':'),target=(+p[0]/+p[1])/(cvEl.width/cvEl.height);nh=nw/target;if(ny+nh>1){nh=1-ny;nw=nh*target}}
        box={x:nx,y:ny,w:nw,h:nh};
      }
      renderBox();
    });
    boxEl.addEventListener('pointerup',function(){drag=null});
    function redrawRotated(){
      if(!srcCanvas)return;var swap=(rotDeg%180!==0),fullW=swap?srcCanvas.height:srcCanvas.width,fullH=swap?srcCanvas.width:srcCanvas.height,sc=Math.min(1,640/Math.max(fullW,fullH));
      cvEl.width=Math.round(fullW*sc);cvEl.height=Math.round(fullH*sc);
      var x=cvEl.getContext('2d');x.save();x.translate(cvEl.width/2,cvEl.height/2);x.rotate(rotDeg*Math.PI/180);
      var dw=srcCanvas.width*sc,dh=srcCanvas.height*sc;x.drawImage(srcCanvas,-dw/2,-dh/2,dw,dh);x.restore();renderBox();
    }
    ws.querySelector('#ctb-ic-rot').onclick=function(){rotDeg=(rotDeg+90)%360;redrawRotated();resDiv.hidden=true};
    ws.querySelector('#ctb-ic-rst').onclick=function(){rotDeg=0;box={x:0.1,y:0.1,w:0.8,h:0.8};redrawRotated();resDiv.hidden=true};
    function buildCroppedFull(){
      var swap=(rotDeg%180!==0),fullW=swap?srcCanvas.height:srcCanvas.width,fullH=swap?srcCanvas.width:srcCanvas.height;
      var rotC=cv(fullW,fullH),rx=rotC.getContext('2d');rx.translate(fullW/2,fullH/2);rx.rotate(rotDeg*Math.PI/180);rx.drawImage(srcCanvas,-srcCanvas.width/2,-srcCanvas.height/2);
      var sx=Math.round(box.x*fullW),sy=Math.round(box.y*fullH),sw=Math.max(10,Math.round(box.w*fullW)),sh=Math.max(10,Math.round(box.h*fullH));
      var outC=cv(sw,sh);outC.getContext('2d').drawImage(rotC,sx,sy,sw,sh,0,0,sw,sh);return outC;
    }
    ws.querySelector('#ctb-ic-prevbtn').onclick=function(){var outC=buildCroppedFull();resDiv.innerHTML='<p class="sub" style="font-weight:700;margin-bottom:6px">Cropped Result ('+outC.width+' × '+outC.height+' px)</p><img src="'+outC.toDataURL()+'" style="max-width:100%;max-height:260px;border-radius:8px;border:1px solid var(--line)"/>';resDiv.hidden=false};
    ctx.onFiles(async function(fs){resDiv.hidden=true;if(!fs.length){ws.hidden=true;srcCanvas=null;return}ws.hidden=false;rotDeg=0;box={x:0.1,y:0.1,w:0.8,h:0.8};var b=await bm(fs[0]);srcCanvas=cv(b.width,b.height);srcCanvas.getContext('2d').drawImage(b,0,0);redrawRotated()});
    ctx.setRun('Crop & Download Image',async function(fs,o,out){if(!srcCanvas)throw new Error('Please upload an image first.');var outC=buildCroppedFull(),png=(fs[0].type==='image/png');out(await tb(outC,png?'image/png':'image/jpeg',.92),bn(fs[0])+'-cropped.'+(png?'png':'jpg'))});
  }
},

'txt-to-docx':{
  t:1,noOut:1,l:['zip'],btn:'Convert to DOCX',
  n:'Type or paste your text directly into the editor below, or upload a .txt file. Customize font size, styling, and alignment.',
  customUI:function(ctx){
    var bar=N('div','ctb-rte-bar');
    bar.innerHTML='<button type="button" id="ctb-dc-b" title="Bold"><b>B</b></button><button type="button" id="ctb-dc-i" title="Italic"><i>I</i></button><select id="ctb-dc-al"><option value="left">Align Left</option><option value="center">Align Center</option><option value="right">Align Right</option><option value="justify">Justify</option></select><select id="ctb-dc-sz"><option value="11">11 pt</option><option value="12" selected="selected">12 pt</option><option value="14">14 pt</option><option value="16">16 pt</option><option value="18">18 pt</option></select><label class="btn sm" style="margin-left:auto;cursor:pointer">📂 Upload .TXT<input type="file" id="ctb-dc-up" accept=".txt,text/plain" hidden="hidden"/></label>';
    var ta=ctx.getTextarea();ta.classList.add('ctb-rte-area');ta.placeholder='Type or paste your text here, or click "Upload .TXT" above...';ta.parentNode.insertBefore(bar,ta);
    var isBold=false,isItalic=false,alSel=bar.querySelector('#ctb-dc-al'),szSel=bar.querySelector('#ctb-dc-sz'),bBtn=bar.querySelector('#ctb-dc-b'),iBtn=bar.querySelector('#ctb-dc-i'),upInp=bar.querySelector('#ctb-dc-up'),baseName='document';
    function syncPreviewStyle(){ta.style.fontWeight=isBold?'700':'400';ta.style.fontStyle=isItalic?'italic':'normal';ta.style.textAlign=alSel.value;ta.style.fontSize=szSel.value+'pt'}
    bBtn.onclick=function(){isBold=!isBold;bBtn.classList.toggle('act',isBold);syncPreviewStyle()};
    iBtn.onclick=function(){isItalic=!isItalic;iBtn.classList.toggle('act',isItalic);syncPreviewStyle()};
    alSel.onchange=syncPreviewStyle;szSel.onchange=syncPreviewStyle;
    upInp.onchange=async function(){if(!upInp.files||!upInp.files[0])return;var f=upInp.files[0];baseName=bn(f);ta.value=await f.text();ctx.warn('Loaded "'+f.name+'" into the editor.',1);upInp.value=''};
    ctx.setRun('Convert to DOCX',async function(v,o,out){var blocks=v.split(/\r?\n/).map(function(line){return{text:line,bold:isBold,italic:isItalic,align:alSel.value,size:+szSel.value||12}});out(await mkdocxRich(blocks),baseName+'.docx')});
  }
},

'text-to-pdf':{
  t:1,noOut:1,l:['h2c','pdf','mam'],btn:'Convert to PDF',
  n:'Type or paste text directly, or upload a .txt / .docx file. Supports Unicode (including Bangla), formatting, A4/Letter page sizes, and live preview.',
  customUI:function(ctx){
    var bar=N('div','ctb-rte-bar');
    bar.innerHTML='<button type="button" id="ctb-tp-b"><b>B</b></button><button type="button" id="ctb-tp-i"><i>I</i></button><select id="ctb-tp-al"><option value="left">Align Left</option><option value="center">Align Center</option><option value="right">Align Right</option></select><select id="ctb-tp-sz"><option value="12">12 px</option><option value="14" selected="selected">14 px</option><option value="16">16 px</option><option value="18">18 px</option></select><select id="ctb-tp-ps"><option value="A4">A4 Page</option><option value="Letter">Letter Page</option></select><label class="btn sm" style="margin-left:auto;cursor:pointer">📂 Upload TXT / DOCX<input type="file" id="ctb-tp-up" accept=".txt,.docx,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden="hidden"/></label>';
    var ta=ctx.getTextarea();ta.classList.add('ctb-rte-area');ta.style.fontFamily='system-ui, -apple-system, Arial, sans-serif';ta.placeholder='Type or paste your text here, or upload a .txt / .docx file...';ta.parentNode.insertBefore(bar,ta);
    var isBold=false,isItalic=false,alSel=bar.querySelector('#ctb-tp-al'),szSel=bar.querySelector('#ctb-tp-sz'),psSel=bar.querySelector('#ctb-tp-ps'),bBtn=bar.querySelector('#ctb-tp-b'),iBtn=bar.querySelector('#ctb-tp-i'),upInp=bar.querySelector('#ctb-tp-up'),baseName='text-document';
    function syncStyle(){ta.style.fontWeight=isBold?'700':'400';ta.style.fontStyle=isItalic?'italic':'normal';ta.style.textAlign=alSel.value;ta.style.fontSize=szSel.value+'px'}
    bBtn.onclick=function(){isBold=!isBold;bBtn.classList.toggle('act',isBold);syncStyle()};
    iBtn.onclick=function(){isItalic=!isItalic;iBtn.classList.toggle('act',isItalic);syncStyle()};
    alSel.onchange=syncStyle;szSel.onchange=syncStyle;
    upInp.onchange=async function(){
      if(!upInp.files||!upInp.files[0])return;var f=upInp.files[0];baseName=bn(f);
      if(/\.docx$/i.test(f.name)){await L('mam');var res=await mammoth.extractRawText({arrayBuffer:await ab(f)});ta.value=res.value||''}
      else ta.value=await f.text();
      ctx.warn('Loaded "'+f.name+'" into the editor.',1);upInp.value='';
    };
    ctx.setRun('Convert to PDF',async function(v,o,out){
      var styleStr='font-size:'+szSel.value+'px;text-align:'+alSel.value+';'+(isBold?'font-weight:700;':'')+(isItalic?'font-style:italic;':'')+'line-height:1.6;white-space:pre-wrap;word-wrap:break-word;font-family:system-ui,-apple-system,Arial,sans-serif;';
      await hpdf('<div style="'+styleStr+'">'+xe(v)+'</div>',out,baseName+'.pdf',{pageSize:psSel.value});
    });
  }
},

'add-watermark':{
  a:PDFA,l:['pjs','pdf','h2c'],
  n:'Add custom text or PNG/JPG image watermarks. Drag the watermark directly on the live preview to position it.',
  customUI:function(ctx){
    var ws=N('div','ctb-ws');ws.hidden=true;
    ws.innerHTML='<div class="ctb-tabs"><button type="button" class="ctb-tab act" data-tab="text">Text Watermark</button><button type="button" class="ctb-tab" data-tab="image">Image / Logo Watermark</button></div>'
      +'<div id="ctb-wm-txt-pane"><div class="ctb-ctrl-grid"><label style="grid-column:span 2">Watermark Text<input type="text" id="ctb-wm-text" value="CONFIDENTIAL"/></label><label>Font Family<select id="ctb-wm-font"><option value="Arial, sans-serif">Sans-Serif (Arial)</option><option value="Georgia, serif">Serif (Georgia)</option><option value="Courier New, monospace">Monospace</option></select></label><label>Font Size (px)<input type="number" id="ctb-wm-fs" value="44" min="10" max="160"/></label><label>Text Color<input type="color" id="ctb-wm-col" value="#dc2626"/></label><label>Style<div style="display:flex;gap:6px"><button type="button" class="btn sm" id="ctb-wm-b"><b>Bold</b></button><button type="button" class="btn sm" id="ctb-wm-i"><i>Italic</i></button></div></label></div></div>'
      +'<div id="ctb-wm-img-pane" hidden><div class="ctb-ctrl-grid"><label style="grid-column:span 2">Upload Logo / Image (PNG or JPG)<input type="file" id="ctb-wm-imgup" accept="image/png,image/jpeg,image/webp"/></label><label>Image Scale (%)<input type="range" id="ctb-wm-iscale" min="10" max="100" value="35"/></label></div></div>'
      +'<div class="ctb-ctrl-grid" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line)"><label>Quick Position<select id="ctb-wm-pos"><option value="center">Center</option><option value="top">Top Center</option><option value="bottom">Bottom Center</option><option value="tl">Top Left</option><option value="br">Bottom Right</option></select></label><label>Opacity (<span id="ctb-wm-opv">45%</span>)<input type="range" id="ctb-wm-op" min="5" max="100" value="45"/></label><label>Rotation (<span id="ctb-wm-rotv">-30°</span>)<input type="range" id="ctb-wm-rot" min="-180" max="180" value="-30"/></label><label>Apply to Pages<input type="text" id="ctb-wm-pgs" placeholder="All pages (or e.g. 1-3,5)"/></label></div>'
      +'<div style="margin-top:14px;text-align:center"><p class="sub" style="margin-bottom:6px">Live Preview (drag watermark to reposition)</p><div id="ctb-wm-stage" style="position:relative;display:inline-block;max-width:100%;border:1px solid var(--line);border-radius:10px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.1);touch-action:none"><canvas id="ctb-wm-cv" style="display:block;max-width:100%;height:auto"></canvas><div id="ctb-wm-ov" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-30deg);cursor:move;user-select:none;white-space:nowrap;padding:4px 8px">CONFIDENTIAL</div></div></div>';
    ctx.afterList(ws);
    var mode='text',wmBold=true,wmItalic=false,wmPos={x:0.5,y:0.5},wmImgObj=null,wmImgDataUrl=null;
    var cvEl=ws.querySelector('#ctb-wm-cv'),ovEl=ws.querySelector('#ctb-wm-ov'),stage=ws.querySelector('#ctb-wm-stage');
    var txtInp=ws.querySelector('#ctb-wm-text'),fontSel=ws.querySelector('#ctb-wm-font'),fsInp=ws.querySelector('#ctb-wm-fs'),colInp=ws.querySelector('#ctb-wm-col');
    var opInp=ws.querySelector('#ctb-wm-op'),rotInp=ws.querySelector('#ctb-wm-rot'),posSel=ws.querySelector('#ctb-wm-pos'),pgsInp=ws.querySelector('#ctb-wm-pgs');
    var imgUp=ws.querySelector('#ctb-wm-imgup'),iScale=ws.querySelector('#ctb-wm-iscale');
    ws.querySelector('#ctb-wm-b').classList.add('act');
    [].forEach.call(ws.querySelectorAll('.ctb-tab'),function(t){
      t.onclick=function(){[].forEach.call(ws.querySelectorAll('.ctb-tab'),function(x){x.classList.remove('act')});t.classList.add('act');mode=t.getAttribute('data-tab');ws.querySelector('#ctb-wm-txt-pane').hidden=(mode!=='text');ws.querySelector('#ctb-wm-img-pane').hidden=(mode!=='image');updateOverlay()};
    });
    ws.querySelector('#ctb-wm-b').onclick=function(){wmBold=!wmBold;this.classList.toggle('act',wmBold);updateOverlay()};
    ws.querySelector('#ctb-wm-i').onclick=function(){wmItalic=!wmItalic;this.classList.toggle('act',wmItalic);updateOverlay()};
    posSel.onchange=function(){var map={center:{x:.5,y:.5},top:{x:.5,y:.15},bottom:{x:.5,y:.85},tl:{x:.22,y:.15},br:{x:.78,y:.85}};wmPos=map[posSel.value]||{x:.5,y:.5};updateOverlay()};
    imgUp.onchange=function(){if(!imgUp.files||!imgUp.files[0])return;var r=new FileReader();r.onload=function(){wmImgDataUrl=r.result;var im=new Image();im.onload=function(){wmImgObj=im;updateOverlay()};im.src=wmImgDataUrl};r.readAsDataURL(imgUp.files[0])};
    function updateOverlay(){
      var op=(+opInp.value||45)/100,rot=(+rotInp.value||0);
      ws.querySelector('#ctb-wm-opv').textContent=Math.round(op*100)+'%';ws.querySelector('#ctb-wm-rotv').textContent=rot+'°';
      ovEl.style.left=(wmPos.x*100)+'%';ovEl.style.top=(wmPos.y*100)+'%';ovEl.style.opacity=op;ovEl.style.transform='translate(-50%,-50%) rotate('+rot+'deg)';
      if(mode==='text'){
        ovEl.innerHTML='';ovEl.textContent=txtInp.value||'WATERMARK';ovEl.style.fontFamily=fontSel.value;ovEl.style.fontSize=(+fsInp.value||44)+'px';ovEl.style.color=colInp.value||'#dc2626';ovEl.style.fontWeight=wmBold?'700':'400';ovEl.style.fontStyle=wmItalic?'italic':'normal';
      }else{
        ovEl.textContent='';
        if(wmImgDataUrl){var wPx=Math.round((cvEl.width||300)*((+iScale.value||35)/100));ovEl.innerHTML='<img src="'+wmImgDataUrl+'" style="width:'+wPx+'px;height:auto;display:block;pointer-events:none"/>'}
        else ovEl.innerHTML='<span style="font-size:13px;background:#fff;padding:4px 8px;border:1px dashed #999;border-radius:6px">Upload logo image above</span>';
      }
    }
    [txtInp,fontSel,fsInp,colInp,opInp,rotInp,iScale].forEach(function(el2){el2.addEventListener('input',updateOverlay)});
    var dragging=false;
    ovEl.addEventListener('pointerdown',function(e){e.preventDefault();dragging=true;ovEl.setPointerCapture(e.pointerId)});
    ovEl.addEventListener('pointermove',function(e){if(!dragging)return;var rect=stage.getBoundingClientRect();wmPos.x=Math.min(0.95,Math.max(0.05,(e.clientX-rect.left)/rect.width));wmPos.y=Math.min(0.95,Math.max(0.05,(e.clientY-rect.top)/rect.height));updateOverlay()});
    ovEl.addEventListener('pointerup',function(){dragging=false});
    ctx.onFiles(async function(fs){if(!fs.length){ws.hidden=true;return}ws.hidden=false;var doc=await pdfDoc(fs[0]),p=await doc.getPage(1),sc=Math.min(1.1,460/p.getViewport({scale:1}).width),vp=p.getViewport({scale:sc});cvEl.width=Math.round(vp.width);cvEl.height=Math.round(vp.height);var x=cvEl.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cvEl.width,cvEl.height);await p.render({canvasContext:x,viewport:vp}).promise;updateOverlay()});
    ctx.setRun('Apply Watermark & Download PDF',async function(fs,o,out){
      if(mode==='image'&&!wmImgObj)throw new Error('Please upload a PNG or JPG logo image for the image watermark.');
      var d=await PL(await ab(fs[0])),pages=d.getPages(),targetIndices=pgsInp.value.trim()?pick(pgsInp.value,pages.length):pages.map(function(_,i){return i});
      var op=(+opInp.value||45)/100,rot=(+rotInp.value||0),wmPngBytes,wmAspect=1,wmWFrac=0.35;
      if(mode==='text'){
        var txt=txtInp.value||'WATERMARK',fSize=(+fsInp.value||44)*2,tmpC=cv(1200,300),tx=tmpC.getContext('2d');
        var fStr=(wmItalic?'italic ':'')+(wmBold?'700 ':'400 ')+fSize+'px '+fontSel.value;tx.font=fStr;
        var m=tx.measureText(txt),cw=Math.max(40,Math.ceil(m.width+40)),ch=Math.max(40,Math.ceil(fSize*1.5));
        tmpC.width=cw;tmpC.height=ch;tx=tmpC.getContext('2d');tx.font=fStr;tx.fillStyle=colInp.value||'#dc2626';tx.textAlign='center';tx.textBaseline='middle';tx.fillText(txt,cw/2,ch/2);
        wmPngBytes=await ab(await tb(tmpC,'image/png'));wmAspect=cw/ch;wmWFrac=cw/(cvEl.width*2||920);
      }else{
        var ic=cv(wmImgObj.naturalWidth||wmImgObj.width,wmImgObj.naturalHeight||wmImgObj.height);ic.getContext('2d').drawImage(wmImgObj,0,0);
        wmPngBytes=await ab(await tb(ic,'image/png'));wmAspect=ic.width/ic.height;wmWFrac=(+iScale.value||35)/100;
      }
      var embedded=await d.embedPng(wmPngBytes);
      targetIndices.forEach(function(idx){
        var p=pages[idx],pw=p.getWidth(),ph=p.getHeight(),drawW=pw*wmWFrac,drawH=drawW/wmAspect,cx=wmPos.x*pw,cy=(1-wmPos.y)*ph,rad=(-rot)*Math.PI/180;
        var dx=(-drawW/2)*Math.cos(rad)-(-drawH/2)*Math.sin(rad),dy=(-drawW/2)*Math.sin(rad)+(-drawH/2)*Math.cos(rad);
        p.drawImage(embedded,{x:cx+dx,y:cy+dy,width:drawW,height:drawH,opacity:op,rotate:PDFLib.degrees(-rot)});
      });
      out(await PB(d),bn(fs[0])+'-watermarked.pdf');
    });
  }
},

'qr-code-generator':{
  t:1,l:['qr'],btn:'Generate QR Code',noOut:1,
  n:'Generate customizable QR codes for Text, URLs, Email, Phone numbers, or Wi-Fi networks with live preview, custom colors, and PNG/SVG download.',
  customUI:function(ctx){
    var ta=ctx.getTextarea();ta.hidden=true;
    var panel=N('div','ctb-ws');
    panel.innerHTML='<div class="ctb-tabs" id="ctb-qr-types"><button type="button" class="ctb-tab act" data-qt="text">Text / URL</button><button type="button" class="ctb-tab" data-qt="email">Email</button><button type="button" class="ctb-tab" data-qt="phone">Phone</button><button type="button" class="ctb-tab" data-qt="wifi">Wi-Fi</button></div><div id="ctb-qr-fields"></div><div class="ctb-ctrl-grid" style="margin-top:12px"><label>Foreground Color<input type="color" id="ctb-qr-fg" value="#111827"/></label><label>Background Color<input type="color" id="ctb-qr-bg" value="#ffffff"/></label><label>Size (px)<select id="ctb-qr-sz"><option value="200">200 × 200</option><option value="300" selected="selected">300 × 300</option><option value="500">500 × 500</option></select></label></div><div style="margin-top:16px;text-align:center"><div id="ctb-qr-live" style="display:inline-block;padding:14px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.06)"></div></div>';
    ta.parentNode.insertBefore(panel,ta);
    var qType='text',fieldsDiv=panel.querySelector('#ctb-qr-fields'),liveDiv=panel.querySelector('#ctb-qr-live'),fgInp=panel.querySelector('#ctb-qr-fg'),bgInp=panel.querySelector('#ctb-qr-bg'),szSel=panel.querySelector('#ctb-qr-sz');
    function renderFields(){
      if(qType==='text')fieldsDiv.innerHTML='<label style="display:grid;gap:4px;font-size:13px;font-weight:700">Text or Website URL<input type="text" id="ctb-qf-v" value="https://converttoolsbox.com" placeholder="Enter text or https://..." style="padding:10px;border:1px solid var(--line);border-radius:9px;font:inherit"/></label>';
      else if(qType==='email')fieldsDiv.innerHTML='<div class="ctb-ctrl-grid"><label>Email Address<input type="email" id="ctb-qf-em" placeholder="name@example.com"/></label><label>Subject<input type="text" id="ctb-qf-sub" placeholder="Hello"/></label></div>';
      else if(qType==='phone')fieldsDiv.innerHTML='<label style="display:grid;gap:4px;font-size:13px;font-weight:700">Phone Number<input type="tel" id="ctb-qf-ph" placeholder="+1 234 567 8900" style="padding:10px;border:1px solid var(--line);border-radius:9px;font:inherit"/></label>';
      else if(qType==='wifi')fieldsDiv.innerHTML='<div class="ctb-ctrl-grid"><label>Network Name (SSID)<input type="text" id="ctb-qf-ssid" placeholder="MyWiFi"/></label><label>Password<input type="text" id="ctb-qf-wpw" placeholder="Password"/></label><label>Encryption<select id="ctb-qf-enc"><option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">None</option></select></label></div>';
      [].forEach.call(fieldsDiv.querySelectorAll('input,select'),function(el2){el2.addEventListener('input',updateLive)});updateLive();
    }
    function buildPayload(){
      if(qType==='text')return(panel.querySelector('#ctb-qf-v')||{}).value||'';
      if(qType==='email'){var em=(panel.querySelector('#ctb-qf-em')||{}).value||'',sub=(panel.querySelector('#ctb-qf-sub')||{}).value||'';return em?'mailto:'+em+(sub?'?subject='+encodeURIComponent(sub):''):''}
      if(qType==='phone'){var ph=(panel.querySelector('#ctb-qf-ph')||{}).value||'';return ph?'tel:'+ph.replace(/\s+/g,''):''}
      if(qType==='wifi'){var ssid=(panel.querySelector('#ctb-qf-ssid')||{}).value||'',wpw=(panel.querySelector('#ctb-qf-wpw')||{}).value||'',enc=(panel.querySelector('#ctb-qf-enc')||{}).value||'WPA';return ssid?'WIFI:T:'+enc+';S:'+ssid+';P:'+wpw+';;':''}
      return '';
    }
    async function updateLive(){
      var payload=buildPayload();ta.value=payload;
      if(!payload.trim()){liveDiv.innerHTML='<span class="sub">Enter details above to preview QR code</span>';return}
      await L('qr');liveDiv.innerHTML='';liveDiv.style.background=bgInp.value||'#ffffff';
      new QRCode(liveDiv,{text:payload,width:220,height:220,colorDark:fgInp.value||'#111827',colorLight:bgInp.value||'#ffffff',correctLevel:QRCode.CorrectLevel.M});
    }
    [].forEach.call(panel.querySelectorAll('#ctb-qr-types button'),function(b){b.onclick=function(){[].forEach.call(panel.querySelectorAll('#ctb-qr-types button'),function(x){x.classList.remove('act')});b.classList.add('act');qType=b.getAttribute('data-qt');renderFields()}});
    [fgInp,bgInp,szSel].forEach(function(el2){el2.addEventListener('input',updateLive)});renderFields();
    ctx.setRun('Download PNG & SVG',async function(v,o,out){
      var payload=buildPayload();if(!payload.trim())throw new Error('Please enter content to generate a QR code.');
      var sz=+szSel.value||300,fg=fgInp.value||'#111827',bg=bgInp.value||'#ffffff',holder=N('div');
      var qrInst=new QRCode(holder,{text:payload,width:sz,height:sz,colorDark:fg,colorLight:bg,correctLevel:QRCode.CorrectLevel.M});
      await new Promise(function(r){setTimeout(r,60)});
      out(await tb(holder.querySelector('canvas'),'image/png'),'qrcode-'+sz+'px.png');
      if(qrInst&&qrInst._oQRCode&&qrInst._oQRCode.modules){
        var mods=qrInst._oQRCode.modules,n=mods.length,rects='';
        for(var r=0;r<n;r++)for(var col=0;col<n;col++)if(mods[r][col])rects+='<rect x="'+col+'" y="'+r+'" width="1" height="1"/>';
        var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 '+(n+4)+' '+(n+4)+'" width="'+sz+'" height="'+sz+'" shape-rendering="crispEdges"><rect x="-2" y="-2" width="'+(n+4)+'" height="'+(n+4)+'" fill="'+bg+'"/><g fill="'+fg+'">'+rects+'</g></svg>';
        out(new Blob([svg],{type:'image/svg+xml'}),'qrcode.svg');
      }
    });
  }
},

'background-remover':{
  a:IMG,m:1,P:1,
  n:'Removes plain or evenly colored backgrounds cleanly and outputs a transparent PNG. Preview original vs. transparent result side by side.',
  o:[['tol','Background Tolerance (5-80)','32']],
  customUI:function(ctx){
    var dual=N('div','ctb-dual');dual.hidden=true;
    dual.innerHTML='<div class="ctb-prev-box"><h4>Original Image</h4><div class="ctb-checker" style="background:#f8fafc"><img id="ctb-bg-orig" alt="Original"/></div></div><div class="ctb-prev-box"><h4>Transparent Preview</h4><div class="ctb-checker"><img id="ctb-bg-prev" alt="Transparent result"/></div></div>';
    ctx.afterList(dual);
    var origImg=dual.querySelector('#ctb-bg-orig'),prevImg=dual.querySelector('#ctb-bg-prev');
    async function removeBgBitmap(b,tolVal){
      var tol=Math.min(80,Math.max(5,+tolVal||32))*1.8;
      var s=Math.min(1,2200/Math.max(b.width,b.height)),c=cv(Math.round(b.width*s),Math.round(b.height*s)),x=c.getContext('2d');
      x.drawImage(b,0,0,c.width,c.height);
      var W=c.width,H=c.height,id=x.getImageData(0,0,W,H),d=id.data,bg=[0,0,0],cs=[0,W-1,(H-1)*W,H*W-1];
      cs.forEach(function(i){for(var k=0;k<3;k++)bg[k]+=d[i*4+k]/4});
      var like=function(i){var a=d[i*4]-bg[0],e=d[i*4+1]-bg[1],g=d[i*4+2]-bg[2];return Math.sqrt(a*a+e*e+g*g)<=tol};
      var vis=new Uint8Array(W*H),stk=[],i,j;
      for(i=0;i<W;i++){stk.push(i);stk.push((H-1)*W+i)}
      for(j=0;j<H;j++){stk.push(j*W);stk.push(j*W+W-1)}
      while(stk.length){i=stk.pop();if(vis[i]||!like(i))continue;vis[i]=1;d[i*4+3]=0;var px=i%W,py=(i/W)|0;if(px>0)stk.push(i-1);if(px<W-1)stk.push(i+1);if(py>0)stk.push(i-W);if(py<H-1)stk.push(i+W)}
      x.putImageData(id,0,0);return c;
    }
    ctx.onFiles(async function(fs){if(!fs.length){dual.hidden=true;return}dual.hidden=false;var b=await bm(fs[0]);origImg.src=URL.createObjectURL(fs[0]);var c=await removeBgBitmap(b,32);prevImg.src=c.toDataURL('image/png')});
    ctx.setRun('Remove Background & Download PNG',async function(fs,o,out){for(var f of fs){var b=await bm(f),c=await removeBgBitmap(b,o.tol);out(await tb(c,'image/png'),bn(f)+'-no-bg.png')}});
  }
}
};

TL['jpg-to-pdf']=TL['image-to-pdf']={a:IMG,m:1,l:['pdf'],run:async function(fs,o,out){var d=await PDFLib.PDFDocument.create();for(var f of fs){var im;if(f.type=='image/jpeg')im=await d.embedJpg(await ab(f));else if(f.type=='image/png')im=await d.embedPng(await ab(f));else{var b=await bm(f),c=cv(b.width,b.height);c.getContext('2d').drawImage(b,0,0);im=await d.embedPng(await ab(await tb(c,'image/png')))}d.addPage([im.width,im.height]).drawImage(im,{x:0,y:0,width:im.width,height:im.height})}out(await PB(d),'images.pdf')}};
function mkOpt(d,par){var w=N('label','opt',d[1]+' '),i;if(d[3]==='pad'){var pd=mkPad();w=N('div','opt padw',d[1]);w.appendChild(pd);oe[d[0]]=pd.cv}else{if(d[3]){i=N('select');d[3].forEach(function(v){i.appendChild(N('option','',v))})}else{i=N('input');i.value=d[2];if(d[4])i.type=d[4]}w.appendChild(i);oe[d[0]]=i}par.appendChild(w)}

var res=N('div','qrwrap');
var M=META[id]||[],T=TL[id],IC=el.getAttribute('data-icon')||M[0]||'convert',NM=el.getAttribute('data-name')||M[2]||'',COL=el.getAttribute('data-color')||M[1]||'#e5322d';
function sv(n){return '<svg class="ico" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
function sz(b){return b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB'}
el.style.setProperty('--tc',COL);
el.innerHTML='<div class="thead"><span class="tic">'+sv(IC)+'</span><div><strong>'+esc(NM)+'</strong><small>Free · Runs locally in your browser · Files never leave your device</small></div></div><div class="tbody"></div>';
var body=el.querySelector('.tbody');
if(!T){body.innerHTML='<p class="note">This tool is being built and is not available yet.</p>';return}
var HINT={'image/*':'an image file (JPG, PNG, WebP or GIF)','application/pdf':'a PDF file','.csv,text/csv':'a CSV file','.zip,application/zip':'a ZIP file','.zip,application/zip,application/x-zip-compressed':'a ZIP archive','*/*':'a file','application/pdf,image/*':'a scanned PDF or an image','.txt,text/plain':'a text (.txt) file','.docx':'a Word (.docx) file','.xlsx,.xls,.csv':'an Excel (.xlsx, .xls) or CSV file','.pptx':'a PowerPoint (.pptx) file'},hint=HINT[T.a]||'a supported file';
var files=[],outs=[],oe={},form=N('div','form'),al=N('div','alert'),busy=N('div','busy'),dn=N('div','done'),list,ta,otb,ot,inp,dz,btns=[],fileListeners=[],customRunFn=null;
al.hidden=busy.hidden=dn.hidden=true;
[al,form,busy,dn].forEach(function(x){body.appendChild(x)});if(T.n)body.insertBefore(N('p','tnote',esc(T.n)),body.firstChild);
function warn(m,ok){al.className='alert'+(ok?' ok':'');al.textContent=(ok?'✓ ':'⚠ ')+m;al.hidden=!m}
function okf(f){if(!T.a||T.a=='*/*')return true;return T.a.split(',').some(function(a){a=a.trim();if(a.charAt(0)=='.')return f.name.toLowerCase().slice(-a.length)==a;if(a.slice(-2)=='/*')return f.type.indexOf(a.slice(0,-1))==0;return f.type==a||(a=='application/pdf'&&/\.pdf$/i.test(f.name))})}
function notifyFiles(){fileListeners.forEach(function(fn){try{fn(files)}catch(e){warn(e.message)}})}
function add(fl){var bad=[],g=[].slice.call(fl).filter(function(f){var k=okf(f);if(!k)bad.push(f.name);return k});
 if(bad.length)warn('Unsupported file: “'+bad.slice(0,3).join('”, “')+'”. Please select '+hint+'.');else warn('');
 if(!g.length)return;files=T.m?files.concat(g):[g[0]];rl();notifyFiles();if(T.scan)T.scan(files[0]).then(function(ds){for(var k in oe)if(/^f\d+$/.test(k))delete oe[k];dyn.innerHTML='';ds.forEach(function(d){mkOpt(d,dyn)})}).catch(function(e){warn(e.message)});
 if(!bad.length)warn(files.length+(files.length>1?' files':' file')+' selected and ready.',1)}
function rl(){list.innerHTML='';files.forEach(function(f,i){var li=N('li','','<span class="fi">'+sv(IC)+'</span><span class="fn">'+esc(f.name)+'</span><span class="fs">'+sz(f.size)+'</span><span class="rd">✓ Ready</span>'),x=N('button','x','✕');x.type='button';x.setAttribute('aria-label','Remove file');x.onclick=function(){files.splice(i,1);rl();notifyFiles();warn('')};li.appendChild(x);list.appendChild(li)});btns.forEach(function(b){b.disabled=!files.length})}
if(!T.t){
 dz=N('div','dz');dz.innerHTML=sv(IC)+'<p><b>Drag and drop</b> '+(T.m?'your files':'your file')+' here</p><p class="sub">or</p>';
 var sb=N('button','btn pri','Select '+(T.m?'files':'file'));sb.type='button';dz.appendChild(sb);
 dz.appendChild(N('p','sub','Accepted: '+hint.replace(/^an? /,'')));
 inp=N('input');inp.type='file';inp.accept=T.a;if(T.m)inp.multiple=true;inp.hidden=true;dz.appendChild(inp);
 sb.onclick=function(e){e.stopPropagation();inp.click()};dz.onclick=function(){inp.click()};
 ['dragenter','dragover'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.add('over')})});
 ['dragleave','drop'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.remove('over')})});
 dz.addEventListener('drop',function(e){add(e.dataTransfer.files)});
 inp.onchange=function(){add(inp.files);inp.value=''};
 list=N('ul','files');form.appendChild(dz);form.appendChild(list)
}else{ta=N('textarea');ta.rows=8;ta.placeholder='Paste or type here...';form.appendChild(ta)}
(T.o||[]).forEach(function(d){mkOpt(d,form)});var dyn=N('div','dyn');form.appendChild(dyn);
var bar=N('div','acts');
(T.acts||[[T.btn||'Convert now',null]]).forEach(function(a){var b=N('button','btn pri big',a[0]);b.type='button';b.onclick=function(){run(a[1])};if(!T.t)b.disabled=true;btns.push(b);bar.appendChild(b)});
if(!T.t){var cl=N('button','btn','Clear');cl.type='button';cl.onclick=function(){files=[];rl();notifyFiles();warn('')};bar.appendChild(cl)}
form.appendChild(bar);
if(T.customUI){
  T.customUI({form:form,afterList:function(node){form.insertBefore(node,bar)},onFiles:function(fn){fileListeners.push(fn)},getTextarea:function(){return ta},warn:warn,setRun:function(label,fn){if(label&&btns[0])btns[0].textContent=label;customRunFn=fn}});
}
if(T.t&&!T.noOut){otb=N('div','otb');otb.hidden=true;ot=N('textarea');ot.rows=8;ot.readOnly=true;var cp=N('button','btn','Copy result');cp.type='button';cp.onclick=function(){ot.select();if(navigator.clipboard)navigator.clipboard.writeText(ot.value);cp.textContent='Copied ✓'};otb.appendChild(ot);otb.appendChild(cp);form.appendChild(otb)}
busy.innerHTML='<div class="spin"></div><strong>Processing…</strong><p class="sub">Please keep this tab open.</p><div class="pb"><i></i></div><p class="sub pc"></p>';
function prog(){var tot=T.t?0:(T.P?files.length:0),b=busy.querySelector('.pb'),i=b.firstChild,p=busy.querySelector('.pc');if(tot){b.className='pb';i.style.width=Math.round(100*outs.length/tot)+'%';p.textContent='Completed '+outs.length+' of '+tot}else{b.className='pb ind';i.style.width='';p.textContent=outs.length?outs.length+' file(s) created…':''}}
function out(b,n,note){outs.push({b:b,n:n,note:note});prog()}
function reset(){files=[];outs=[];if(!T.t){rl();notifyFiles()}if(otb)otb.hidden=true;warn('');dn.hidden=true;form.hidden=false}
function finish(tx){dn.hidden=false;dn.innerHTML='<div class="chk"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><strong>Completed!</strong><p class="sub">'+(outs.length?'Your '+(outs.length>1?outs.length+' files are':'file is')+' ready to download.':'Here is your result.')+'</p>';
 dn.appendChild(res);if(tx){var t2=N('textarea','rtx');t2.rows=6;t2.readOnly=true;t2.value=tx;dn.appendChild(t2);var c2=N('button','btn','Copy text');c2.type='button';c2.onclick=function(){t2.select();if(navigator.clipboard)navigator.clipboard.writeText(tx);c2.textContent='Copied ✓'};dn.appendChild(c2)}var ls=N('div','dls');outs.forEach(function(x){var a=N('a','btn pri big','⬇ Download '+esc(x.n)+(x.note?' <small>'+esc(x.note)+'</small>':''));a.href=URL.createObjectURL(x.b);a.download=x.n;ls.appendChild(a)});dn.appendChild(ls);
 if(outs.length>1){var za=N('button','btn','Download all as ZIP');za.type='button';za.onclick=async function(){za.textContent='Preparing ZIP…';await L('zip');var z=new JSZip();outs.forEach(function(x){z.file(x.n,x.b)});var a=N('a');a.href=URL.createObjectURL(await z.generateAsync({type:'blob'}));a.download='converttoolsbox-files.zip';a.click();za.textContent='Download all as ZIP'};dn.appendChild(za)}
 var ag=N('button','btn','Start over');ag.type='button';ag.onclick=reset;dn.appendChild(ag)}
async function run(fn){warn('');var o={};for(var k in oe)o[k]=oe[k].value;outs=[];res.innerHTML='';form.hidden=true;dn.hidden=true;busy.hidden=false;prog();var t0=Date.now(),r;
 try{await Promise.all((T.l||[]).map(L));
  var activeFn=fn||customRunFn||T.run;
  if(T.t){var v=ta.value;if(!v.trim())throw new Error('Please enter or upload some content first.');r=activeFn(v,o,out);if(r&&r.then)r=await r}else r=await activeFn(files,o,out);
  var w=500-(Date.now()-t0);if(w>0)await new Promise(function(z){setTimeout(z,w)});
  busy.hidden=true;
  if(typeof r=='string'&&ot){form.hidden=false;ot.value=r;otb.hidden=false;cp.textContent='Copy result';warn('Completed successfully.',1)}else finish(typeof r=='string'&&!T.t?r:null)
 }catch(e){busy.hidden=true;form.hidden=false;warn(e&&e.name=='PasswordException'?'This PDF needs the correct password.':(e instanceof SyntaxError||e.name=='InvalidCharacterError'||e.name=='URIError')?'The input is not valid for this tool. '+e.message:(e.message||String(e)))}}
}
window.ctbBoot=boot;
var TD={"merge-pdf": ["Merge PDF", "PDF Tools", "Joins two or more PDF files into one document in the order you select them.", "a PDF file", 0], "split-pdf": ["Split PDF", "PDF Tools", "Splits a PDF so that every page becomes its own PDF file.", "a PDF file", 0], "compress-pdf": ["Compress PDF", "PDF Tools", "Makes a PDF smaller by re-saving every page as a compressed image. You choose the compression level and see the size before and after.", "a PDF file", 0], "pdf-to-word": ["PDF to Word", "PDF Tools", "Extracts headings, paragraphs, tables, and page breaks into an editable Word (.docx) document.", "a PDF file", 0], "pdf-to-excel": ["PDF to Excel", "PDF Tools", "Detects PDF tables and preserves rows, columns, headers, and numbers in an Excel (.xlsx) workbook.", "a PDF file", 0], "pdf-to-powerpoint": ["PDF to PowerPoint", "PDF Tools", "Turns every PDF page into a PowerPoint (.pptx) slide preserving exact layout and page order.", "a PDF file", 0], "word-to-pdf": ["Word to PDF", "PDF Tools", "Converts a .docx file to PDF while keeping headings, lists, tables and images in a clean layout.", "a Word (.docx) file", 0], "excel-to-pdf": ["Excel to PDF", "PDF Tools", "Prints every sheet of an Excel or CSV file as a formatted table with formula totals inside a PDF.", "an Excel or CSV file", 0], "powerpoint-to-pdf": ["PowerPoint to PDF", "PDF Tools", "Converts every slide in a .pptx file into its own dedicated PDF page in exact order.", "a PowerPoint (.pptx) file", 0], "pdf-to-jpg": ["PDF to JPG", "PDF Tools", "Renders every page of a PDF as a JPG image you can download one by one or as a ZIP.", "a PDF file", 0], "jpg-to-pdf": ["JPG to PDF", "PDF Tools", "Puts JPG photos into a PDF document with one image per page.", "an image", 0], "pdf-to-png": ["PDF to PNG", "PDF Tools", "Renders every page of a PDF as a PNG image, handy for sharp text and diagrams.", "a PDF file", 0], "sign-pdf": ["Sign PDF", "PDF Tools", "Lets you draw a signature with your mouse or finger and place it on any page of a PDF.", "a PDF file", 0], "add-watermark": ["Add Watermark", "PDF Tools", "Adds customizable text or logo watermarks with drag-and-drop positioning, rotation, opacity, and page ranges.", "a PDF file", 0], "rotate-pdf": ["Rotate PDF", "PDF Tools", "Rotates all pages of a PDF by 90, 180 or 270 degrees.", "a PDF file", 0], "html-to-pdf": ["HTML to PDF", "PDF Tools", "Turns HTML into a multi-page PDF with CSS page-break support and A4 or Letter page sizes.", "HTML code", 1], "unlock-pdf": ["Unlock PDF", "PDF Tools", "Verifies your password and removes password protection from an encrypted PDF.", "a PDF file", 0], "protect-pdf": ["Protect PDF", "PDF Tools", "Adds a verified password to a PDF so it cannot be opened without it.", "a PDF file", 0], "organize-pdf": ["Organize PDF", "PDF Tools", "Reorders pages when you list them in the order you want, for example 3,1,2.", "a PDF file", 0], "repair-pdf": ["Repair PDF", "PDF Tools", "Tries to recover the readable pages of a damaged PDF and saves them as a new file.", "a PDF file", 0], "add-page-numbers": ["Add Page Numbers", "PDF Tools", "Adds a page number at the bottom centre of every page.", "a PDF file", 0], "scan-to-pdf": ["Scan to PDF", "PDF Tools", "Turns photos of paper pages into a clean PDF, with colour, grayscale or black and white modes.", "photos of your pages", 0], "ocr-pdf": ["OCR PDF", "PDF Tools", "Reads text from scanned PDFs or images in Bengali (Bangla), English, and more, producing a searchable PDF and text file.", "a scanned PDF or image", 0], "compare-pdf": ["Compare PDF", "PDF Tools", "Compares the text of two PDFs and creates a report that highlights removed and added lines.", "two PDF files", 0], "redact-pdf": ["Redact PDF", "PDF Tools", "Searches inside the PDF, lets you review matches, and permanently removes sensitive text.", "a PDF file", 0], "crop-pdf": ["Crop PDF", "PDF Tools", "Lets you visually drag and resize a crop selection box on your PDF pages and preview the result.", "a PDF file", 0], "pdf-forms": ["PDF Forms", "PDF Tools", "Detects fillable fields in a PDF, lets you complete them and saves the filled form.", "a PDF with form fields", 0], "extract-pages": ["Extract Pages", "PDF Tools", "Lets you select pages visually via thumbnails or page numbers and save them as a new PDF.", "a PDF file", 0], "remove-pages": ["Remove Pages", "PDF Tools", "Lets you click or tap page thumbnails to delete unwanted pages while keeping the rest intact.", "a PDF file", 0], "jpg-to-png": ["JPG to PNG", "Image Tools", "Turns JPG photos into lossless PNG files, useful when you need sharper edges or a format that supports transparency later.", "an image", 0], "png-to-jpg": ["PNG to JPG", "Image Tools", "Converts PNG images to smaller JPG files; transparent areas are filled with white.", "an image", 0], "webp-to-jpg": ["WebP to JPG", "Image Tools", "Converts WebP images into widely supported JPG files you can open anywhere.", "an image", 0], "jpg-to-webp": ["JPG to WebP", "Image Tools", "Creates modern WebP versions of your JPG images, which are usually smaller for websites.", "an image", 0], "image-resizer": ["Image Resizer", "Image Tools", "Changes the pixel size of an image. Enter only a width or a height to keep the original proportions.", "an image", 0], "image-compressor": ["Image Compressor", "Image Tools", "Reduces the file size of photos by re-saving them as JPG at a quality you choose, and shows how much you saved.", "an image", 0], "image-cropper": ["Image Cropper", "Image Tools", "Interactive visual image cropper with draggable handles, aspect ratio presets, rotation, and live preview.", "an image", 0], "rotate-image": ["Rotate Image", "Image Tools", "Rotates an image by 90, 180 or 270 degrees and saves the result as a PNG.", "an image", 0], "flip-image": ["Flip Image", "Image Tools", "Mirrors an image horizontally or vertically and saves the result as a PNG.", "an image", 0], "image-to-pdf": ["Image to PDF", "Image Tools", "Combines one or more images into a PDF, one image per page, in the order you select them.", "an image", 0], "pdf-to-image": ["PDF to Image", "Image Tools", "Saves each PDF page as an image file so you can reuse pages in slides or documents.", "a PDF file", 0], "background-remover": ["Background Remover", "Image Tools", "Removes plain, evenly coloured backgrounds from images with side-by-side transparent preview and PNG download.", "an image", 0], "passport-photo-maker": ["Passport Photo Maker", "Image Tools", "Crops a portrait to common passport sizes at 300 dpi, or lays several copies on a 4 x 6 inch print sheet.", "an image", 0], "collage-maker": ["Collage Maker", "Image Tools", "Combines 2 to 9 photos into customizable grid layouts with reordering, spacing, rounded corners, and live preview.", "two or more images", 0], "csv-to-excel": ["CSV to Excel", "Document Tools", "Converts a CSV file into an Excel .xlsx workbook.", "a CSV file", 0], "text-to-pdf": ["Text to PDF", "Document Tools", "Converts typed text or uploaded TXT/DOCX files into a formatted A4 or Letter PDF.", "text or a TXT/DOCX file", 1], "txt-to-docx": ["TXT to DOCX", "Document Tools", "Converts typed text or uploaded .txt files into a formatted Microsoft Word (.docx) document.", "text or a .txt file", 1], "json-formatter": ["JSON Formatter", "Document Tools", "Formats JSON with indentation or minifies it, and reports syntax errors.", "JSON text", 1], "zip-file-creator": ["ZIP File Creator", "Other Tools", "Bundles several files into one ZIP archive.", "the files you want to bundle", 0], "zip-extractor": ["ZIP Extractor", "Other Tools", "Inspects a ZIP archive, lists internal files and folders, and extracts selected or all files.", "a ZIP file", 0], "url-encoder": ["URL Encoder", "Other Tools", "Encodes text so it is safe to use inside a URL.", "text", 1], "url-decoder": ["URL Decoder", "Other Tools", "Decodes percent-encoded URL text back into plain text.", "encoded URL text", 1], "qr-code-generator": ["QR Code Generator", "Other Tools", "Creates custom QR codes for Text, URL, Email, Phone, or Wi-Fi with live preview, colors, and PNG/SVG download.", "content", 1], "qr-code-reader": ["QR Code Reader", "Other Tools", "Reads and decodes QR codes from uploaded images.", "an image containing a QR code", 0], "base64-encoder": ["Base64 Encoder", "Other Tools", "Encodes text into Base64 in a UTF-8 safe way.", "text", 1], "base64-decoder": ["Base64 Decoder", "Other Tools", "Decodes Base64 back into readable text.", "Base64 text", 1]},PG={"about": {"t": "About", "b": "<p>ConvertToolsBox is a collection of free file tools that run in your browser. We built it to make everyday tasks such as merging PDFs or converting images quick and private.<\/p><p>Tools process files on your own device. Tools marked “Soon” are not available yet, and some conversions (for example PDF to Word or OCR) have technical limits in a browser.<\/p>", "d": "About ConvertToolsBox: free, browser-based PDF, image and file tools."}, "contact": {"t": "Contact", "b": "<p>Questions, bug reports or tool requests? Fill in the form and your email app will open with the message ready to send.<\/p><form id=\"cf\" class=\"cform\"><label>Your name<input name=\"n\" required=\"required\"/><\/label><label>Your email<input type=\"email\" name=\"e\" required=\"required\"/><\/label><label>Message<textarea name=\"m\" rows=\"5\" required=\"required\"><\/textarea><\/label><button class=\"btn pri big\" type=\"submit\">Send message<\/button><\/form>", "d": "Contact ConvertToolsBox for support, feedback and tool requests."}, "privacy-policy": {"t": "Privacy Policy", "b": "<p>Files you select in our tools are processed locally in your browser and are not uploaded to our servers.<\/p><h2>Advertising and cookies<\/h2><p>This site may show ads from third-party networks such as Adsterra, which can use cookies to serve and measure ads. You can control cookies in your browser settings.<\/p><h2>Analytics<\/h2><p>We may use privacy-respecting analytics to understand site usage. No file contents are collected.<\/p><h2>Contact<\/h2><p>For privacy questions, use the Contact page.<\/p>", "d": "Privacy Policy for ConvertToolsBox: how files, cookies and ads are handled."}, "terms-and-conditions": {"t": "Terms and Conditions", "b": "<p>By using ConvertToolsBox you agree to use the tools lawfully and only with files you have the right to process.<\/p><h2>No warranty<\/h2><p>Tools are provided as is. Always keep a copy of your original files and check results before relying on them.<\/p><h2>Changes<\/h2><p>We may update tools and these terms at any time.<\/p>", "d": "Terms and Conditions for using ConvertToolsBox."}},hv=document.getElementById('homeview'),tv=document.getElementById('toolview');
var O={t:document.title,d:(document.querySelector('meta[name=description]')||{}).content||'',c:(document.querySelector('link[rel=canonical]')||{}).href||''};
function $i(i){return document.getElementById(i)}
function steps(d){return d[4]?'<li>Enter or upload your content into the tool workspace.</li><li>Adjust formatting, colors, or options as needed.</li><li>Click the action button to generate and download or copy your result.</li>':'<li>Click “Select file” or drag and drop '+esc(d[3])+' into the box.</li><li>Check the list: a green “Ready” mark means the file was accepted.</li><li>Configure your visual preview or tool options, then click the action button.</li><li>When “Completed” appears, click Download.</li>'}
function meta(t,d,u){document.title=t;var m=document.querySelector('meta[name=description]');if(!m){m=document.createElement('meta');m.name='description';document.head.appendChild(m)}m.content=d;var l=document.querySelector('link[rel=canonical]');if(!l){l=document.createElement('link');l.rel='canonical';document.head.appendChild(l)}if(u)l.href=u}
function ld(o){var x=$i('ctb-ld');if(x)x.remove();if(!o)return;x=document.createElement('script');x.type='application/ld+json';x.id='ctb-ld';x.text=JSON.stringify(o);document.head.appendChild(x)}
function route(){if(!hv||!tv)return;var p=new URLSearchParams(location.search),s=p.get('tool'),g=p.get('page'),h=$i('tv-h'),b=$i('tv-body'),o=location.origin+'/';
 if(s&&TD[s]){var d=TD[s],n=d[0],en=esc(n);hv.hidden=true;tv.hidden=false;h.textContent=n;$i('tv-name').textContent=n;$i('tv-cat').textContent=d[1];$i('tv-cw').hidden=false;
  b.innerHTML='<p class="lead2">'+en+' online, free. '+esc(d[2])+'</p><div class="ctb-tool" data-tool="'+s+'"></div><h2>How to use '+en+'</h2><ol>'+steps(d)+'</ol><h2>About '+en+'</h2><p>'+esc(d[2])+' Everything runs inside your browser using the File API, so your data stays on your device.</p><h2>'+en+' FAQ</h2><h3>Is '+en+' free?</h3><p>Yes. No account or payment is needed.</p><h3>Are my files uploaded?</h3><p>No. Processing happens locally on your device.</p><h3>Does it work on mobile?</h3><p>Yes, on any modern phone or tablet browser. Very large files depend on your device memory.</p>';
  boot(b.querySelector('.ctb-tool'));
  meta(n+' Online – Free & Private | ConvertToolsBox',(n+': '+d[2]+' Free, no sign-up.').slice(0,158),o+'?tool='+s);
  ld({'@context':'https://schema.org','@type':'WebApplication','name':n,'description':d[2],'applicationCategory':'UtilitiesApplication','operatingSystem':'Any','url':o+'?tool='+s,'offers':{'@type':'Offer','price':'0','priceCurrency':'USD'}})
 }else if(g&&PG[g]){var q2=PG[g];hv.hidden=true;tv.hidden=false;h.textContent=q2.t;$i('tv-name').textContent=q2.t;$i('tv-cw').hidden=true;b.innerHTML=q2.b;
  var f=$i('cf');if(f)f.onsubmit=function(ev){ev.preventDefault();var x=f.elements;location.href='mailto:'+(window.CTB_EMAIL||'')+'?subject='+encodeURIComponent('Message from '+x.n.value)+'&body='+encodeURIComponent(x.m.value+'\n\nFrom: '+x.n.value+' <'+x.e.value+'>')};
  meta(q2.t+' | ConvertToolsBox',q2.d,o+'?page='+g);ld(null)
 }else{hv.hidden=false;tv.hidden=true;if(b)b.innerHTML='';meta(O.t,O.d,O.c);ld(null)}}
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a'):null;if(!a||!hv||e.ctrlKey||e.metaKey||e.shiftKey||a.target=='_blank')return;var h=a.getAttribute('href')||'';if(h.indexOf('/?tool=')!=0&&h.indexOf('/?page=')!=0)return;e.preventDefault();history.pushState({},'',h);route();var nv=$i('nav');if(nv)nv.classList.remove('open');window.scrollTo(0,0)});
addEventListener('popstate',route);route();
})();
(function(){var ck=document.getElementById('ck'),b=document.getElementById('ckb'),t=document.getElementById('totop');
try{if(!localStorage.getItem('ctb_ck'))ck.removeAttribute('hidden')}catch(e){ck.removeAttribute('hidden')}
b.addEventListener('click',function(){ck.setAttribute('hidden','hidden');try{localStorage.setItem('ctb_ck','1')}catch(e){}});
window.addEventListener('scroll',function(){if(window.scrollY>500)t.removeAttribute('hidden');else t.setAttribute('hidden','hidden')},{passive:true});
t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});})();
(function(){var q=document.getElementById('q');if(!q)return;var form=q.closest('form');if(!form)return;
var box=document.createElement('div');box.className='sg';box.setAttribute('role','listbox');form.appendChild(box);
var items=[],hl=-1;
document.querySelectorAll('#grid a.card[href]').forEach(function(a){var h=a.querySelector('h3'),p=a.querySelector('p'),ic=a.querySelector('.ic');
items.push({n:h?h.firstChild.textContent.trim():'',d:p?p.textContent:'',t:((a.getAttribute('data-t')||'')+' '+(h?h.textContent:'')).toLowerCase(),h:a.getAttribute('href'),i:ic})});
function links(){return box.querySelectorAll('a')}
function mark(n){var l=links();if(!l.length)return;if(hl>-1)l[hl].classList.remove('hl');hl=(n+l.length)%l.length;l[hl].classList.add('hl');l[hl].scrollIntoView({block:'nearest'})}
function show(){var v=q.value.trim().toLowerCase();box.textContent='';hl=-1;if(!v){box.className='sg';return}
var w=v.split(/\s+/);var r=items.filter(function(x){return w.every(function(k){return x.t.indexOf(k)>-1})});
r.sort(function(a,b){return (a.n.toLowerCase().indexOf(v)===0?0:1)-(b.n.toLowerCase().indexOf(v)===0?0:1)});
r=r.slice(0,8);
if(!r.length){var e=document.createElement('div');e.className='none';e.textContent='No matching tool found';box.appendChild(e)}
r.forEach(function(x){var a=document.createElement('a');a.href=x.h;if(x.i)a.appendChild(x.i.cloneNode(true));var d=document.createElement('div');var b=document.createElement('span');b.textContent=x.n;var s=document.createElement('small');s.textContent=x.d;d.appendChild(b);d.appendChild(s);a.appendChild(d);box.appendChild(a)});
box.className='sg on'}
q.addEventListener('input',show);q.addEventListener('focus',show);
q.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();mark(hl+1)}else if(e.key==='ArrowUp'){e.preventDefault();mark(hl-1)}
else if(e.key==='Enter'){var l=links();if(l.length){e.preventDefault();location.href=l[hl>-1?hl:0].href}}else if(e.key==='Escape'){box.className='sg'}});
document.addEventListener('click',function(e){if(!form.contains(e.target))box.className='sg'});})();
//]]></script>
