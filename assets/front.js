'use strict';
(()=>{
const $=s=>document.getElementById(s),els=s=>[...document.querySelectorAll(s)],el=(t,s='',c='')=>{const v=document.createElement(t);v.className=c;v.textContent=s;return v},ico=n=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS(e.namespaceURI,'use');u.setAttribute('href','#s-'+n);e.append(u);e.setAttribute('aria-hidden','true');return e};
let timer;function say(s){clearTimeout(timer);$('toast').textContent=s;timer=setTimeout(()=>$('toast').textContent='',2500)}
async function copy(e){
 const v=e.currentTarget.dataset.copy;
 try{await navigator.clipboard.writeText(v);say('已複製 '+v)}
 catch{let h=el('textarea');h.value=v;h.setAttribute('readonly','');h.style.cssText='position:fixed;bottom:1px;opacity:0';document.body.append(h);h.select();let ok=false;try{ok=document.execCommand('copy')}catch{}h.remove();if(ok)say('已複製 '+v);else window.prompt('複製種子',v)}
}
els('[data-copy]').forEach(v=>v.onclick=copy);
const d=$('media'),p=$('player'),f=$('lookup'),slides=els('[data-slide]');let imgNo=0;
els('dialog').forEach(m=>{m.querySelector('[data-close]').onclick=()=>m.close();m.addEventListener('click',e=>{if(e.target===m&&!(e.clientX>m.getBoundingClientRect().left&&e.clientX<m.getBoundingClientRect().right&&e.clientY>m.getBoundingClientRect().top&&e.clientY<m.getBoundingClientRect().bottom))m.close()})});
$('watch').onclick=e=>{if(!d.showModal||(!p.canPlayType('video/mp4')&&!p.canPlayType('video/webm')))return;e.preventDefault();$('clip').hidden=false;$('photo').hidden=true;$('mediaTitle').textContent='60 秒示範｜紫印紅心 Q';d.showModal();if(p.ended)p.currentTime=0;p.play().catch(()=>{});};
d.onclose=()=>p.pause();
let cue=-1;
function sync(override){
 let t=typeof override==='number'?override:p.currentTime;
 let i=Math.max(0,captions.filter(v=>v[0]<=t+.001).length-1);
 if(i!==cue){
  cue=i;
  const [start,headline,caption]=captions[i];
  $('cueName').textContent='0:'+String(start).padStart(2,'0')+'　'+headline;
  $('caption').textContent=caption;
 }
 $('prevCue').disabled=i===0||!p.readyState;
 $('nextCue').disabled=i===captions.length-1||!p.readyState;
}
function seekCue(step){
 let where=captions[cue+step];if(!where||!p.readyState)return;
 p.pause();p.currentTime=where[0]+.18;sync(p.currentTime);
}
$('prevCue').onclick=()=>seekCue(-1);$('nextCue').onclick=()=>seekCue(1);
for(const ev of ['loadedmetadata','canplay','timeupdate','seeked','pause','ended'])p.addEventListener(ev,sync);sync();
function photo(i){
 if(i<0||i>=slides.length)return;imgNo=i;
 const b=slides[i],child=b.querySelector('img'),s=b.parentElement;
 $('clip').hidden=true;$('photo').hidden=false;$('mediaTitle').textContent=s.querySelector('h3').textContent.replace(/^(\d+)/,'$1　');
 $('large').src=child.src;$('large').alt=child.alt;$('mediaDesc').textContent=s.querySelector('p').textContent;
 $('before').disabled=(i===0);$('after').disabled=i===slides.length-1;$('progress').textContent=(i+1)+' / '+slides.length;
 if(!d.open)d.showModal()
}
slides.forEach((v,i)=>v.onclick=()=>photo(i));$('before').onclick=()=>photo(imgNo-1);$('after').onclick=()=>photo(imgNo+1);
d.addEventListener('keydown',e=>{if(!$('photo').hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();photo(imgNo+(e.key==='ArrowLeft'?-1:1))}});
const labels={
 direct:['直接玩','不退、不看收藏。'],
 p0:['重開不翻','完全退出遊戲 → 重開後直接繼續。'],
 p1:['小丑 1 頁','完全退出再開 → 收藏 → 小丑只看第 1 頁 → 繼續。'],
 p2:['小丑 2 頁','完全退出再開 → 收藏 → 小丑從第 1 頁看到第 2 頁 → 繼續。'],
 special:['看封蠟','完全退出再開 → 收藏 → 封蠟一次 → 繼續。'],
 menu:['只回主選單','回主選單，不關程式 → 收藏 → 小丑看到第 3 頁 → 繼續。']
};
const notes={
 A29:['紫印 ♥Q','讓新買的紅心 Q 進起手','peek10',{
 direct:['direct','一對 10','同樣打第 1、2、3、4、6 張。手上只有四張紅心，這一手是一對。',[3,4]],
 menu:['menu','還是沒有 ♥Q','只回主選單不夠，即使看了三頁也跟直接打的起手相同。',[]],
 p0:['p0','一對 K','只關遊戲再進來，多了一張 ♠K。同樣點第 1、2、3、4、6 張，打出一對 K。',[1,2]],
 peek10:['p1','紅心同花','第 2 張是剛才的紫印全像加分 ♥Q。打第 1、2、3、4、6 張，別打 ♦10。',[2]],
 p2:['p2','又是一對 10','雖然有重開，但多看一頁，起手就和直接打相同。',[3,4]]}],
 A99:['舊紅印 K','一頁拿回舊 K，兩頁換新 2','peek9',{
 direct:['direct','第 8 張是新 ♣2','包裡選了藍印倍率 ♣2，下一關立刻拿到。',[8]],
 peek9:['p1','第 1 張是紅印 ♠K','這張 K 在底注 2 就買進來了。包內仍選 ♣2，下一關卻能先把舊 K 拿到。',[1]],
 peek10:['p2','第 8 張又變回 ♣2','包內的牌、選哪一張和扣款都一樣。只多看一頁，原來的紅印 K 就沒進起手。',[8]]}],
 B6:['鋼 Q 過王','鋼 ♥Q 留在手上，一手過窗戶','peek9',{
 direct:['direct','一手上限','原起手不棄、不換序，出 1～5 張共 218 種選法，最高 576 分。只比較第一手。',[3,4,5]],
 p0:['p0','缺一張 9','起手改了，仍然沒有鋼 ♥Q。這條未測出牌分數。',[]],
 peek9:['p1','順子過王','留第 1 張鋼 ♥Q，打第 2～6 張：♠J、♥10、♣9、♣8、♥7。目標是 8,000 分。',[1]]}],
 B109:['金 K ＋ 水星','讓藍印金 K 留手賺錢','special',{
 direct:['direct','結算 $37','出 ♥Q、♣Q，拿到 5,329 分。新買的藍印黃金 ♠K 沒進手。',[1,2]],
 p0:['p0','兩張 K，沒金牌','可以打 K 對，但手上沒有要留下的藍印金 K。',[1,2]],
 special:['special','結算 $40，還有一張水星','留住第 1 張藍印全像黃金 ♠K，只打第 2、3 張 K。仍是 5,329 分，結算多 $3。',[1]]}],
 A18:['雙鋼 K','不翻收藏，反而有雙鋼 K','peek9',{
 direct:['direct','一張鋼 ♣K','新買的加分 ♥6 在第 6 張。兩張舊鋼 ♣K 只抽到一張。',[2]],
 peek9:['p0','兩張鋼 ♣K 一起來','第 2 張是藍印鋼 ♣K，第 3 張是沒印的鋼 ♣K。兩張都是之前買的。',[2,3]],
 p1:['p1','多看一頁反而少一張','藍印鋼 ♣K 沒進起手，改成新買的加分 ♥6。',[2]]}],
 A15:['封蠟換鋼 K','小丑頁數不夠細，改看封蠟','peek10',{
 direct:['direct','只有普通 ♦K','第 2 張是普通 ♦K，不是新買的鋼牌。',[2]],
 p1:['p1','仍抽不到鋼牌','小丑 0、1、2、3、4、6 頁都沒有抽到新鋼 ♦K。',[2]],
 peek10:['special','鋼 ♦K 在第 3 張','這次看的是封蠟，不是小丑。第 2 張是普通 ♦K，第 3 張才是鋼 ♦K。',[3]]}],
 M0:['大理石小丑','不買包也有新牌加入','p1',{
 direct:['direct','三張 8 和兩張 10','第 3 張是之前拿的金印黃金 ♣10。三張 8 和兩張 10 能組葫蘆。',[3]],
 p1:['p1','第 8 張多了一張石牌','大理石小丑會在開戰時加牌。新牌改變位置，讓原本就在牌組裡的石牌進手。',[8]],
 p2:['p2','葫蘆又回來了','第 3 張金印黃金 ♣10 回到手上。這是另挑的例子，不算進標準包成功率。',[3]]}]
};
function chooseDemo(id){
 const a=notes[id],s=samples[id],isB=s.mode==='B';
 for(let b of $('examples').children)b.setAttribute('aria-pressed',b.dataset.id===id);
 $('caseCopy').dataset.copy=s.seed;$('caseCopy').replaceChildren(s.seed,ico('copy'));$('caseCopy').setAttribute('aria-label','複製種子 '+s.seed);
 $('spot').textContent=(isB?'有前置局':'首局')+'　／　底注 '+s.a+'・'+s.b;
 $('labTitle').textContent=a[1];
 let prep=isB?'先開 SLPRIORX 小盲注，發完牌不打，從選項開目標新局。':'直接開目標種子。';
 if(s.mode!=='M')prep+='商店 $'+s.money+'，'+s.tail[0][1].replace('牌包區','買').replace('張','包').replace(' · ','，花 ')+'，選第 '+s.tail[1][1].replace(/包內第\s*/,'')+'（'+s.goal+'）。';
 else prep+='持有大理石小丑，離店後停在選盲注畫面，手上 $69。';
 $('labPrep').textContent=prep;
 function compare(k){
  const [code,goal,detail,marks]=a[3][k],[hand,score]=s.v[k],[tag,inst]=labels[code];
  for(let b of $('opts').children)b.setAttribute('aria-pressed',b.dataset.move===k);
  const timing=code==='direct'?'':s.mode==='M'?'選盲注前：':k.startsWith('peek')?'先看包、不選牌：':'付錢開包前：';
  $('choice').textContent=timing+inst;
  $('hand').replaceChildren(...hand.map(([rank,attr],j)=>{
    const tag=attr.trim(),mark=marks.includes(j+1),m=el('div','','mini'+(mark?' new':'')+(tag?' has':''));
    m.setAttribute('aria-label','第 '+(j+1)+' 張 '+tag+' '+rank);
    const n=el('u',j+1);m.append(n);
    if(rank==='石牌')m.append(el('b',rank,'stone'));
    else{let r=el('b',rank.slice(1),'♥♦'.includes(rank[0])?'red':'');r.append(el('i',rank[0]));m.append(r)}
    if(tag)m.append(el('small',tag,tag.length>=6?'long':''));
    return m;
  }));
  $('score').textContent=goal+(score&&id!=='B109'?'　'+score.toLocaleString('en-US')+' 分':'');
  $('why').textContent=detail;$('route').href='hands.html#'+id+'~'+k;
 }
 $('opts').replaceChildren(...Object.entries(a[3]).map(([k,meta])=>{
  const b=el('button',labels[meta[0]][0]);b.dataset.move=k;b.onclick=()=>compare(k);return b
 }));compare(a[2]);
}
$('examples').replaceChildren(...Object.entries(notes).map(([id,o])=>{const b=el('button',o[0]);b.dataset.id=id;b.onclick=()=>chooseDemo(id);return b}));
chooseDemo('A29');
const clean=s=>s.normalize('NFKC').toUpperCase().replace(/\s+/g,'');
function find(){
 let term=clean($('term').value);
 let filtered=term?catalog.filter(r=>clean(r[0]+r[1]+r[2]+r[4]).includes(term)||r[0]===term.replaceAll('0','O')):catalog;
 const rows=filtered;
 $('count').textContent=term?'共 '+filtered.length+' 筆':'收錄 '+new Set(catalog.map(r=>r[0])).size+' 顆種子 · '+catalog.length+' 個案例';
 const box=$('found');box.scrollTop=0;
 box.replaceChildren(...rows.map(([seed,title,extra,url])=>{
   const anchor=el('a'),t=el('span',title);t.append(el('small',extra));anchor.href=url;anchor.append(el('code',seed),t,ico('right'));return anchor;
 }));
 if(!rows.length)box.append(el('p','沒有這條紀錄。試試短一點的關鍵字，或檢查字母 O 與數字 0。'));
}
els('[data-find]').forEach(b=>b.onclick=()=>{$('term').value='';find();f.showModal();$('term').focus()});
els('.suggestions button').forEach(b=>b.onclick=()=>{$('term').value=b.textContent;find()});
$('term').oninput=find;$('term').onkeydown=e=>{if(!e.isComposing&&e.key==='Enter')$('found').querySelector('a')?.click()};
window.addEventListener('pageshow',()=>{if(d.open)d.close();if(f.open)f.close()});
})();
