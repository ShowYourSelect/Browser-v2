function lsGet(k,d){try{var v=localStorage.getItem(k);return v!==null?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var DAYS_RU=['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'];
var MONTHS_RU=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
function pad(n){return n<10?'0'+n:String(n);}
function $(id){return document.getElementById(id);}

var DEFAULT_BK = [{name:'RGB цвета',url:'https://rgbcolorcode.com',emoji:'🎨',color:'red'},{name:'Qwen AI',url:'https://chat.qwen.ai',emoji:'🤖',color:'cyan'},{name:'Gemini',url:'https://gemini.google.com',emoji:'✨',color:'yellow'},{name:'ChatGPT',url:'https://chat.openai.com',emoji:'💬',color:'green'},{name:'Шрифты',url:'https://fonts.google.com',emoji:'🔤',color:'purple'},{name:'Microsoft',url:'https://microsoft365.com',emoji:'🟦',color:'cyan'},{name:'GitHub',url:'https://github.com',emoji:'🐙',color:'orange'},{name:'YouTube',url:'https://youtube.com',emoji:'▶️',color:'red'}];
var DEFAULT_QL = [{name:'Claude',url:'https://claude.ai',ico:'🤖'},{name:'DeepSeek',url:'https://chat.deepseek.com',ico:'🔮'},{name:'Maps',url:'https://maps.google.com',ico:'🗺️'},{name:'Translate',url:'https://translate.google.com',ico:'🌍'},{name:'Weather',url:'https://weather.com',ico:'🌤️'},{name:'Codepen',url:'https://codepen.io',ico:'💻'}];


// Те же ключи localStorage, что и в v3 / SHOWYOURSELECT — данные не теряются
var BK=lsGet('sys_bk',DEFAULT_BK);
BK=Array.isArray(BK)?BK.map(function(b){return Object.assign({},b,{emoji:b.emoji||b.icon||'🌐'});}):DEFAULT_BK.slice();
var FOLDERS=lsGet('thoryxx_folders',[]);FOLDERS=Array.isArray(FOLDERS)?FOLDERS:[];
var QL=lsGet('sys_ql',DEFAULT_QL),ENGINE=lsGet('sys_engine','https://duckduckgo.com/?q='),FX=lsGet('thx_fx',{lg:true});
var editBkIdx=null,selEmoji='🌐',sortAZ=false;
function saveAll(){lsSet('sys_bk',BK);lsSet('sys_ql',QL);}

var clkPrev=null,clkTimer=0,clkPulseT=0;
function clkAnimDigit(id,val,kind,delay){
  var slot=$(id);if(!slot)return;
  var cur=slot.querySelector('.clk-ch:not(.out)');
  if(cur&&cur.textContent===val)return;
  if(!kind){if(cur)cur.textContent=val;else slot.innerHTML='<span class="clk-ch">'+val+'</span>';return;}
  if(kind==='sec'){
    slot.innerHTML='';
    var ns=document.createElement('span');ns.className='clk-ch sec-in';ns.textContent=val;
    slot.appendChild(ns);return;
  }
  slot.querySelectorAll('.clk-ch.out').forEach(function(x){x.remove();});
  if(cur){
    cur.className='clk-ch out '+(kind==='hour'?'hr-out':'min-out');
    if(delay)cur.style.setProperty('--d',delay+'ms');
    setTimeout(function(){if(cur.parentNode)cur.remove();},820);
  }
  var n=document.createElement('span');
  n.className='clk-ch '+(kind==='hour'?'hr-in':'min-in');
  if(delay)n.style.setProperty('--d',delay+'ms');
  n.textContent=val;
  slot.appendChild(n);
}
function tick(){
  clearTimeout(clkTimer);
  var n=new Date(),hh=pad(n.getHours()),mm=pad(n.getMinutes()),ss=pad(n.getSeconds());
  var cur={h0:hh[0],h1:hh[1],m0:mm[0],m1:mm[1],s0:ss[0],s1:ss[1]};
  var dateTxt=DAYS_RU[n.getDay()]+', '+n.getDate()+' '+MONTHS_RU[n.getMonth()]+' '+n.getFullYear();
  if(!clkPrev){
    clkAnimDigit('clkH0',cur.h0);clkAnimDigit('clkH1',cur.h1);
    clkAnimDigit('clkM0',cur.m0);clkAnimDigit('clkM1',cur.m1);
    clkAnimDigit('clkS0',cur.s0);clkAnimDigit('clkS1',cur.s1);
    $('dateStr').textContent=dateTxt;
  }else{
    var hrChanged=cur.h0!==clkPrev.h0||cur.h1!==clkPrev.h1;
    var minChanged=!hrChanged&&(cur.m0!==clkPrev.m0||cur.m1!==clkPrev.m1);
    if(hrChanged){
      var d=0;
      [['clkH0','h0'],['clkH1','h1'],['clkM0','m0'],['clkM1','m1']].forEach(function(p){
        if(cur[p[1]]!==clkPrev[p[1]]){clkAnimDigit(p[0],cur[p[1]],'hour',d);d+=65;}
      });
      var cEl=$('clock');cEl.classList.remove('is-min','is-hour');void cEl.offsetWidth;cEl.classList.add('is-hour');
      clearTimeout(clkPulseT);clkPulseT=setTimeout(function(){cEl.classList.remove('is-hour');},1150);
    }else if(minChanged){
      var md=0;
      [['clkM0','m0'],['clkM1','m1']].forEach(function(p){
        if(cur[p[1]]!==clkPrev[p[1]]){clkAnimDigit(p[0],cur[p[1]],'min',md);md+=55;}
      });
      var cEl2=$('clock');cEl2.classList.remove('is-min','is-hour');void cEl2.offsetWidth;cEl2.classList.add('is-min');
      clearTimeout(clkPulseT);clkPulseT=setTimeout(function(){cEl2.classList.remove('is-min');},720);
    }
    if(cur.s0!==clkPrev.s0)clkAnimDigit('clkS0',cur.s0,'sec');
    if(cur.s1!==clkPrev.s1)clkAnimDigit('clkS1',cur.s1,'sec');
    if($('dateStr').textContent!==dateTxt)$('dateStr').textContent=dateTxt;
  }
  clkPrev=cur;
  if(!document.hidden)clkTimer=setTimeout(tick,1000-(Date.now()%1000)+15);
}
tick();
document.addEventListener('visibilitychange',function(){if(!document.hidden)tick();else clearTimeout(clkTimer);});

$('engineSel').value=ENGINE;
$('engineSel').addEventListener('change',function(){ENGINE=this.value;lsSet('sys_engine',ENGINE);});
function curEngineName(){var s=$('engineSel');return s&&s.selectedIndex>=0?s.options[s.selectedIndex].textContent:'Поиск';}
function doSearch(){var q=$('searchInp').value.trim();if(TRS.mode==='translate'){trRun(true);return;}if(q){var u=ENGINE+encodeURIComponent(q);addSearchHistory(q,u,curEngineName());window.open(u,'_blank');}}
$('searchBtn').addEventListener('click',doSearch);
$('searchInp').addEventListener('keydown',function(e){if(e.key==='Enter'){if(TRS.mode==='translate'&&(e.metaKey||e.ctrlKey)){e.preventDefault();trOpenExternal();return;}doSearch();}});
// ── Режим Search / Translate ──
var TR_PAIRS=[
 {id:'auto-ru-en',label:'RU ↔ EN',sl:'auto',tl:'smart'},
 {id:'ru-en',label:'RU → EN',sl:'ru',tl:'en'},
 {id:'en-ru',label:'EN → RU',sl:'en',tl:'ru'},
 {id:'auto-ru',label:'Auto → RU',sl:'auto',tl:'ru'},
 {id:'auto-en',label:'Auto → EN',sl:'auto',tl:'en'},
 {id:'ru-de',label:'RU → DE',sl:'ru',tl:'de'},
 {id:'ru-es',label:'RU → ES',sl:'ru',tl:'es'},
 {id:'ru-fr',label:'RU → FR',sl:'ru',tl:'fr'}
];
var TR_SITES=[
 {id:'google',name:'Google',home:'https://translate.google.com/',url:function(sl,tl,q){return 'https://translate.google.com/?sl='+sl+'&tl='+tl+'&text='+encodeURIComponent(q)+'&op=translate';}},
 {id:'deepl',name:'DeepL',home:'https://www.deepl.com/translator',url:function(sl,tl,q){return 'https://www.deepl.com/translator#'+(sl==='auto'?'auto':sl)+'/'+tl+'/'+encodeURIComponent(q);}},
 {id:'yandex',name:'Яндекс',home:'https://translate.yandex.ru/',url:function(sl,tl,q){return 'https://translate.yandex.ru/?lang='+(sl==='auto'?(tl==='ru'?'en-ru':'ru-en'):sl+'-'+tl)+'&text='+encodeURIComponent(q);}}
];
var TRS=lsGet('thx_tr',null)||{};
TRS={mode:TRS.mode==='translate'?'translate':'search',pair:TRS.pair||'auto-ru-en',site:TRS.site||'google'};
function trSave(){lsSet('thx_tr',TRS);}
function trCurPair(){return TR_PAIRS.filter(function(p){return p.id===TRS.pair;})[0]||TR_PAIRS[0];}
function trCurSite(){return TR_SITES.filter(function(s){return s.id===TRS.site;})[0]||TR_SITES[0];}
function trResolveLangs(q){
  var p=trCurPair();
  if(p.tl==='smart'){var isRu=/[а-яё]/i.test(q);return{sl:isRu?'ru':'en',tl:isRu?'en':'ru'};}
  return{sl:p.sl,tl:p.tl};
}
function trCopyText(t){
  try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).catch(function(){trCopyOld(t);});}catch(e){}
  trCopyOld(t);return Promise.resolve();
}
function trCopyOld(t){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');}catch(e){}a.remove();}
var TR_CACHE={},trDeb=0,trAbort=null,trLast='';
function trSetUI(meta,text,state){
  $('trMeta').textContent=meta;
  var out=$('trOut');
  out.textContent=text;
  out.classList.toggle('is-empty',state==='empty');
  out.classList.toggle('is-loading',state==='loading');
  $('trCopy').disabled=!trLast;
  $('trSearch').disabled=!trLast;
}
function trSearchText(){
  if(!trLast)return;
  var u=ENGINE+encodeURIComponent(trLast);
  addSearchHistory(trLast,u,curEngineName());
  window.open(u,'_blank','noopener');
}
function trOpenExternal(){
  var q=$('searchInp').value.trim(),s=trCurSite();
  if(!q){window.open(s.home,'_blank','noopener');return;}
  var lg=trResolveLangs(q);
  window.open(s.url(lg.sl,lg.tl,q),'_blank','noopener');
}
async function trFetch(q,sl,tl,sig){
  try{
    var r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl='+encodeURIComponent(sl)+'&tl='+encodeURIComponent(tl)+'&dt=t&q='+encodeURIComponent(q),{signal:sig});
    if(r.ok){
      var d=await r.json();
      if(Array.isArray(d)&&Array.isArray(d[0])){
        var txt=d[0].map(function(c){return c&&c[0]?c[0]:'';}).join('');
        var det=(typeof d[2]==='string'&&d[2])?d[2]:sl;
        if(txt)return{text:txt,det:det};
      }
    }
  }catch(e){if(e&&e.name==='AbortError')throw e;}
  var mmSl=sl==='auto'?(/^[ -~]+$/.test(q)?'en':'ru'):sl;
  var r2=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(q)+'&langpair='+encodeURIComponent(mmSl+'|'+tl),{signal:sig});
  if(!r2.ok)throw new Error('http');
  var d2=await r2.json();
  if(d2&&d2.responseData&&d2.responseData.translatedText&&Number(d2.responseStatus)!==403){
    return{text:d2.responseData.translatedText,det:mmSl};
  }
  throw new Error('fail');
}
async function trRun(immediate){
  clearTimeout(trDeb);
  if(TRS.mode!=='translate')return;
  var q=$('searchInp').value.trim(),p=trCurPair();
  if(!q){
    if(trAbort)trAbort.abort();
    trLast='';
    trSetUI(p.label,'Перевод появится здесь...','empty');
    return;
  }
  var lg=trResolveLangs(q),meta=(lg.sl==='auto'?'Auto':lg.sl.toUpperCase())+' → '+lg.tl.toUpperCase();
  var key=lg.sl+'|'+lg.tl+'|'+q;
  if(TR_CACHE[key]){
    trLast=TR_CACHE[key].text;
    trSetUI(TR_CACHE[key].meta,trLast,'done');
    return;
  }
  var exec=async function(){
    if(trAbort)trAbort.abort();
    trAbort=typeof AbortController!=='undefined'?new AbortController():null;
    trSetUI(meta,'Переводим…','loading');
    try{
      var res=await trFetch(q,lg.sl,lg.tl,trAbort?trAbort.signal:undefined);
      var finalMeta=(res.det?res.det.toUpperCase():lg.sl.toUpperCase())+' → '+lg.tl.toUpperCase();
      TR_CACHE[key]={text:res.text,meta:finalMeta};
      if($('searchInp').value.trim()===q&&TRS.mode==='translate'){
        trLast=res.text;
        trSetUI(finalMeta,res.text,'done');
      }
    }catch(e){
      if(e&&e.name==='AbortError')return;
      if($('searchInp').value.trim()===q&&TRS.mode==='translate'){
        trLast='';
        trSetUI(meta,'Не удалось перевести здесь — нажмите ↗ справа, чтобы открыть '+trCurSite().name,'empty');
      }
    }
  };
  if(immediate)exec();else trDeb=setTimeout(exec,360);
}
function setMode(m,anim){
  TRS.mode=m;trSave();
  var bar=$('sBar'),inp=$('searchInp');
  bar.dataset.mode=m;
  $('modePrev').setAttribute('aria-disabled',m==='search');$('modeNext').setAttribute('aria-disabled',m==='translate');
  document.querySelectorAll('#modeLbl button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.m===m);});
  var ph=m==='translate'?'Введите текст для перевода...':'Поиск в интернете...';
  if(anim){inp.classList.add('sw');setTimeout(function(){inp.placeholder=ph;inp.classList.remove('sw');},170);}else inp.placeholder=ph;
  if(m==='translate')trRun(true);
}
(function(){
  var ps=$('trPair'),ss=$('trSite');
  TR_PAIRS.forEach(function(p){var o=document.createElement('option');o.value=p.id;o.textContent=p.label;ps.appendChild(o);});
  TR_SITES.forEach(function(s){var o=document.createElement('option');o.value=s.id;o.textContent=s.name;ss.appendChild(o);});
  ps.value=trCurPair().id;ss.value=trCurSite().id;
  ps.addEventListener('change',function(){TRS.pair=this.value;trSave();trRun(true);});
  ss.addEventListener('change',function(){TRS.site=this.value;trSave();});
  $('searchInp').addEventListener('input',function(){if(TRS.mode==='translate')trRun(false);});
  $('trSearch').addEventListener('click',trSearchText);
  $('trCopy').addEventListener('click',function(){if(!trLast)return;trCopyText(trLast);toast('Перевод скопирован ✓');});
  $('trOpen').addEventListener('click',trOpenExternal);
  $('modeNext').addEventListener('click',function(){setMode('translate',true);});
  $('modePrev').addEventListener('click',function(){setMode('search',true);});
  $('modeLbl').addEventListener('click',function(e){var b=e.target.closest('button');if(b)setMode(b.dataset.m,true);});
  $('searchInp').addEventListener('keydown',function(e){if(e.altKey&&e.key==='ArrowRight'){e.preventDefault();setMode('translate',true);}if(e.altKey&&e.key==='ArrowLeft'){e.preventDefault();setMode('search',true);}});
  var bar=$('sBar');bar.classList.add('init');setMode(TRS.mode,false);
  requestAnimationFrame(function(){requestAnimationFrame(function(){bar.classList.remove('init');});});
})();



function renderBK() {
  var grid = document.getElementById('bkGrid');
  grid.innerHTML = '';
  var list = BK.slice();
  if (sortAZ) list.sort(function(a,b) { return a.name.localeCompare(b.name); });

  list.forEach(function(bk) {
    var realIdx = BK.indexOf(bk);
    var a = document.createElement('a');
    a.className = 'bk-card';
    a.href = bk.url; a.target = '_blank'; a.rel = 'noopener';
    a.draggable = true;
    var actions = document.createElement('div'); actions.className = 'bk-actions';
    var edit = document.createElement('button'); edit.className = 'bk-act bk-act-e'; edit.type = 'button'; edit.title = 'Изменить'; edit.textContent = '✎';
    var del = document.createElement('button'); del.className = 'bk-act bk-act-d'; del.type = 'button'; del.title = 'Удалить'; del.textContent = '×';
    actions.append(edit, del);
    var ico = document.createElement('div'); ico.className = 'bk-ico'; ico.textContent = bk.emoji || '🌐';
    var label = document.createElement('span'); label.className = 'bk-label'; label.textContent = bk.name || 'Без названия';
    a.append(actions, ico, label);
    edit.addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); openBkModal(realIdx); });
    del.addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); delBK(realIdx); });
    a.addEventListener('dragstart', function(e) { e.dataTransfer.setData('text/plain', String(realIdx)); e.dataTransfer.effectAllowed='move'; a.classList.add('is-dragging'); });
    a.addEventListener('dragend', function() { a.classList.remove('is-dragging'); grid.querySelectorAll('.drag-over').forEach(function(x){x.classList.remove('drag-over');}); });
    a.addEventListener('dragover', function(e) { e.preventDefault(); a.classList.add('drag-over'); });
    a.addEventListener('dragleave', function() { a.classList.remove('drag-over'); });
    a.addEventListener('drop', function(e) {
      e.preventDefault(); a.classList.remove('drag-over');
      var from = Number(e.dataTransfer.getData('text/plain')), to = BK.indexOf(bk);
      if (!Number.isInteger(from) || from < 0 || from >= BK.length || from === to) return;
      var item = BK.splice(from, 1)[0]; BK.splice(to, 0, item);
      saveAll(); renderBK();
    });
    grid.appendChild(a);
  });
  var add = document.createElement('button');
  add.type='button'; add.className = 'add-card';
  add.innerHTML = '<div class="bk-ico">＋</div><span class="bk-label">Добавить</span>';
  add.onclick = function() { openBkModal(); };
  grid.appendChild(add);
}


// ПАПКИ И САЙТЫ В ПРАВОЙ КОЛОНКЕ
function saveFolders() { lsSet('thoryxx_folders', FOLDERS); }
// ── Диалог (замена prompt/confirm) ──
var DLG=null;
function dlgOpen(o){
  DLG=o;$('dlgTitle').textContent=o.title;
  var body=$('dlgBody');body.innerHTML='';
  if(o.text){var p=document.createElement('p');p.className='dlg-text';p.textContent=o.text;body.appendChild(p);}
  (o.fields||[]).forEach(function(f){
    var w=document.createElement('div');w.className='mf';
    var l=document.createElement('label');l.textContent=f.label;l.htmlFor='dlg_'+f.id;w.appendChild(l);
    var i=document.createElement('input');i.type='text';i.id='dlg_'+f.id;i.value=f.value||'';i.placeholder=f.placeholder||'';i.autocomplete='off';i.spellcheck=false;
    if(f.emoji){
      var row=document.createElement('div');row.className='icon-input-row';
      var pv=document.createElement('span');pv.className='icon-preview';pv.textContent=g1(i.value)||f.placeholder||'🌐';
      var pb=document.createElement('button');pb.type='button';pb.className='btn';pb.style.cssText='flex:none;padding:0 14px';pb.textContent='😀';pb.title='Выбрать эмодзи';
      pb.addEventListener('click',function(){i.focus();i.select();toast('Нажмите Control + Command + Пробел');});
      i.addEventListener('input',function(){pv.textContent=g1(i.value)||f.placeholder||'🌐';});
      i.addEventListener('blur',function(){i.value=g1(i.value);pv.textContent=i.value||f.placeholder||'🌐';});
      row.append(pv,i,pb);w.appendChild(row);
      var h=document.createElement('div');h.className='icon-hint';h.textContent='Поле в фокусе → Control + Command + Пробел откроет системный выбор эмодзи macOS.';w.appendChild(h);
    }else w.appendChild(i);
    body.appendChild(w);
  });
  var ok=$('dlgOk');ok.textContent=o.ok||'Сохранить';ok.classList.toggle('danger',!!o.danger);
  $('dlgOverlay').classList.add('open');
  setTimeout(function(){var f=body.querySelector('input');(f||ok).focus();},80);
}
function dlgClose(){$('dlgOverlay').classList.remove('open');}
function dlgSubmit(){
  if(!DLG||!$('dlgOverlay').classList.contains('open'))return;
  var v={};(DLG.fields||[]).forEach(function(f){var i=$('dlg_'+f.id);v[f.id]=f.emoji?g1(i.value):i.value.trim();});
  if(DLG.validate){var e=DLG.validate(v);if(e){toast(e);return;}}
  var cb=DLG.onOk;dlgClose();if(cb)cb(v);
}
$('dlgOk').addEventListener('click',dlgSubmit);
$('dlgCancel').addEventListener('click',dlgClose);
$('dlgModal').addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();dlgSubmit();}});
function fixUrl(u){u=String(u||'').trim();return u&&!/^https?:\/\//i.test(u)?'https://'+u:u;}
function fById(id){return FOLDERS.find(function(x){return x.id===id;});}
var F_ICO='Иконка — любой эмодзи';
function createFolder(){
  dlgOpen({title:'Новая папка',ok:'Создать',
    fields:[{id:'name',label:'Название',placeholder:'Например, Работа'},{id:'emoji',label:F_ICO,emoji:1,value:'📁',placeholder:'📁'}],
    validate:function(v){return v.name?'':'Введите название папки';},
    onOk:function(v){FOLDERS.push({id:'f'+Date.now(),name:v.name,emoji:v.emoji||'📁',sites:[]});saveFolders();renderFolders();toast('Папка создана ✓');}});
}
function editFolder(id){
  var f=fById(id);if(!f)return;
  dlgOpen({title:'Изменить папку',
    fields:[{id:'name',label:'Название',value:f.name},{id:'emoji',label:F_ICO,emoji:1,value:f.emoji||'📁',placeholder:'📁'}],
    validate:function(v){return v.name?'':'Введите название папки';},
    onOk:function(v){f.name=v.name;f.emoji=v.emoji||f.emoji||'📁';saveFolders();renderFolders();toast('Папка обновлена ✓');}});
}
function deleteFolder(id){
  var f=fById(id);if(!f)return;
  dlgOpen({title:'Удалить папку?',text:'Папка «'+f.name+'» и все сайты внутри будут удалены. Это действие нельзя отменить.',ok:'Удалить',danger:true,
    onOk:function(){FOLDERS=FOLDERS.filter(function(x){return x.id!==id;});saveFolders();renderFolders();toast('Папка удалена');}});
}
function addFolderSite(id){
  var f=fById(id);if(!f)return;
  dlgOpen({title:'Новый сайт в «'+f.name+'»',ok:'Добавить',
    fields:[{id:'name',label:'Название',placeholder:'Название сайта'},{id:'url',label:'Адрес',placeholder:'https://...'},{id:'emoji',label:F_ICO,emoji:1,value:'🌐',placeholder:'🌐'}],
    validate:function(v){return v.name&&v.url?'':'Заполните название и адрес';},
    onOk:function(v){f.sites.push({name:v.name,url:fixUrl(v.url),emoji:v.emoji||'🌐'});saveFolders();renderFolders();toast('Сайт добавлен ✓');}});
}
function editFolderSite(id,i){
  var f=fById(id);if(!f||!f.sites[i])return;var x=f.sites[i];
  dlgOpen({title:'Изменить сайт',
    fields:[{id:'name',label:'Название',value:x.name},{id:'url',label:'Адрес',value:x.url},{id:'emoji',label:F_ICO,emoji:1,value:x.emoji||'🌐',placeholder:'🌐'}],
    validate:function(v){return v.name&&v.url?'':'Заполните название и адрес';},
    onOk:function(v){x.name=v.name;x.url=fixUrl(v.url);x.emoji=v.emoji||x.emoji||'🌐';saveFolders();renderFolders();toast('Сайт обновлён ✓');}});
}
function deleteFolderSite(id,i){
  var f=fById(id);if(!f||!f.sites[i])return;
  dlgOpen({title:'Удалить сайт?',text:'Сайт «'+f.sites[i].name+'» будет удалён из папки «'+f.name+'».',ok:'Удалить',danger:true,
    onOk:function(){f.sites.splice(i,1);saveFolders();renderFolders();toast('Сайт удалён');}});
}

function renderFolders() {
  var root=document.getElementById('folderList');if(!root)return;root.innerHTML='';
  if(!FOLDERS.length){var empty=document.createElement('div');empty.className='folder-empty';empty.textContent='Создайте папку для группировки сайтов';root.appendChild(empty);}
  FOLDERS.forEach(function(f){
    var card=document.createElement('section');card.className='folder-card';
    var head=document.createElement('div');head.className='folder-card-head';
    var em=document.createElement('span');em.className='folder-emoji';em.textContent=f.emoji||'📁';
    var name=document.createElement('span');name.className='folder-name';name.textContent=f.name;
    var edit=document.createElement('button');edit.className='folder-mini';edit.textContent='⋯';edit.title='Настроить';edit.onclick=function(){editFolder(f.id);};
    var del=document.createElement('button');del.className='folder-mini danger';del.textContent='×';del.title='Удалить';del.onclick=function(){deleteFolder(f.id);};
    head.append(em,name,edit,del);card.appendChild(head);
    var list=document.createElement('div');list.className='folder-sites';
    (f.sites||[]).forEach(function(site,i){
      var row=document.createElement('div');row.className='folder-site';
      var link=document.createElement('a');link.href=site.url;link.target='_blank';link.rel='noopener';
      var si=document.createElement('span');si.className='folder-site-emoji';si.textContent=site.emoji||'🌐';
      var sn=document.createElement('span');sn.className='folder-site-name';sn.textContent=site.name;link.append(si,sn);
      var tools=document.createElement('span');tools.className='folder-site-tools';
      var eb=document.createElement('button');eb.textContent='✎';eb.title='Изменить';eb.onclick=function(){editFolderSite(f.id,i);};
      var db=document.createElement('button');db.textContent='×';db.title='Удалить';db.onclick=function(){deleteFolderSite(f.id,i);};
      tools.append(eb,db);row.append(link,tools);list.appendChild(row);
    });
    var add=document.createElement('button');add.className='folder-add-site';add.textContent='＋ Добавить сайт';add.onclick=function(){addFolderSite(f.id);};
    card.append(list,add);root.appendChild(card);
  });
}

function openBkModal(idx) {
  editBkIdx = (idx !== undefined) ? idx : null;
  var bk = editBkIdx !== null ? BK[editBkIdx] : null;
  document.getElementById('bkModalTitle').textContent = editBkIdx !== null ? 'Изменить закладку' : 'Новая закладка';
  document.getElementById('bkName').value = bk ? bk.name : '';
  document.getElementById('bkUrl').value  = bk ? bk.url  : '';
  selEmoji = bk ? (bk.emoji || '🌐') : '🌐';
  document.getElementById('bkEmoji').value = selEmoji;
  document.getElementById('bkEmojiPreview').textContent = selEmoji || '✳';
  document.getElementById('bkOverlay').classList.add('open');
  setTimeout(function() { document.getElementById('bkName').focus(); }, 80);
}

function closeBkModal() { document.getElementById('bkOverlay').classList.remove('open'); editBkIdx = null; }

function saveBk() {
  var name = document.getElementById('bkName').value.trim();
  var url  = document.getElementById('bkUrl').value.trim();
  var emoji = document.getElementById('bkEmoji').value.trim() || '🌐';
  if (!name || !url) { toast('Заполните название и адрес'); return; }
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  var obj = { name: name, url: url, emoji: emoji };
  if (editBkIdx !== null) BK[editBkIdx] = Object.assign({}, BK[editBkIdx], obj);
  else BK.push(obj);
  saveAll(); renderBK(); closeBkModal();
  toast(editBkIdx !== null ? 'Закладка обновлена ✓' : 'Закладка добавлена ✓');
}


function delBK(i) {
  if (!confirm('Удалить закладку "' + BK[i].name + '"?')) return;
  BK.splice(i, 1); saveAll(); renderBK(); toast('Закладка удалена');
}


var bkEmojiInput = document.getElementById('bkEmoji');
if (bkEmojiInput) bkEmojiInput.addEventListener('input', function() {
  selEmoji = this.value.trim() || '✳';
  document.getElementById('bkEmojiPreview').textContent = selEmoji;
});
renderBK();
renderFolders();

function renderQL() {
  var el = document.getElementById('qlList'); el.innerHTML = '';
  QL.forEach(function(q, i) {
    var a = document.createElement('a');
    a.className = 'ql-item'; a.href = q.url; a.target = '_blank'; a.rel = 'noopener';
    a.draggable = true; a.dataset.index = i;
    var icon = document.createElement('span'); icon.textContent = q.ico || '🔗';
    var name = document.createElement('span'); name.textContent = q.name;
    a.append(icon, name);
    a.addEventListener('dragstart', function(e) { e.dataTransfer.setData('text/plain', String(i)); e.dataTransfer.effectAllowed='move'; a.classList.add('is-dragging'); });
    a.addEventListener('dragend', function() { a.classList.remove('is-dragging'); el.querySelectorAll('.drag-over').forEach(function(x){x.classList.remove('drag-over');}); });
    a.addEventListener('dragover', function(e) { e.preventDefault(); a.classList.add('drag-over'); });
    a.addEventListener('dragleave', function() { a.classList.remove('drag-over'); });
    a.addEventListener('drop', function(e) {
      e.preventDefault(); a.classList.remove('drag-over');
      var from = Number(e.dataTransfer.getData('text/plain')), to = QL.indexOf(q);
      if (!Number.isInteger(from) || from < 0 || from >= QL.length || from === to) return;
      var item = QL.splice(from, 1)[0]; QL.splice(to, 0, item);
      lsSet('sys_ql', QL); renderQL();
    });
    el.appendChild(a);
  });
  renderQLMgr();
}


renderQL();

// ── Быстрые ссылки: свой значок, предпросмотр, редактирование ──
function g1(s){s=String(s||'').trim();try{var a=Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s));return a.length?a[0].segment:'';}catch(e){return Array.from(s)[0]||'';}}
var qlEdit=null;
function renderQLMgr(){
  var m=$('qlMgr');if(!m)return;m.innerHTML='';
  QL.forEach(function(q,i){
    var r=document.createElement('div');r.className='ql-mgr-row';
    var n=document.createElement('span');n.className='ql-mgr-name';n.textContent=(q.ico||'🔗')+'  '+q.name;
    var e=document.createElement('button');e.type='button';e.textContent='✎';e.title='Изменить';e.addEventListener('click',function(){qlOpen(i);});
    var d=document.createElement('button');d.type='button';d.textContent='×';d.title='Удалить';d.addEventListener('click',function(){removeQL(i);});
    r.append(n,e,d);m.appendChild(r);
  });
}
function removeQL(i){QL.splice(i,1);lsSet('sys_ql',QL);renderQL();toast('Ссылка удалена');}
function qlPrevUpd(){$('qlPrev').textContent=(g1($('qlIco').value)||'🔗')+'  '+($('qlName').value.trim()||'Название');}
function qlOpen(i){
  qlEdit=(i===undefined)?null:i;var q=qlEdit!==null?QL[i]:{name:'',url:'',ico:''};
  $('qlTitle').textContent=qlEdit!==null?'Изменить ссылку':'Новая ссылка';
  $('qlName').value=q.name;$('qlUrl').value=q.url;$('qlIco').value=q.ico||'';qlPrevUpd();
  $('qlOverlay').classList.add('open');setTimeout(function(){$('qlName').focus();},80);
}
function closeQlModal(){$('qlOverlay').classList.remove('open');qlEdit=null;}
function qlPick(){var f=$('qlIco');f.focus();f.select();toast('Нажмите Control + Command + Пробел');}
function qlSave(){
  var n=$('qlName').value.trim(),u=$('qlUrl').value.trim();
  if(!n||!u){toast('Заполните название и адрес');return;}
  if(!/^https?:\/\//i.test(u))u='https://'+u;
  var o={name:n,url:u,ico:g1($('qlIco').value)||'🔗'};
  if(qlEdit!==null)QL[qlEdit]=Object.assign({},QL[qlEdit],o);else QL.push(o);
  lsSet('sys_ql',QL);renderQL();closeQlModal();toast(qlEdit!==null?'Ссылка обновлена ✓':'Ссылка добавлена ✓');
}
['qlName','qlIco'].forEach(function(id){$(id).addEventListener('input',qlPrevUpd);});
$('qlIco').addEventListener('blur',function(){this.value=g1(this.value);qlPrevUpd();});

// ── Тема: единый Theme (инициализируется в <head>), здесь только интерфейс ──
(function(){
  var row=$('thRow');
  Theme.ui=function(){var v=Theme.pref;row.querySelectorAll('input').forEach(function(i,k){i.checked=i.value===v;if(i.checked)row.style.setProperty('--i',k);});};
  row.addEventListener('change',function(e){if(e.target.name==='th')Theme.set(e.target.value);});
  Theme.ui();
})();

// ── Приветствие: одна последовательность, буква за буквой ──
var SP_GLY={
  A:{w:64,s:["M4,98 L34,6 L64,98","M17,62 L51,62"]},
  D:{w:72,s:["M10,6 L10,96 C58,98 74,74 74,50 C74,18 54,4 10,6"]},
  E:{w:56,s:["M50,8 L10,8 L10,94 L50,94","M10,50 L38,50"]},
  F:{w:52,s:["M10,96 L10,8 L48,8","M10,50 L36,50"]},
  G:{w:74,s:["M62,30 C56,8 22,2 10,26 C-2,52 2,90 26,98 C48,106 70,88 66,62 L36,62"]},
  I:{w:28,s:["M14,6 L14,96"]},
  M:{w:84,s:["M4,98 L4,8 L42,70 L80,8 L80,98"]},
  N:{w:70,s:["M6,98 L6,8 L64,98 L64,8"]},
  O:{w:76,s:["M38,6 C66,6 72,26 72,50 C72,78 62,96 38,96 C10,96 4,74 4,50 C4,22 12,6 38,6"]},
  R:{w:68,s:["M10,98 L10,8 C60,6 66,30 58,44 C50,56 30,58 10,52","M30,50 L64,98"]},
  T:{w:60,s:["M4,8 L56,8","M30,8 L30,96"]},
  V:{w:66,s:["M4,8 L33,96 L62,8"]}
};
function spPhrase(){
  var hr=new Date().getHours();
  var w=hr>=5&&hr<12?"MORNING":hr>=12&&hr<18?"AFTERNOON":"EVENING";
  return "GOOD "+w;
}
(function(){
  var h=document.documentElement;if(!h.classList.contains("splash"))return;
  window.__sp=1;
  var sp=$("splash"),svg=$("spSvg"),sub=$("spSub");
  var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var text=spPhrase();
  var items=[],x=0,i,ch,g,si;
  for(i=0;i<text.length;i++){
    ch=text[i];
    if(ch===" "){if(items.length)items[items.length-1].pause=168;x+=36;continue;}
    g=SP_GLY[ch];if(!g)continue;
    for(si=0;si<g.s.length;si++)items.push({d:g.s[si],x:x,pause:si===g.s.length-1?34:12});
    x+=g.w+16;
  }
  var vb=Math.max(x-16,40);
  svg.setAttribute("viewBox","-10 -16 "+(vb+24)+" 132");
  svg.innerHTML=items.map(function(it){return '<path transform="translate('+it.x+',0)" d="'+it.d+'"/>';}).join("");
  var paths=Array.prototype.slice.call(svg.querySelectorAll("path"));
  var fin=false;
  function finish(){
    if(fin)return;fin=true;
    h.classList.remove("hold");
    var a=sp.animate([{opacity:1},{opacity:0}],{duration:rm?380:700,easing:"ease",fill:"forwards"});
    a.onfinish=function(){h.classList.remove("splash");};
  }
  function arm(){addEventListener("keydown",finish,{once:true});sp.addEventListener("click",finish);}
  function start(){
    if(rm){
      paths.forEach(function(el){el.style.strokeDashoffset="0";});
      svg.style.opacity="1";
      sub.animate([{opacity:0},{opacity:1}],{duration:360,fill:"both"});
      arm();setTimeout(finish,1500);return;
    }
    var plan=paths.map(function(el,n){
      var len=el.getTotalLength()||1;
      var dur=Math.max(len<16?78:118,Math.min(206,58+len*0.48));
      return {el:el,len:len,dur:dur,pause:items[n].pause||0};
    });
    var sum=plan.reduce(function(a,r){return a+r.dur+r.pause;},0);
    var scale=Math.min(1,2280/Math.max(sum,1));
    var t=160;
    plan.forEach(function(r){
      var dur=Math.round(r.dur*scale);
      r.el.style.strokeDasharray=r.len+" "+r.len;
      r.el.style.strokeDashoffset=String(r.len);
      r.el.animate([{strokeDashoffset:r.len},{strokeDashoffset:0}],{duration:dur,delay:t,easing:"cubic-bezier(.37,0,.2,1)",fill:"forwards"});
      t+=dur+Math.round(r.pause*scale);
    });
    svg.style.opacity="1";
    sub.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:420,delay:Math.max(0,t-40),easing:"ease-out",fill:"both"});
    arm();
    setTimeout(finish,t+640);
  }
  if(document.hidden)document.addEventListener("visibilitychange",function f(){if(!document.hidden){document.removeEventListener("visibilitychange",f);start();}});
  else start();
})();
function toggleSP(){FX.splash=FX.splash===false;lsSet('thx_fx',FX);applyFX();}

var HAB = {
  FILE: 'habit-tracker-sync.json', backoff: 0, busy: false,
  cfg: lsGet('sys_hab_cfg', null) || { gist: '' },
  cache: lsGet('sys_hab_cache', null), state: 'off', msg: '', kind: ''
};
if (HAB.cfg.gist) HAB.state = 'loading';

function habEsc(s) { return String(s).replace(/[&<>"']/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function habSet(state, msg, kind) { HAB.state = state; HAB.msg = msg || ''; HAB.kind = kind || ''; }
function habErr(msg, kind) { var e = new Error(msg); e.kind = kind; return e; }
function habParseId(s) { var m = String(s || '').trim().match(/([0-9a-f]{20,40})(?=[\/?#]|$)/i); return m ? m[1].toLowerCase() : ''; }
function habTime(t) { var d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function habMsg(t) { var el = document.getElementById('habMsg'); if (el) el.textContent = t; else toast(t); }

// Тот же отбор записей, что в Habit Tracker (sanitize)
function habSanitize(src) {
  var o = {};
  for (var k in src) {
    var e = src[k];
    if (e && typeof e === 'object' && isFinite(e.t) && /^[hcms]:/.test(k)) o[k] = { v: (e.v === undefined ? null : e.v), t: e.t };
  }
  return o;
}


// ── Привычки: только чтение, бережно к лимитам GitHub ──
// Опрос ≥ 90 с, один запрос за раз, Retry-After / X-RateLimit-*, при ошибке остаётся последняя копия.
var HAB_MIN=90000;
async function habPull(){
  if(!HAB.cfg.gist||HAB.busy)return;
  HAB.busy=true;HAB.last=Date.now();habSet('loading');renderHabits();
  try{
    var r;
    try{r=await fetch('https://api.github.com/gists/'+HAB.cfg.gist,{cache:'no-cache',headers:{'Accept':'application/vnd.github+json'}});}
    catch(e){throw habErr('Нет сети','net');}
    var rem=r.headers.get('X-RateLimit-Remaining'),reset=(+r.headers.get('X-RateLimit-Reset')||0)*1000,ra=(+r.headers.get('Retry-After')||0)*1000;
    if(r.status===403||r.status===429){
      HAB.backoff=Date.now()+(ra||(rem==='0'&&reset>Date.now()?reset-Date.now():5*60000));
      throw habErr('Лимит GitHub','limit');
    }
    if(rem!==null&&+rem<=3&&reset>Date.now())HAB.backoff=reset;
    if(r.status===404)throw habErr('Gist не найден — проверьте ID','notfound');
    if(!r.ok)throw habErr('Ошибка GitHub '+r.status,'http');
    var g=await r.json(),f=g.files&&g.files[HAB.FILE];
    if(!f)throw habErr('В этом Gist нет файла '+HAB.FILE,'nofile');
    var text=f.content;
    if(f.truncated||text==null){try{text=await(await fetch(f.raw_url,{cache:'no-store'})).text();}catch(e){throw habErr('Нет сети','net');}}
    var doc;try{doc=JSON.parse(text);}catch(e){throw habErr('Файл синхронизации повреждён','data');}
    if(!doc||doc.app!=='habit-tracker'||!doc.items||typeof doc.items!=='object')throw habErr('Это не файл Habit Tracker','data');
    var upd=Number(doc.updated)||0;
    if(!HAB.cache||upd>=HAB.cache.updated)HAB.cache={items:habSanitize(doc.items),updated:upd,fetched:Date.now()};else HAB.cache.fetched=Date.now();
    lsSet('sys_hab_cache',HAB.cache);habSet('ok');
  }catch(e){habSet(e.kind==='net'?'offline':'error',e.message,e.kind);}
  finally{HAB.busy=false;renderHabits();renderHabConn();}
}
function habPoll(){if(HAB.cfg.gist&&!document.hidden&&Date.now()>=HAB.backoff&&Date.now()-(HAB.last||0)>=HAB_MIN)habPull();}
function habRefresh(){
  if(!HAB.cfg.gist){habOpenSettings();return;}
  if(Date.now()<HAB.backoff){toast('GitHub просит подождать — показана последняя копия');return;}
  if(Date.now()-(HAB.last||0)<15000){toast('Только что обновлено');return;}
  habPull();
}

async function habConnect(id) {
  id = id || habParseId((document.getElementById('habGistInp') || {}).value);
  if (!id) { habMsg('Не вижу ID Gist в введённом тексте'); return; }
  var prevCfg = HAB.cfg, prevCache = HAB.cache;
  HAB.cfg = { gist: id }; HAB.cache = null; HAB.backoff = 0; HAB.busy = false;
  habMsg('Подключаю…'); await habPull();
  if (HAB.state === 'error' && HAB.kind !== 'limit') {
    var m = HAB.msg; HAB.cfg = prevCfg; HAB.cache = prevCache; habSet(prevCfg.gist ? 'ok' : 'off');
    renderHabConn(); renderHabits(); habMsg(m); return;
  }
  lsSet('sys_hab_cfg', HAB.cfg); renderHabConn(); toast('Привычки подключены ✓');
}
async function habDiscover() {
  var inp = document.getElementById('habTokInp'), token = inp ? inp.value.trim() : '';
  if (!token) { habMsg('Вставьте токен GitHub'); return; }
  inp.value = ''; habMsg('Ищу Gist…');
  try {
    var best = null;
    for (var page = 1; page <= 10; page++) {
      var r = await fetch('https://api.github.com/gists?per_page=100&page=' + page, { cache: 'no-store', headers: { 'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + token } });
      if (r.status === 401) { habMsg('GitHub отклонил токен'); return; }
      if (!r.ok) { habMsg('Ошибка GitHub ' + r.status); return; }
      var list = await r.json();
      list.forEach(function(g) { if (g.files && g.files[HAB.FILE] && (!best || g.created_at < best.created_at)) best = g; });
      if (list.length < 100) break;
    }
    token = '';
    if (!best) { habMsg('Gist с ' + HAB.FILE + ' не найден в этом аккаунте'); return; }
    habConnect(best.id);
  } catch (e) { habMsg('Нет сети'); }
}
function habDisconnect() {
  HAB.cfg = { gist: '' }; HAB.cache = null; habSet('off');
  lsSet('sys_hab_cfg', HAB.cfg); lsSet('sys_hab_cache', null);
  renderHabConn(); renderHabits(); toast('Привычки отключены');
}
function habOpenSettings(ev) {
  if (ev) ev.stopPropagation();
  var p = document.getElementById('settingsPanel');
  if (!p.classList.contains('open')) toggleSettings();
  var i = document.getElementById('habGistInp'); if (i) i.focus();
}

function habModel() {
  var c = HAB.cache; if (!c) return null;
  var it = c.items, hs = [], k;
  for (k in it) if (k.indexOf('h:') === 0) {
    var v = it[k].v;
    if (v && typeof v === 'object') hs.push({ id: k.slice(2), e: v.e || '•', n: String(v.n || ''), o: isFinite(v.o) ? v.o : 0 });
  }
  hs.sort(function(a, b) { return a.o - b.o || (a.id < b.id ? -1 : 1); });
  function on(dt, id) { var e = it['c:' + dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + ':' + id + ':' + dt.getDate()]; return !!e && e.v === 1; }
  var now = new Date(), Y = now.getFullYear(), M = now.getMonth(), D = now.getDate(), done = 0;
  var rows = hs.map(function(h) { var d = on(now, h.id); if (d) done++; return { h: h, d: d }; });
  var week = [];
  for (var i = 6; i >= 0; i--) {
    var dt = new Date(Y, M, D - i), n = 0;
    hs.forEach(function(h) { if (on(dt, h.id)) n++; });
    week.push({ p: hs.length ? Math.round(n / hs.length * 100) : 0, t: DAYS_RU[dt.getDay()].slice(0, 2) + ' ' + dt.getDate() + ': ' + n + '/' + hs.length });
  }
  var dim = new Date(Y, M + 1, 0).getDate(), md = 0;
  for (var d2 = 1; d2 <= dim; d2++) hs.forEach(function(h) { if (on(new Date(Y, M, d2), h.id)) md++; });
  return { rows: rows, done: done, total: hs.length, pct: hs.length ? Math.round(done / hs.length * 100) : 0,
           week: week, month: hs.length ? Math.round(md / (hs.length * dim) * 100) : 0 };
}

function renderHabits() {
  var body = document.getElementById('habBody'); if (!body) return;
  if (!HAB.cfg.gist) {
    body.innerHTML = '<div class="hab-empty"><p>Подключите GitHub Gist Habit Tracker, чтобы видеть привычки здесь.</p><button class="btn btn-p" onclick="habOpenSettings(event)">ПОДКЛЮЧИТЬ</button></div>';
    return;
  }
  var m = habModel();
  if (!m) { body.innerHTML = '<div class="hab-empty"><p>' + (HAB.state === 'error' || HAB.state === 'offline' ? habEsc(HAB.msg) : 'Загружаем привычки…') + '</p></div>'; return; }
  var st = HAB.state === 'loading' ? 'Обновление…' : HAB.state === 'ok' ? 'Обновлено в ' + habTime(HAB.cache.fetched || Date.now()) : 'Показана последняя копия' + (HAB.cache.fetched ? ' · ' + habTime(HAB.cache.fetched) : '');
  body.innerHTML =
    '<div class="hab-summary"><div class="hab-ring-wrap"><div class="hab-ring" style="--p:' + m.pct + '"></div><div class="hab-pct">' + m.pct + '%</div></div>' +
    '<div class="hab-sum"><b>' + m.done + ' <span>/</span> ' + m.total + '</b><span>привычек выполнено сегодня</span></div><div class="hab-week-mini">' + m.week.map(function(w){return '<i style="--h:'+w.p+'%" title="'+habEsc(w.t)+'"></i>';}).join('') + '</div></div>' +
    (m.total ? '<div class="hab-list">' + m.rows.map(function(r) {
      return '<div class="hab-row' + (r.d ? ' done' : '') + '"><span class="hab-emo">' + habEsc(r.h.e) + '</span><span class="hab-name" title="' + habEsc(r.h.n) + '">' + habEsc(r.h.n) + '</span><span class="hab-chk">' + (r.d ? '✓' : '') + '</span></div>';
    }).join('') + '</div>' : '<div class="hab-empty"><p>В трекере пока нет привычек.</p></div>') +
    '<div class="hab-foot"><span class="hab-dot ' + HAB.state + '"></span><span>' + st + '</span><span class="hab-month">Месяц ' + m.month + '%</span></div>';
}

function renderHabConn() {
  var box = document.getElementById('habConn'); if (!box) return;
  var g = HAB.cfg.gist, stop = 'event.stopPropagation();';
  if (g) {
    box.innerHTML = '<div class="hab-conn-ok"><span class="hab-dot ' + HAB.state + '"></span>Подключено · Gist …' + habEsc(g.slice(-6)) + '</div>' +
      '<div style="display:flex;gap:7px;margin-top:8px"><button class="btn btn-s" style="font-size:9px" onclick="' + stop + 'habRefresh()">ОБНОВИТЬ</button>' +
      '<button class="btn btn-s" style="font-size:9px" onclick="' + stop + 'habDisconnect()">ОТКЛЮЧИТЬ</button></div>' +
      '<div class="hab-note">Только чтение: страница не может изменить ваши привычки.</div>';
    return;
  }
  box.innerHTML = '<input class="s-input" id="habGistInp" placeholder="Gist ID или ссылка на Gist" autocomplete="off" spellcheck="false" onkeydown="if(event.key===\'Enter\'){' + stop + 'habConnect()}">' +
    '<button class="btn btn-p" style="width:100%;margin-top:7px;font-size:9px" onclick="' + stop + 'habConnect()">ПОДКЛЮЧИТЬ</button>' +
    '<div class="hab-note">Нет ID? Вставьте токен трекера: страница один раз найдёт Gist сама и не сохранит токен.</div>' +
    '<input class="s-input" id="habTokInp" type="password" placeholder="ghp_… (один раз)" autocomplete="off" autocapitalize="off" spellcheck="false">' +
    '<button class="btn btn-s" style="width:100%;margin-top:7px;font-size:9px" onclick="' + stop + 'habDiscover()">НАЙТИ GIST ПО ТОКЕНУ</button>' +
    '<div class="hab-note" id="habMsg"></div>';
}


renderHabits();renderHabConn();
if(HAB.cfg.gist&&!(HAB.cache&&Date.now()-(HAB.cache.fetched||0)<HAB_MIN))habPull();
setInterval(habPoll,30000);setInterval(renderHabits,60000);
document.addEventListener('visibilitychange',habPoll);window.addEventListener('online',habPoll);window.addEventListener('focus',habPoll);

// ── Погода (open-meteo, без ключа; обновление раз в 30 мин) ──
var WX={city:lsGet('thx_city',null),data:lsGet('thx_wx',null),err:''};
function wcInfo(c){return c===0?['☀️','Ясно']:c===1?['🌤️','Малооблачно']:c===2?['⛅','Облачно с прояснениями']:c===3?['☁️','Пасмурно']:c<=48?['🌫️','Туман']:c<=57?['🌦️','Морось']:c<=67?['🌧️','Дождь']:c<=77?['🌨️','Снег']:c<=82?['🌦️','Ливень']:c<=86?['🌨️','Снегопад']:['⛈️','Гроза'];}
function deg(x){return Math.round(x)+'°';}
function wxAsk(){var q=prompt('Город:',WX.city?WX.city.name||WX.city.q:'');if(!q||!q.trim())return;WX.city={q:q.trim()};WX.data=null;wxLoad(true);}
function wxForm(){var i=$('wxInp');if(i&&i.value.trim()){WX.city={q:i.value.trim()};wxLoad(true);}}
function wxRender(){
  var b=$('wxBox');
  if(!WX.city){b.innerHTML='<div class="w-head"><span>Погода</span></div><div class="w-note">Укажите город — прогноз подтянется сам.</div><div class="wx-form"><input id="wxInp" placeholder="Например, Москва" onkeydown="if(event.key===\'Enter\')wxForm()"><button class="btn btn-p" style="flex:none;padding:0 16px" onclick="wxForm()">ОК</button></div><div class="w-note">'+(WX.err||'')+'</div>';return;}
  var d=WX.data,name=WX.city.name||WX.city.q;
  var h='<div class="w-head"><span>'+habEsc(name)+'</span><button type="button" onclick="wxAsk()">Сменить</button></div>';
  if(!d){b.innerHTML=h+'<div class="w-note">'+(WX.err||'Загружаю…')+'</div>';return;}
  var w=wcInfo(d.cur.weather_code),days='';
  for(var i=1;i<=3&&d.day.time[i];i++){var wd=new Date(d.day.time[i]+'T12:00');days+='<div><span>'+DAYS_RU[wd.getDay()].slice(0,2)+'</span><i>'+wcInfo(d.day.weather_code[i])[0]+'</i><b>'+deg(d.day.temperature_2m_max[i])+'</b><span>'+deg(d.day.temperature_2m_min[i])+'</span></div>';}
  b.innerHTML=h+'<div class="wx-main"><span class="wx-ico">'+w[0]+'</span><div><div class="wx-t">'+deg(d.cur.temperature_2m)+'</div><div class="wx-d">'+w[1]+' · ощущается '+deg(d.cur.apparent_temperature)+'</div><div class="wx-d">Ветер '+Math.round(d.cur.wind_speed_10m)+' м/с · влажность '+d.cur.relative_humidity_2m+'%</div></div></div><div class="wx-days">'+days+'</div>'+(WX.err?'<div class="w-note">'+WX.err+'</div>':'');
}
async function wxLoad(force){
  var c=WX.city;if(!c)return;
  if(!force&&WX.data&&Date.now()-WX.data.t<1800000)return;
  try{
    if(!c.lat){
      var g=await(await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=ru&name='+encodeURIComponent(c.q))).json(),p=g.results&&g.results[0];
      if(!p){WX.err='Город не найден — попробуйте другое название';WX.city=null;wxRender();return;}
      c={q:c.q,name:p.name,lat:p.latitude,lon:p.longitude};WX.city=c;lsSet('thx_city',c);
    }
    var j=await(await fetch('https://api.open-meteo.com/v1/forecast?latitude='+c.lat+'&longitude='+c.lon+'&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4&wind_speed_unit=ms')).json();
    if(!j.current)throw 0;
    WX.data={t:Date.now(),cur:j.current,day:j.daily};lsSet('thx_wx',WX.data);WX.err='';
  }catch(e){WX.err='Нет связи · показана последняя копия';}
  wxRender();
}
wxRender();wxLoad();setInterval(function(){if(!document.hidden)wxLoad();},600000);

// ── Фокус-таймер ──
var FT={m:25,left:1500,run:false,end:0,iv:null},FC=lsGet('thx_focus',{d:'',n:0});
function todayKey(){var n=new Date();return n.getFullYear()+'-'+n.getMonth()+'-'+n.getDate();}
if(FC.d!==todayKey())FC={d:todayKey(),n:0};
function ftRender(){
  var tot=FT.m*60;$('ftTime').textContent=pad(Math.floor(FT.left/60))+':'+pad(FT.left%60);
  $('ftRing').style.setProperty('--p',Math.round((1-FT.left/tot)*100));
  $('ftGo').textContent=FT.run?'Пауза':(FT.left<tot?'Продолжить':'Старт');
  $('ftCount').textContent=FC.n?'Сегодня: '+FC.n:'';
  document.title=FT.run?$('ftTime').textContent+' · THORYXX':'THORYXX';
  document.querySelectorAll('#ftModes button').forEach(function(b){b.classList.toggle('on',+b.dataset.m===FT.m);});
}
function ftStop(){clearInterval(FT.iv);FT.run=false;}
function ftMode(m){ftStop();FT.m=m;FT.left=m*60;ftRender();}
function ftTick(){
  FT.left=Math.max(0,Math.round((FT.end-Date.now())/1000));
  if(FT.left<=0){ftStop();if(FT.m!==5){FC.n++;lsSet('thx_focus',FC);}toast(FT.m===5?'Пауза закончилась':'Сессия завершена');FT.left=FT.m*60;}
  ftRender();
}
$('ftGo').addEventListener('click',function(){
  if(FT.run){ftTick();ftStop();}
  else{FT.run=true;FT.end=Date.now()+FT.left*1000;FT.iv=setInterval(ftTick,500);}
  ftRender();
});
$('ftModes').addEventListener('click',function(e){var b=e.target.closest('button');if(b)ftMode(+b.dataset.m);});
ftRender();

// ── Параметры, эффекты ──
function applyFX(){document.body.classList.toggle('lg',!!FX.lg);var t=$('tog-lg');if(t)t.className='tog'+(FX.lg?' on':'');var s=$('tog-sp');if(s)s.className='tog'+(FX.splash!==false?' on':'');}
function toggleLG(){FX.lg=!FX.lg;lsSet('thx_fx',FX);applyFX();}
applyFX();
// ── История поиска ──
var SEARCH_HIST=lsGet('thoryxx_search_history',[]);
SEARCH_HIST=Array.isArray(SEARCH_HIST)?SEARCH_HIST.filter(function(h){return h&&h.q&&h.url;}):[];
function saveSearchHistory(){lsSet('thoryxx_search_history',SEARCH_HIST);}
function addSearchHistory(q,url,eng){
  q=String(q||'').trim();if(!q||!url)return;
  var ql=q.toLowerCase();
  SEARCH_HIST=SEARCH_HIST.filter(function(h){return !(String(h.q).toLowerCase()===ql&&h.eng===eng);});
  SEARCH_HIST.unshift({q:q,url:url,eng:eng||'Поиск',t:Date.now()});
  if(SEARCH_HIST.length>40)SEARCH_HIST.length=40;
  saveSearchHistory();renderSearchHistory();
}
function removeSearchHistory(idx){
  SEARCH_HIST.splice(idx,1);saveSearchHistory();renderSearchHistory();
}
function clearSearchHistory(){
  if(!SEARCH_HIST.length)return;
  dlgOpen({
    title:'Очистить историю поиска?',
    text:'Все сохранённые поисковые запросы будут удалены.',
    ok:'Очистить',
    danger:true,
    onOk:function(){SEARCH_HIST=[];saveSearchHistory();renderSearchHistory();toast('История очищена');}
  });
}
function histTimeFmt(ts){
  var d=new Date(ts||Date.now());
  return pad(d.getHours())+':'+pad(d.getMinutes());
}
function renderSearchHistory(){
  var list=$('histList'),btn=$('histClearBtn');if(!list)return;
  list.innerHTML='';
  if(btn)btn.hidden=!SEARCH_HIST.length;
  if(!SEARCH_HIST.length){
    var emp=document.createElement('div');emp.className='hist-empty';
    emp.textContent='Запросы из строки Search будут сохраняться здесь';
    list.appendChild(emp);return;
  }
  SEARCH_HIST.forEach(function(item,idx){
    var row=document.createElement('div');row.className='hist-row';
    var a=document.createElement('a');a.className='hist-link';a.href=item.url;a.target='_blank';a.rel='noopener';a.title=item.q;
    var q=document.createElement('span');q.className='hist-q';q.textContent=item.q;
    var meta=document.createElement('span');meta.className='hist-meta';meta.textContent=(item.eng||'Поиск')+' · '+histTimeFmt(item.t);
    a.append(q,meta);
    var del=document.createElement('button');del.type='button';del.className='hist-del';del.title='Удалить';del.setAttribute('aria-label','Удалить запрос');del.textContent='×';
    del.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();removeSearchHistory(idx);});
    row.append(a,del);
    list.appendChild(row);
  });
}
renderSearchHistory();
function applyWidget(){
  var w=FX.widget==='pomo'?'pomo':'history';
  $('histBox').hidden=w!=='history';$('focusBox').hidden=w!=='pomo';
  document.querySelectorAll('#wgSeg button').forEach(function(b){b.classList.toggle('on',b.dataset.w===w);});
}
$('wgSeg').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;FX.widget=b.dataset.w;lsSet('thx_fx',FX);applyWidget();});
applyWidget();
function toggleSettings(){var p=$('settingsPanel');p.classList.toggle('open');if(p.classList.contains('open')){applyFX();renderHabConn();renderQLMgr();}}
document.addEventListener('click',function(e){var p=$('settingsPanel'),b=$('settingsBtn');if(p.classList.contains('open')&&e.target.isConnected&&!p.contains(e.target)&&!b.contains(e.target)&&!e.target.closest('.overlay'))p.classList.remove('open');});
function closeIfBg(e,id){if(e.target.id===id)$(id).classList.remove('open');}
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){document.querySelectorAll('.overlay.open').forEach(function(o){o.classList.remove('open');});$('settingsPanel').classList.remove('open');}
  if((e.metaKey||e.ctrlKey)&&String(e.key).toLowerCase()==='k'){e.preventDefault();$('searchInp').focus();$('searchInp').select();}
});
// подсветка стекла следует за курсором
document.addEventListener('pointermove',function(e){var g=e.target.closest&&e.target.closest('.g');if(!g)return;var r=g.getBoundingClientRect();g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px');});
var toastTimer;
function toast(m,ms){var el=$('toast');el.textContent=m;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.classList.remove('show');},ms||2500);}

