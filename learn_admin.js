/* 竹建學習網：管理後台（只有管理者會載入；權限由後端再檢查一次） */
window.ZJADM=function(root){
root.innerHTML="\n <section id=\"t-login\" hidden><a class=\"back\" href=\"#menu\">← 回目錄</a><h1>先輸入管理密碼</h1><p class=\"lead\">改公告、影片、考試日期、人員需要管理密碼，跟簽到排班用的是同一組。這台電腦會記住 30 天。</p>\n  <form class=\"paper\" id=\"lf\"><label for=\"pw\">管理密碼</label><input id=\"pw\" type=\"password\" autocomplete=\"current-password\"><p class=\"err\" id=\"lerr\" role=\"alert\"></p><div class=\"row\"><button class=\"btn\" id=\"lgo\">確定</button></div></form></section>\n <section id=\"t-notice\"><a class=\"back\" href=\"#menu\">← 回目錄</a><h1>公告</h1><p class=\"lead\">存檔後，首頁和目錄最上面會一起換。</p>\n  <form class=\"paper\" id=\"nf\"><label for=\"nt\">公告內容</label><textarea id=\"nt\" maxlength=\"2000\" disabled>讀取中…</textarea><div class=\"row\"><button class=\"btn\" id=\"ngo\" disabled>存公告</button><span id=\"nmsg\" class=\"ok\" role=\"status\"></span></div></form></section>\n <section id=\"t-video\" hidden><a class=\"back\" href=\"#menu\">← 回目錄</a><h1>影片和類別</h1><p class=\"lead\">影片先上傳到 YouTube，再把網址貼過來。</p>\n  <form class=\"paper\" id=\"vf\" novalidate><h2 id=\"vt\" style=\"margin-top:0\">新增影片</h2>\n   <label for=\"vu\">YouTube 網址</label><input id=\"vu\" inputmode=\"url\" placeholder=\"https://youtu.be/…\"><div class=\"prev\" id=\"vp\" hidden><img alt=\"\"><span></span></div>\n   <label for=\"vn\">標題</label><input id=\"vn\" maxlength=\"80\">\n   <label for=\"vc\">類別</label><select id=\"vc\"></select>\n   <div class=\"two\" id=\"vday\"><div><label for=\"vd\">哪一天上課</label><select id=\"vd\"></select></div><div id=\"nd\" hidden><label for=\"vdate\">新的上課日期</label><input id=\"vdate\" type=\"date\"></div></div>\n   <div id=\"nl\" hidden><label for=\"vl\">這次課程的名稱</label><input id=\"vl\" maxlength=\"80\" placeholder=\"例：第五次上課\"></div>\n   <label for=\"vs\">說明（可以不填）</label><textarea id=\"vs\" class=\"s\" maxlength=\"400\"></textarea>\n   <p class=\"err\" id=\"verr\" role=\"alert\"></p><div class=\"row\"><button class=\"btn\" id=\"vgo\">新增影片</button><button class=\"btn line\" type=\"button\" id=\"vx\" hidden>不改了</button><span id=\"vmsg\" class=\"ok\" role=\"status\"></span></div></form>\n  <h2>影片和教材的類別</h2><form class=\"paper\" id=\"cf\" novalidate><label for=\"cn\" id=\"cl\">新增類別</label><input id=\"cn\" maxlength=\"12\" placeholder=\"例：工安訓練\"><p class=\"err\" id=\"cerr\" role=\"alert\"></p><div class=\"row\"><button class=\"btn\" id=\"cgo\">新增類別</button><button class=\"btn line\" type=\"button\" id=\"cx\" hidden>不改了</button><span id=\"cmsg\" class=\"ok\" role=\"status\"></span></div></form><div id=\"clist\"></div>\n  <div id=\"vlist\"></div></section>\n <section id=\"t-mat\" hidden><a class=\"back\" href=\"#menu\">← 回目錄</a><h1>教材</h1><p class=\"lead\">直接選檔案就好，Word、PDF、Excel、PPT、圖片都可以。同仁登入後，在「試題和教材」或「內訓教材」看得到。</p>\n  <form class=\"paper\" id=\"mf\" novalidate><h2 id=\"mt\" style=\"margin-top:0\">新增教材</h2><div class=\"two\"><div><label for=\"mc\">類別</label><select id=\"mc\"></select><button type=\"button\" id=\"mcn\" style=\"border:0;background:none;min-height:44px;padding:0;font-weight:700;text-decoration:underline;text-underline-offset:5px;cursor:pointer\">新增或改類別</button></div><div><label for=\"mn\">教材名稱</label><input id=\"mn\" maxlength=\"80\" autocomplete=\"off\"></div></div>\n   <label for=\"mk\">要放什麼</label><select id=\"mk\"><option value=\"f\">檔案（Word、PDF、Excel、PPT、圖片）</option><option value=\"u\">網址連結</option></select>\n   <div id=\"mfW\"><label for=\"mfi\">選檔案</label><input id=\"mfi\" type=\"file\" accept=\".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png\"><p class=\"lead\" id=\"mfh\" style=\"margin:8px 0 0\"></p></div>\n   <div id=\"muW\" hidden><label for=\"mu\">連結</label><input id=\"mu\" type=\"url\" maxlength=\"600\" autocomplete=\"off\" placeholder=\"https://drive.google.com/…\"><p class=\"lead\" style=\"margin:8px 0 0\">雲端硬碟要先按「共用」，改成「知道連結的任何人」、「檢視者」，同仁才打得開。拿到連結的人都能看，機密文件不要放。</p></div>\n   <label for=\"ms\">說明（可不填）</label><textarea id=\"ms\" class=\"s\" maxlength=\"400\"></textarea>\n   <p class=\"err\" id=\"merr\" role=\"alert\"></p><div class=\"row\"><button class=\"btn\" id=\"mgo\">新增教材</button><button class=\"btn line\" type=\"button\" id=\"mx\" hidden>不改了</button><span id=\"mmsg\" class=\"ok\" role=\"status\"></span></div></form>\n  <div id=\"mlist\"></div></section>\n <section id=\"t-exam\" hidden><a class=\"back\" href=\"#menu\">← 回目錄</a><h1>重要日期</h1>\n  <div class=\"seg\" role=\"group\" aria-label=\"要改哪一種日期\"><button type=\"button\" id=\"sgE\" aria-pressed=\"true\">乙級考試</button><button type=\"button\" id=\"sgT\" aria-pressed=\"false\">內部教育訓練</button></div>\n  <div id=\"boxT\" hidden><p class=\"lead\">加好以後，目錄和「訓練計畫」都看得到。課名沒登入也查得到，請不要寫個人姓名。</p>\n  <form class=\"paper\" id=\"tf\" novalidate><h2 id=\"tt\" style=\"margin-top:0\">新增課程</h2>\n   <label for=\"tc\">課程名稱</label><input id=\"tc\" maxlength=\"40\" autocomplete=\"off\">\n   <div class=\"two\"><div><label for=\"tk\">日期定了嗎</label><select id=\"tk\"><option value=\"d\">已經定了</option><option value=\"m\">還沒定，只知道月份</option></select></div>\n    <div id=\"tdW\"><label for=\"td\">上課日期</label><input id=\"td\" type=\"date\"></div>\n    <div id=\"tmW\" hidden><label for=\"ty\">預計月份</label><div style=\"display:grid;grid-template-columns:1fr 1fr;gap:10px\"><select id=\"ty\" aria-label=\"年份\"></select><select id=\"tm\" aria-label=\"月份\"></select></div></div>\n    <div><label for=\"th\">時間（可不填）</label><input id=\"th\" maxlength=\"20\" autocomplete=\"off\" placeholder=\"例：14:00～16:00\"></div><div><label for=\"tp\">地點（可不填）</label><input id=\"tp\" maxlength=\"30\" autocomplete=\"off\" placeholder=\"例：B1 會議室\"></div></div>\n   <fieldset id=\"tw\"><legend>誰要上課</legend></fieldset>\n   <p class=\"err\" id=\"terr\" role=\"alert\"></p><div class=\"row\"><button class=\"btn\" id=\"tgo\">新增課程</button><button class=\"btn line\" type=\"button\" id=\"tx\" hidden>不改了</button><span id=\"tmsg\" class=\"ok\" role=\"status\"></span></div></form>\n  <div id=\"tlist\"></div></div>\n  <div id=\"boxE\"><p class=\"lead\">考試資訊的倒數、月曆、日程表，還有目錄上面的重要日期，都會跟著換。</p>\n  <form class=\"paper\" id=\"ef\" novalidate><h2 id=\"et\" style=\"margin-top:0\">新增日期</h2><div class=\"two\"><div><label for=\"ed\">日期</label><input id=\"ed\" type=\"date\"></div><div><label for=\"en\">事項</label><input id=\"en\" maxlength=\"40\" placeholder=\"例：第 2 梯次術科測試\"></div></div>\n   <p class=\"lead\" style=\"margin:12px 0 0\">事項裡有「學科測試」，目錄才會固定顯示它。</p><p class=\"err\" id=\"eerr\" role=\"alert\"></p><div class=\"row\"><button class=\"btn\" id=\"ego\">新增日期</button><button class=\"btn line\" type=\"button\" id=\"ex\" hidden>不改了</button><span id=\"emsg\" class=\"ok\" role=\"status\"></span></div></form>\n  <div id=\"elist\"></div></div></section>\n <section id=\"t-people\" hidden><a class=\"back\" href=\"#menu\">← 回目錄</a><h1>登入人員</h1><p class=\"lead\">新同仁加進來就能登入，用姓名和工號。同仁可以自己改密碼，忘記了就按「重設密碼」，會變回工號。離職的按「停用」，以前的紀錄會留著。</p>\n  <form class=\"paper\" id=\"pf\" novalidate><h2 id=\"pt\" style=\"margin-top:0\">新增人員</h2><div class=\"two\"><div><label for=\"pn\">姓名</label><input id=\"pn\" maxlength=\"12\" autocomplete=\"off\"></div><div><label for=\"pno\">工號</label><input id=\"pno\" maxlength=\"10\" autocomplete=\"off\" placeholder=\"例：085\"></div></div>\n   <p class=\"lead\" id=\"pwarn\" style=\"margin:12px 0 0\" hidden>改姓名後，他在學習網看過的影片會重新計算，因為紀錄是跟著姓名走的。</p><p class=\"err\" id=\"perr\" role=\"alert\"></p><div class=\"row\"><button class=\"btn\" id=\"pgo\">新增人員</button><button class=\"btn line\" type=\"button\" id=\"px\" hidden>不改了</button><span id=\"pmsg\" class=\"ok\" role=\"status\"></span></div></form>\n  <div id=\"plist\"></div></section>\n<dialog id=\"dlg\"><h2 id=\"dt\"></h2><p id=\"dp\"></p><div class=\"row\"><button class=\"btn\" id=\"dy\"></button><button class=\"btn line\" id=\"dn\">取消</button></div></dialog>";

const LEARN_API='https://script.google.com/macros/s/AKfycbwt2qqmyo9ebMcrzdqjms8GHnNg1KlaKTzBF7Nm1FlhM8m-1sekXULYca8qPBFIrn-U/exec';
/* 公告、影片放在試算表「乙級導管排班」，由管理後台維護 */
function learnCached(){try{const o=JSON.parse(localStorage.getItem('zjLearn_v1'));return o&&o.videos&&o.videos.length?o:null}catch(e){return null}}
async function learnLoad(){const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
  try{const o=await(await fetch(LEARN_API+'?action=learn&_='+Date.now(),{cache:'no-store',signal:c.signal})).json();
    if(!o.ok||!o.videos)return null;try{localStorage.setItem('zjLearn_v1',JSON.stringify(o))}catch(e){}return o}
  catch(e){return null}finally{clearTimeout(t)}}
const rocDate=s=>{const a=String(s).split('-');return a.length===3?(a[0]-1911)+'/'+a[1]+'/'+a[2]:s};
const CAT0='01',catOf=v=>v['類別']||CAT0;  // 01＝乙級導管配管，照上課日排；其他類別不分日期
const catsOf=o=>((o&&o.cats&&o.cats.length)?o.cats:[{'編號':CAT0,'名稱':'乙級導管配管'}]).filter(c=>c['編號']===CAT0||o.videos.some(v=>catOf(v)===c['編號']));

const $=i=>document.getElementById(i);
let data=learnCached(),fresh=false,tab='notice',edit=null,busy=false,noticeOld=null;
let token='';try{token=localStorage.getItem('mgrToken')||''}catch(e){}

function ask(t,p,yes,no){return new Promise(ok=>{$('dt').textContent=t;$('dp').textContent=p;$('dy').textContent=yes||'知道了';$('dn').hidden=!no;
  const end=v=>{$('dlg').oncancel=null;$('dlg').close();ok(v)};$('dy').onclick=()=>end(true);$('dn').onclick=()=>end(false);$('dlg').oncancel=e=>{e.preventDefault();end(false)};$('dlg').showModal()})}
async function call(b){const c=new AbortController(),t=setTimeout(()=>c.abort(),45000);let o;
  try{o=await(await fetch(LEARN_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({token},b)),signal:c.signal})).json()}
  catch(e){throw new Error('連不到後端，不確定有沒有存成功。請先重新整理確認，再決定要不要重按。')}finally{clearTimeout(t)}
  if(!o.ok){if(o.relogin){token='';try{localStorage.removeItem('mgrToken')}catch(e){}}throw Object.assign(new Error(o.error||'沒有存成功'),{relogin:!!o.relogin})}return o}
function keep(o){data=Object.assign({},data,o);delete data.ok;try{localStorage.setItem('zjLearn_v1',JSON.stringify(data))}catch(e){}ZJ.fresh(o)}

function show(t){tab=t;try{token=localStorage.getItem('mgrToken')||''}catch(e){}
  ['login','notice','video','mat','exam','people'].forEach(k=>$('t-'+k).hidden=token?k!==t:k!=='login');
  if(!token){$('pw').focus();return}if(!fresh)load();if(t==='people'&&!people)loadPeople();if(t==='mat'){matSel();if(!mats)loadMats()}}
const dirty=()=>(noticeOld!==null&&$('nt').value!==noticeOld)||!!($('vu').value||$('vn').value||$('vs').value||$('en').value||$('pn').value||$('pno').value||$('cn').value);
addEventListener('beforeunload',e=>{if(busy||(token&&dirty()))e.preventDefault()});

$('lf').onsubmit=async e=>{e.preventDefault();$('lerr').textContent='';$('lgo').disabled=true;$('lgo').textContent='確認中…';
  try{const o=await call({action:'login',pw:$('pw').value});token=o.token;try{localStorage.setItem('mgrToken',token)}catch(x){}$('pw').value='';show(tab)}
  catch(x){$('lerr').textContent=x.message}finally{$('lgo').disabled=false;$('lgo').textContent='確定'}};
async function failed(x,what){await ask(what+'沒有存',x.message+'\n\n你打的內容還在畫面上。');if(x.relogin)show(tab)}

/* 公告 */
function drawNotice(){if(!fresh)return;const v=(data.site||{})['首頁公告']||'';$('nt').disabled=false;$('ngo').disabled=false;$('nt').value=v;noticeOld=v}
$('nt').oninput=()=>$('nmsg').textContent='';
$('nf').onsubmit=async e=>{e.preventDefault();if(busy)return;const t=$('nt').value.trim();
  if(!t)return ask('公告是空的','請至少填一個字。');busy=true;$('ngo').disabled=true;$('ngo').textContent='儲存中…';
  try{const o=await call({action:'notice',where:'首頁公告',text:t,old:noticeOld});keep(o);drawNotice();$('nmsg').textContent='已經存好，網站上看得到了。'}
  catch(x){busy=false;await failed(x,'公告')}finally{busy=false;$('ngo').disabled=false;$('ngo').textContent='存公告'}};

/* 影片 */
function yid(u){const m=String(u).match(/(?:youtu\.be\/|shorts\/|live\/|embed\/|[?&]v=)([\w-]{6,})/);return m?m[1]:''}
function drawDays(sel){const L=(data.lessons||[]).slice().sort((a,b)=>a['日期']<b['日期']?1:-1),s=$('vd');s.replaceChildren();
  const add=(v,t)=>{const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o)};add('new','＋ 新的上課日');L.forEach(l=>add(l['日期'],rocDate(l['日期'])+'　'+l['標題']));
  s.value=sel||(L[0]?L[0]['日期']:'new');dayUI()}
function dayUI(){const b=$('vc').value===CAT0,n=b&&$('vd').value==='new';$('vday').hidden=!b;$('nd').hidden=$('nl').hidden=!n}
const allCats=()=>data.cats&&data.cats.length?data.cats:[{'編號':CAT0,'名稱':'乙級導管配管'}];
function drawCatSel(sel){const s=$('vc'),k=sel||s.value||CAT0;s.replaceChildren();allCats().forEach(c=>{const o=document.createElement('option');o.value=c['編號'];o.textContent=c['名稱'];s.appendChild(o)});s.value=k;if(!s.value)s.value=CAT0;dayUI()}
$('vc').onchange=dayUI;
$('vd').onchange=dayUI;
$('vu').oninput=()=>{const i=yid($('vu').value);$('vp').hidden=!i;if(i){$('vp').querySelector('img').src='https://img.youtube.com/vi/'+i+'/mqdefault.jpg';$('vp').querySelector('span').textContent='確認一下是不是這支影片。'}$('vmsg').textContent=''};
function reset(){const keepCat=$('vc').value;edit=null;$('vf').reset();$('vc').value=keepCat||CAT0;$('vt').textContent=$('vgo').textContent='新增影片';$('vx').hidden=true;$('vp').hidden=true;$('verr').textContent='';drawDays()}
$('vx').onclick=reset;
function drawVideos(){if(data.cats)drawCatList();const box=$('vlist');box.replaceChildren();const name={};(data.lessons||[]).forEach(l=>name[l['日期']]=l['標題']);
  const h=document.createElement('h2');h.textContent='現在有 '+data.videos.length+' 支影片';box.appendChild(h);
  const G=[];allCats().forEach(c=>{const L=data.videos.filter(v=>catOf(v)===c['編號']);if(c['編號']!==CAT0){if(L.length)G.push([c['名稱'],L])}else[...new Set(L.map(v=>v['日期']))].sort().reverse().forEach(d=>G.push([c['名稱']+'　'+rocDate(d)+'　'+(name[d]||''),L.filter(v=>v['日期']===d)]))});
  G.forEach(([title,L])=>{const t=document.createElement('div');t.className='day';t.textContent=title;box.appendChild(t);
    L.forEach(v=>{const r=document.createElement('div');r.className='vid';
      r.innerHTML='<img alt="" loading="lazy"><div><b></b><a target="_blank" rel="noopener">在 YouTube 看</a></div><div class="row"><button class="btn line">修改</button><button class="btn line red">移除</button></div>';
      r.querySelector('img').src='https://img.youtube.com/vi/'+yid(v['網址'])+'/mqdefault.jpg';r.querySelector('b').textContent=v['標題'];r.querySelector('a').href=v['網址'];
      const [m,x]=r.querySelectorAll('button');m.setAttribute('aria-label','修改 '+v['標題']);x.setAttribute('aria-label','移除 '+v['標題']);
      m.onclick=()=>{edit=v;$('vu').value=v['網址'];$('vn').value=v['標題'];$('vs').value=v['說明'];drawCatSel(catOf(v));drawDays(v['日期']);$('vu').oninput();$('verr').textContent='';$('vt').textContent='修改影片';$('vgo').textContent='存修改';$('vx').hidden=false;$('vf').scrollIntoView({behavior:'smooth'});$('vn').focus({preventScroll:true})};
      x.onclick=()=>remove(v);box.appendChild(r)})})}
async function remove(v){if(busy)return;if(!await ask('要移除這支影片嗎？','「'+v['標題']+'」\n\n學習網上會看不到，YouTube 上的影片不會刪。試算表「內容備份」會留一份紀錄。','移除','取消'))return;
  busy=true;try{keep(await call({action:'content',tab:'影片',op:'del',id:v['編號'],old:v['標題']}));if(edit===v)reset();drawVideos();drawDays();$('vmsg').textContent=''}catch(x){busy=false;await failed(x,'移除')}finally{busy=false}}
$('vf').onsubmit=async e=>{e.preventDefault();if(busy)return;const k=$('vc').value,b=k===CAT0,n=b&&$('vd').value==='new',v={'類別':k,'網址':$('vu').value.trim(),'標題':$('vn').value.trim(),'說明':$('vs').value.trim(),'日期':!b?'':n?$('vdate').value:$('vd').value,'課名':n?$('vl').value.trim():''};
  const bad=!/^https:\/\//.test(v['網址'])||!yid(v['網址'])?['vu','請貼完整的 YouTube 網址，開頭是 https://']:data.videos.some(x=>x!==edit&&yid(x['網址'])===yid(v['網址']))?['vu','這支影片已經在清單裡了。']:!v['標題']?['vn','請填標題。']:b&&!v['日期']?['vdate','請選上課日期。']:n&&!v['課名']&&!(data.lessons||[]).some(l=>l['日期']===v['日期'])?['vl','請填這次課程的名稱。']:null;
  $('verr').textContent=bad?bad[1]:'';if(bad){$(bad[0]).focus();return}
  busy=true;$('vgo').disabled=true;$('vgo').textContent='儲存中…';const was=edit;
  try{keep(await call(Object.assign({action:'content',tab:'影片',op:was?'edit':'add',v},was?{id:was['編號'],old:was['標題']}:{})));reset();drawVideos();$('vmsg').textContent=was?'已經改好了。':'已經加進學習網，現在共 '+data.videos.length+' 支。'}
  catch(x){busy=false;$('vgo').textContent=was?'存修改':'新增影片';await failed(x,'影片')}finally{busy=false;$('vgo').disabled=false}};

const DATE_DEFAULT=[{"編號": "01", "日期": "2027-04-26", "事項": "第 2 梯次報名開始"}, {"編號": "02", "日期": "2027-05-06", "事項": "第 2 梯次報名截止"}, {"編號": "03", "日期": "2027-06-15", "事項": "第 2 梯次准考證寄送"}, {"編號": "04", "日期": "2027-07-01", "事項": "第 2 梯次公告試場位置"}, {"編號": "05", "日期": "2027-07-04", "事項": "第 2 梯次學科測試"}, {"編號": "06", "日期": "2027-07-05", "事項": "第 2 梯次試題疑義開始"}, {"編號": "07", "日期": "2027-07-11", "事項": "第 2 梯次試題疑義截止"}, {"編號": "08", "日期": "2027-07-30", "事項": "第 2 梯次學科成績公告"}, {"編號": "09", "日期": "2027-08-03", "事項": "第 2 梯次成績單寄送"}, {"編號": "10", "日期": "2027-08-27", "事項": "第 3 梯次報名開始"}, {"編號": "11", "日期": "2027-09-07", "事項": "第 3 梯次報名截止"}, {"編號": "12", "日期": "2027-10-19", "事項": "第 3 梯次准考證寄送"}, {"編號": "13", "日期": "2027-11-04", "事項": "第 3 梯次公告試場位置"}, {"編號": "14", "日期": "2027-11-07", "事項": "第 3 梯次學科測試"}, {"編號": "15", "日期": "2027-11-08", "事項": "第 3 梯次試題疑義開始"}, {"編號": "16", "日期": "2027-11-14", "事項": "第 3 梯次試題疑義截止"}, {"編號": "17", "日期": "2027-12-03", "事項": "第 3 梯次學科成績公告"}, {"編號": "18", "日期": "2027-12-07", "事項": "第 3 梯次成績單寄送"}];
const dayLeft=s=>{const a=s.split('-'),n=new Date();n.setHours(0,0,0,0);return Math.round((new Date(+a[0],a[1]-1,+a[2])-n)/864e5)};
const rocWk=s=>{const a=s.split('-');return rocDate(s)+'（'+'日一二三四五六'[new Date(+a[0],a[1]-1,+a[2]).getDay()]+'）'};
const datesOf=o=>((o&&o.dates)||DATE_DEFAULT).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x['日期'])).sort((a,b)=>a['日期']<b['日期']?-1:1);
/* 影片類別 */
let cEdit=null;
function cReset(){cEdit=null;$('cf').reset();$('cl').textContent=$('cgo').textContent='新增類別';$('cx').hidden=true;$('cerr').textContent=''}
$('cx').onclick=cReset;$('cn').oninput=()=>$('cmsg').textContent='';
function drawCatList(){const B=$('clist');B.replaceChildren();if(!data.cats){$('cgo').disabled=true;B.textContent='後端還是舊版，請沛豫更新到 v1.7。';return}
  data.cats.forEach(c=>{const n=data.videos.filter(v=>catOf(v)===c['編號']).length,r=document.createElement('div');r.className='vid';r.style.gridTemplateColumns='minmax(0,1fr) auto';
    r.innerHTML='<div><b></b><span></span></div><div class="row"><button class="btn line">改名</button><button class="btn line red">移除</button></div>';r.querySelector('b').textContent=c['名稱'];r.querySelector('span').textContent=n?n+' 支影片':'還沒有影片';
    const [m,d]=r.querySelectorAll('button');m.setAttribute('aria-label','改名 '+c['名稱']);d.setAttribute('aria-label','移除 '+c['名稱']);d.hidden=c['編號']===CAT0||n>0;
    m.onclick=()=>{cEdit=c;$('cn').value=c['名稱'];$('cl').textContent='改類別名稱';$('cgo').textContent='存名稱';$('cx').hidden=false;$('cerr').textContent=$('cmsg').textContent='';$('cn').focus()};
    d.onclick=async()=>{if(busy||!await ask('要移除這個類別嗎？','「'+c['名稱']+'」','移除','取消'))return;busy=true;
      try{keep(await call({action:'content',tab:'類別',op:'del',id:c['編號'],old:c['名稱']}));if(cEdit===c)cReset();drawCatList();drawCatSel();$('cmsg').textContent='已經移除。'}catch(z){busy=false;await failed(z,'移除')}finally{busy=false}};
    B.appendChild(r)})}
$('cf').onsubmit=async e=>{e.preventDefault();if(busy)return;const t=$('cn').value.trim(),was=cEdit;$('cerr').textContent=t?'':'請填類別名稱。';if(!t){$('cn').focus();return}
  busy=true;$('cgo').disabled=true;$('cgo').textContent='儲存中…';
  try{keep(await call(Object.assign({action:'content',tab:'類別',op:was?'edit':'add',v:{'名稱':t}},was?{id:was['編號'],old:was['名稱']}:{})));cReset();drawCatList();drawCatSel();drawVideos();$('cmsg').textContent=was?'名稱改好了。':'「'+t+'」加好了，放進影片後同仁就看得到。'}
  catch(x){busy=false;$('cgo').textContent=was?'存名稱':'新增類別';await failed(x,'類別')}finally{busy=false;$('cgo').disabled=false}};

/* 考試日期 */
let eEdit=null;
function eReset(){eEdit=null;$('ef').reset();$('et').textContent=$('ego').textContent='新增日期';$('ex').hidden=true;$('eerr').textContent=''}
$('ex').onclick=eReset;$('en').oninput=()=>$('emsg').textContent='';
function drawDates(){const B=$('elist');B.replaceChildren();if(!data.dates){$('ego').disabled=true;B.textContent='後端還是舊版，請沛豫更新到 v1.5。';return}
  const h=document.createElement('h2');h.textContent='現在有 '+data.dates.length+' 個日期';B.appendChild(h);
  datesOf(data).forEach(x=>{const n=dayLeft(x['日期']),r=document.createElement('div');r.className='vid';r.style.gridTemplateColumns='minmax(0,1fr) auto';
    r.innerHTML='<div><b></b><span></span></div><div class="row"><button class="btn line">修改</button><button class="btn line red">移除</button></div>';
    r.querySelector('b').textContent=x['事項'];r.querySelector('span').textContent=rocWk(x['日期'])+(n<0?'　已過':n?'　還有 '+n+' 天':'　今天');if(n<0)r.style.opacity=.65;
    const [m,d]=r.querySelectorAll('button');m.setAttribute('aria-label','修改 '+x['事項']);d.setAttribute('aria-label','移除 '+x['事項']);
    m.onclick=()=>{eEdit=x;$('ed').value=x['日期'];$('en').value=x['事項'];$('et').textContent='修改日期';$('ego').textContent='存修改';$('ex').hidden=false;$('eerr').textContent=$('emsg').textContent='';$('ef').scrollIntoView({behavior:'smooth'})};
    d.onclick=async()=>{if(busy||!await ask('要移除這個日期嗎？',rocWk(x['日期'])+'\n'+x['事項'],'移除','取消'))return;busy=true;
      try{keep(await call({action:'content',tab:'重要日期',op:'del',id:x['編號'],old:x['事項']}));if(eEdit===x)eReset();drawDates();$('emsg').textContent='已經移除。'}catch(z){busy=false;await failed(z,'移除')}finally{busy=false}};
    B.appendChild(r)})}
$('ef').onsubmit=async e=>{e.preventDefault();if(busy)return;const v={'日期':$('ed').value,'事項':$('en').value.trim()},was=eEdit;
  const bad=!v['日期']?['ed','請選日期。']:!v['事項']?['en','請填事項。']:data.dates.some(x=>x!==was&&x['日期']===v['日期']&&x['事項']===v['事項'])?['en','這個日期和事項已經有了。']:null;
  $('eerr').textContent=bad?bad[1]:'';if(bad){$(bad[0]).focus();return}busy=true;$('ego').disabled=true;$('ego').textContent='儲存中…';
  try{keep(await call(Object.assign({action:'content',tab:'重要日期',op:was?'edit':'add',v},was?{id:was['編號'],old:was['事項']}:{})));eReset();drawDates();$('emsg').textContent=was?'已經改好了。':'已經加好，考試資訊看得到了。'}
  catch(x){busy=false;$('ego').textContent=was?'存修改':'新增日期';await failed(x,'日期')}finally{busy=false;$('ego').disabled=false}};

/* 內部教育訓練：日期沒定的只有月份 */
const trainsOf=o=>((o&&o.trains)||[]).filter(x=>/^\d{4}-\d\d$/.test(x['月份'])).sort((a,b)=>a['月份']!==b['月份']?(a['月份']<b['月份']?-1:1):(a['日期']||'9')<(b['日期']||'9')?-1:1);
const nowYm=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')};
const trainOpen=x=>x['日期']?dayLeft(x['日期'])>=0:x['月份']>=nowYm();
/* 打開教材檔案：PDF、圖片直接看，Word、Excel、PPT 下載 */
/* 訓練教材 */
const viewable=n=>/\.(pdf|jpe?g|png)$/i.test(n||'');
async function openFile(m,auth,say){const see=viewable(m['檔名']);let w=null;if(see){w=window.open('','_blank');if(w)try{w.document.write('<meta charset="utf-8"><title>教材</title><p style="font:20px sans-serif;padding:30px">教材讀取中，請稍等…</p>')}catch(e){}}
  const c=new AbortController(),t=setTimeout(()=>c.abort(),120000);let o=null;say('讀取中…');
  try{o=await(await fetch(LEARN_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({action:'matfile',id:m['編號']},auth)),signal:c.signal})).json()}catch(e){}clearTimeout(t);
  if(!o||!o.ok){if(w)w.close();say('');return (o&&o.error)||'打不開，請檢查網路，再按一次。'}
  const b=Uint8Array.from(atob(o.data),x=>x.charCodeAt(0)),u=URL.createObjectURL(new Blob([b],{type:o.mime}));
  if(w)w.location.href=u;else{const a=document.createElement('a');a.href=u;a.download=o.name;document.body.appendChild(a);a.click();a.remove()}
  setTimeout(()=>URL.revokeObjectURL(u),600000);say('');return ''}
let mats=null,mEdit=null;
function matSel(k){const s=$('mc'),v=k||s.value||CAT0;s.replaceChildren(...allCats().map(c=>new Option(c['名稱'],c['編號'])));s.value=v;if(!s.value)s.value=CAT0}
function mReset(){const k=$('mc').value;mEdit=null;$('mf').reset();matSel(k);$('mt').textContent=$('mgo').textContent='新增教材';$('mx').hidden=true;$('merr').textContent='';mMode()}
const MH='一個檔案最大 15 MB。建議用 PDF，手機看最方便；Word 會變成下載。';
function mMode(){const f=$('mk').value==='f';$('mfW').hidden=!f;$('muW').hidden=f;$('mfh').textContent=mEdit&&mEdit['檔']?'現在的檔案：'+mEdit['檔名']+'。不換檔案就不用選。':MH}
$('mk').onchange=mMode;mMode();
$('mfi').onchange=()=>{const f=$('mfi').files[0];$('merr').textContent=$('mmsg').textContent='';if(f&&!$('mn').value.trim())$('mn').value=f.name.replace(/\.[^.]+$/,'').slice(0,80)};
const b64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=()=>no(new Error('讀不到這個檔案，請重新選一次。'));r.readAsDataURL(f)});
async function sendFile(f){const c=new AbortController(),t=setTimeout(()=>c.abort(),180000),data=await b64(f);let o=null;try{o=await(await fetch(LEARN_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'upload',token,name:f.name,data}),signal:c.signal})).json()}catch(e){}clearTimeout(t);
  if(!o)throw new Error('檔案傳到一半斷掉了，請檢查網路再按一次。');if(!o.ok){if(/未知動作/.test(o.error||''))throw new Error('後端還是舊版，請沛豫更新到 v2.1。');if(o.relogin){token='';try{localStorage.removeItem('mgrToken')}catch(e){}}throw Object.assign(new Error(/Drive|權限|permission|授權/i.test(o.error)?'後端還沒有雲端硬碟的權限，請沛豫到 Apps Script 執行一次 setup，並按允許。':o.error),{relogin:!!o.relogin})}return o}
$('mx').onclick=mReset;$('mcn').onclick=()=>{ZJ.go('a-video');setTimeout(()=>{$('cf').scrollIntoView({block:'center'});$('cn').focus()},80)};$('mn').oninput=()=>$('mmsg').textContent='';
async function loadMats(){$('mlist').textContent='讀取中…';$('mgo').disabled=true;try{mats=(await call({action:'mats'})).mats;$('mgo').disabled=false;drawMats()}catch(x){mats=null;$('mlist').textContent=/未知動作/.test(x.message)?'後端還是舊版，請沛豫更新到 v2.0。':x.message;if(x.relogin)show(tab)}}
function drawMats(){const B=$('mlist');B.replaceChildren();const h=document.createElement('h2');h.textContent=mats.length?'現在有 '+mats.length+' 份教材':'還沒有教材';B.appendChild(h);
  allCats().forEach(c=>{const L=mats.filter(m=>(m['類別']||CAT0)===c['編號']);if(!L.length)return;const g=document.createElement('p');g.className='day';g.textContent=c['名稱'];B.appendChild(g);
    L.forEach(x=>{const r=document.createElement('div');r.className='vid';r.style.gridTemplateColumns='minmax(0,1fr) auto';r.innerHTML='<div><b></b><a target="_blank" rel="noopener">打開看看</a></div><div class="row"><button class="btn line">修改</button><button class="btn line red">移除</button></div>';
      r.querySelector('b').textContent=x['標題'];const A=r.querySelector('a');if(x['檔']){A.textContent=x['檔名'];A.href='#';A.onclick=async e=>{e.preventDefault();if(A.dataset.b)return;A.dataset.b=1;const z=await openFile(x,{token},t=>A.textContent=t||x['檔名']);delete A.dataset.b;if(z)await ask('打不開',z)}}else if(/^https:\/\//.test(x['網址']))A.href=x['網址'];const [m,d]=r.querySelectorAll('button');m.setAttribute('aria-label','修改 '+x['標題']);d.setAttribute('aria-label','移除 '+x['標題']);
      m.onclick=()=>{mEdit=x;matSel(x['類別']||CAT0);$('mn').value=x['標題'];$('mk').value=x['檔']?'f':'u';$('mfi').value='';$('mu').value=x['網址'];mMode();$('ms').value=x['說明'];$('mt').textContent='修改教材';$('mgo').textContent='存修改';$('mx').hidden=false;$('merr').textContent=$('mmsg').textContent='';$('mf').scrollIntoView({behavior:'smooth'})};
      d.onclick=async()=>{if(busy||!await ask('要移除這份教材嗎？','「'+x['標題']+'」\n\n學習網上會看不到，雲端硬碟的檔案不會刪。','移除','取消'))return;busy=true;
        try{mats=(await call({action:'content',tab:'教材',op:'del',id:x['編號'],old:x['標題']})).mats;if(mEdit===x)mReset();drawMats();$('mmsg').textContent='已經移除。'}catch(z){busy=false;await failed(z,'移除')}finally{busy=false}};B.appendChild(r)})})}
$('mf').onsubmit=async e=>{e.preventDefault();if(busy)return;const was=mEdit,v={'類別':$('mc').value,'標題':$('mn').value.trim(),'網址':$('mu').value.trim(),'說明':$('ms').value.trim()};
  const isF=$('mk').value==='f',f=isF?$('mfi').files[0]:null,same=isF&&!f&&was&&was['檔'];if(isF)v['網址']='';
  const bad=isF&&!f&&!same?['mfi','請選一個檔案。']:f&&!/\.(pdf|docx?|xlsx?|pptx?|jpe?g|png)$/i.test(f.name)?['mfi','只能放 Word、PDF、Excel、PPT、JPG、PNG。']:f&&f.size>15*1048576?['mfi','這個檔案 '+(f.size/1048576).toFixed(1)+' MB，超過 15 MB。請先壓縮，或改放連結。']:f&&!f.size?['mfi','這個檔案是空的。']:!v['標題']?['mn','請填教材名稱。']:!isF&&!/^https:\/\/\S{4,}$/.test(v['網址'])?['mu','請貼上完整連結，要用 https:// 開頭。']:!isF&&mats.some(x=>x!==was&&x['網址']===v['網址'])?['mu','這個連結已經加過了。']:null;
  $('merr').textContent=bad?bad[1]:'';if(bad){$(bad[0]).focus();return}busy=true;$('mgo').disabled=true;$('mgo').textContent=f?'檔案上傳中，請不要關掉…':'儲存中…';
  try{if(f){const u=await sendFile(f);v['檔']=u.ref;v['檔名']=u.name}else if(same)v['沿用']=true;
    mats=(await call(Object.assign({action:'content',tab:'教材',op:was?'edit':'add',v},was?{id:was['編號'],old:was['標題']}:{}))).mats;mReset();drawMats();$('mmsg').textContent=was?'已經改好了。':'「'+v['標題']+'」加好了，同仁看得到了。'}
  catch(x){busy=false;$('mgo').textContent=was?'存修改':'新增教材';await failed(x,'教材')}finally{busy=false;$('mgo').disabled=false}};

/* 內部教育訓練 */
const WHO=['全體同仁','總經理室','業務部','工務部','管理部','財務部','專案室','資訊室'];let tEdit=null;
WHO.forEach(w=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.value=w;l.append(c,w);$('tw').appendChild(l);
  c.onchange=()=>{if(!c.checked)return;$('tw').querySelectorAll('input').forEach(i=>{if(i!==c&&(w===WHO[0]||i.value===WHO[0]))i.checked=false})}});
const Y0=new Date().getFullYear();for(let y=Y0;y<=Y0+2;y++)$('ty').add(new Option((y-1911)+' 年',y));for(let m=1;m<=12;m++)$('tm').add(new Option(m+' 月',String(m).padStart(2,'0')));
function tMode(){const m=$('tk').value==='m';$('tdW').hidden=m;$('tmW').hidden=!m}
function setYm(y,m){if(![...$('ty').options].some(o=>o.value===y))$('ty').add(new Option((y-1911)+' 年',y),0);$('ty').value=y;$('tm').value=m}
function tReset(){tEdit=null;$('tf').reset();tMode();const n=new Date(),x=new Date(n.getFullYear(),n.getMonth()+1,1);setYm(String(x.getFullYear()),String(x.getMonth()+1).padStart(2,'0'));$('tt').textContent=$('tgo').textContent='新增課程';$('tx').hidden=true;$('terr').textContent=''}
$('tk').onchange=tMode;$('tx').onclick=tReset;$('tc').oninput=()=>$('tmsg').textContent='';
function seg(t){$('boxT').hidden=!t;$('boxE').hidden=t;$('sgT').setAttribute('aria-pressed',t);$('sgE').setAttribute('aria-pressed',!t)}
$('sgT').onclick=()=>seg(true);$('sgE').onclick=()=>seg(false);
function drawTrains(){const B=$('tlist');B.replaceChildren();if(!data.trains){$('tgo').disabled=true;B.textContent='後端還是舊版，請沛豫更新到 v1.9。';return}
  $('tgo').disabled=false;const h=document.createElement('h2'),L=trainsOf(data);h.textContent=L.length?'現在有 '+L.length+' 堂課':'還沒有課程';B.appendChild(h);
  L.forEach(x=>{const r=document.createElement('div'),done=!trainOpen(x);r.className='vid';r.style.gridTemplateColumns='minmax(0,1fr) auto';
    r.innerHTML='<div><b></b><span></span></div><div class="row"><button class="btn line">修改</button><button class="btn line red">移除</button></div>';
    const when=x['日期']?rocWk(x['日期'])+(done?'　已完成':''):(x['月份'].slice(0,4)-1911)+' 年 '+(+x['月份'].slice(5))+' 月'+(done?'　月份過了，請補日期':'　日期還沒定');
    r.querySelector('b').textContent=x['課程'];r.querySelector('span').textContent=[when,x['時間'],x['地點'],x['對象']].filter(Boolean).join('　');if(done&&x['日期'])r.style.opacity=.65;
    const [m,d]=r.querySelectorAll('button');m.setAttribute('aria-label','修改 '+x['課程']);d.setAttribute('aria-label','移除 '+x['課程']);
    m.onclick=()=>{tReset();tEdit=x;$('tc').value=x['課程'];$('tk').value=x['日期']?'d':'m';$('td').value=x['日期'];setYm(x['月份'].slice(0,4),x['月份'].slice(5));tMode();$('th').value=x['時間'];$('tp').value=x['地點'];const W=x['對象'].split('、');$('tw').querySelectorAll('input').forEach(i=>i.checked=W.includes(i.value));
      $('tt').textContent='修改課程';$('tgo').textContent='存修改';$('tx').hidden=false;$('tmsg').textContent='';$('tf').scrollIntoView({behavior:'smooth'})};
    d.onclick=async()=>{if(busy||!await ask('要移除這堂課嗎？',x['課程']+'\n'+when,'移除','取消'))return;busy=true;
      try{keep(await call({action:'content',tab:'內部訓練',op:'del',id:x['編號'],old:x['課程']}));if(tEdit===x)tReset();drawTrains();$('tmsg').textContent='已經移除。'}catch(z){busy=false;await failed(z,'移除')}finally{busy=false}};
    B.appendChild(r)})}
$('tf').onsubmit=async e=>{e.preventDefault();if(busy)return;const m=$('tk').value==='m',dt=m?'':$('td').value,was=tEdit,W=[...$('tw').querySelectorAll('input:checked')].map(i=>i.value).join('、');
  const v={'課程':$('tc').value.trim(),'日期':dt,'月份':m?$('ty').value+'-'+$('tm').value:dt.slice(0,7),'時間':$('th').value.trim(),'地點':$('tp').value.trim(),'對象':W};
  const bad=!v['課程']?['tc','請填課程名稱。']:!m&&!dt?['td','請選上課日期；還沒定的話，上面改選「只知道月份」。']:!W?['','請勾選誰要上課。']:data.trains.some(x=>x!==was&&x['課程']===v['課程']&&x['月份']===v['月份']&&x['日期']===dt&&x['時間']===v['時間']&&x['對象']===W)?['tc','這堂課已經有了。']:null;
  $('terr').textContent=bad?bad[1]:'';if(bad){(bad[0]?$(bad[0]):$('tw').querySelector('input')).focus();return}busy=true;$('tgo').disabled=true;$('tgo').textContent='儲存中…';
  try{keep(await call(Object.assign({action:'content',tab:'內部訓練',op:was?'edit':'add',v},was?{id:was['編號'],old:was['課程']}:{})));tReset();drawTrains();$('tmsg').textContent=was?'已經改好了。':'「'+v['課程']+'」加好了，目錄看得到了。'}
  catch(x){busy=false;$('tgo').textContent=was?'存修改':'新增課程';await failed(x,'課程')}finally{busy=false;$('tgo').disabled=false}};
tReset();

/* 登入人員 */
let people=null,pEdit=null;
function pReset(){pEdit=null;$('pf').reset();$('pt').textContent=$('pgo').textContent='新增人員';$('px').hidden=$('pwarn').hidden=true;$('perr').textContent=''}
$('px').onclick=pReset;$('pn').oninput=()=>{$('pmsg').textContent='';$('pwarn').hidden=!(pEdit&&$('pn').value.trim()!==pEdit.name)};
async function loadPeople(){$('plist').textContent='讀取中…';$('pgo').disabled=true;
  try{people=(await call({action:'people'})).people;$('pgo').disabled=false;drawPeople()}
  catch(x){people=null;$('plist').textContent=/未知動作/.test(x.message)?'後端還是舊版，請沛豫更新到 v1.6。':x.message;if(x.relogin)show(tab)}}
function drawPeople(){const B=$('plist');B.replaceChildren();[[true,'可以登入'],[false,'已停用']].forEach(([on,name])=>{const L=people.filter(p=>p.on===on).sort((a,b)=>a.no<b.no?-1:1);if(!L.length)return;
  const h=document.createElement('h2');h.textContent=name+' '+L.length+' 人';B.appendChild(h);
  L.forEach(p=>{const r=document.createElement('div');r.className='vid';r.style.gridTemplateColumns='minmax(0,1fr) auto';r.innerHTML='<div><b></b><span></span></div><div class="row"><button class="btn line">修改</button><button class="btn line"></button></div>';
    r.querySelector('b').textContent=p.name;r.querySelector('span').textContent='工號 '+p.no+(p.own?'　已自己改密碼':'')+(p.view?'　可看管理後台':'');if(!on)r.style.opacity=.7;
    const [m,s]=r.querySelectorAll('button');s.textContent=on?'停用':'恢復';if(on)s.classList.add('red');m.setAttribute('aria-label','修改 '+p.name);s.setAttribute('aria-label',s.textContent+' '+p.name);
    m.onclick=()=>{pEdit=p;$('pn').value=p.name;$('pno').value=p.no;$('pt').textContent='修改人員';$('pgo').textContent='存修改';$('px').hidden=false;$('pwarn').hidden=true;$('perr').textContent=$('pmsg').textContent='';$('pf').scrollIntoView({behavior:'smooth'})};
    s.onclick=async()=>{if(busy||(on&&!await ask('要停用 '+p.name+' 嗎？','停用後就不能登入學習網，之後可以按「恢復」。','停用','取消')))return;busy=true;
      try{people=(await call({action:'person',old:p.name,oldNo:p.no,name:p.name,no:p.no,on:!on})).people;if(pEdit===p)pReset();drawPeople();$('pmsg').textContent=p.name+(on?' 已停用。':' 可以登入了。')}catch(x){busy=false;await failed(x,s.textContent)}finally{busy=false}};
    if(p.own){const k=document.createElement('button');k.className='btn line';k.textContent='重設密碼';k.setAttribute('aria-label','重設密碼 '+p.name);m.before(k);
      k.onclick=async()=>{if(busy||!await ask('要重設 '+p.name+' 的密碼嗎？','重設後，他就用工號登入，原本自己改的密碼會失效。','重設密碼','取消'))return;busy=true;
        try{people=(await call({action:'person',old:p.name,oldNo:p.no,name:p.name,no:p.no,on:p.on,reset:true})).people;drawPeople();$('pmsg').textContent=p.name+' 的密碼已經變回工號。'}catch(x){busy=false;await failed(x,'重設密碼')}finally{busy=false}}}
    B.appendChild(r)})})}
$('pf').onsubmit=async e=>{e.preventDefault();if(busy)return;const was=pEdit,n=$('pn').value.trim(),no=$('pno').value.trim(),bad=!n?['pn','請填姓名。']:!no?['pno','請填工號。']:null;
  $('perr').textContent=bad?bad[1]:'';if(bad){$(bad[0]).focus();return}busy=true;$('pgo').disabled=true;$('pgo').textContent='儲存中…';
  try{people=(await call(Object.assign({action:'person',name:n,no},was?{old:was.name,oldNo:was.no,on:was.on}:{add:true}))).people;pReset();drawPeople();$('pmsg').textContent=n+(was?' 已經改好了。':' 加好了，現在就能登入。')}
  catch(x){busy=false;$('pgo').textContent=was?'存修改':'新增人員';await failed(x,'人員')}finally{busy=false;$('pgo').disabled=false}};

async function load(){const o=await learnLoad();if(!o){if(!fresh){$('nt').value='讀不到公告。請檢查網路，再重新整理。';$('vlist').textContent='讀不到影片清單，請重新整理。';$('vgo').disabled=true;data=data||{videos:[]}}return}
  if(fresh)return;data=o;fresh=true;$('vgo').disabled=false;ZJ.fresh(o);drawNotice();drawCatSel();drawDays();drawVideos();drawCatList();drawDates();drawTrains()}
return{show};

};
