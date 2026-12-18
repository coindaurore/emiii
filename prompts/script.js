'use strict';
const $=s=>document.querySelector(s);
const state={data:[],category:'',tag:'',query:new URLSearchParams(location.search).get('q')||''};
const colors=['#eee8f7','#f9e4e8','#e3edf8','#fff0d2','#e5e0f0','#e5eff9'];
const query=$('#query'),cats=$('#categories'),tags=$('#tags'),cards=$('#cards'),count=$('#count');
query.value=state.query;
let timer;
function announce(message){const toast=$('#toast');toast.textContent=message;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,3000)}
function element(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function validate(data){
  if(!Array.isArray(data))throw Error('資料必須是一個 JSON 陣列。');
  const ids=new Set();
  for(const p of data){
    if(!p||typeof p!=='object'||!['id','title','category','description','prompt'].every(k=>typeof p[k]==='string')||!p.id.trim()||!p.title.trim()||!p.category.trim()||!p.prompt.trim()||!Array.isArray(p.tags)||p.tags.some(t=>typeof t!=='string'||!t.trim())||ids.has(p.id))throw Error('有指令欄位缺漏、格式不符或重複 ID。');
    ids.add(p.id);
  }
  return data;
}
function load(data){
  state.data=validate(data);state.category='';state.tag='';
  const allTags=[...new Set(state.data.flatMap(p=>p.tags))].sort((a,b)=>a.localeCompare(b,'zh-Hant'));
  tags.replaceChildren(new Option('全部標籤',''));for(const t of allTags)tags.add(new Option(t,t));
  $('#error').hidden=true;
  const samples=state.data.filter(p=>p.sample===true).length;
  $('#data-note').hidden=!samples;
  $('#data-note').textContent=samples?'目前含 '+samples+' 則示範指令，供測試收藏庫功能；正式收藏內容將由 Emily 日後匯入。':'';
  render();
}
function categories(){
  return [...new Set(state.data.map(p=>p.category))];
}
function render(){
  const all=categories();
  cats.replaceChildren();
  for(const cat of ['',...all]){
    const b=element('button','',cat||'全部');b.type='button';b.setAttribute('aria-pressed',String(state.category===cat));b.onclick=()=>{state.category=cat;render();[...cats.children].find(x=>x.textContent===(cat||'全部'))?.focus()};cats.append(b)
  }
  const term=state.query.trim().toLowerCase();
  const selected=state.data.filter(p=>(!state.category||p.category===state.category)&&(!state.tag||p.tags.includes(state.tag))&&[p.title,p.category,p.description,p.prompt,...p.tags].join(' ').toLowerCase().includes(term));
  cards.replaceChildren();count.textContent='共 '+selected.length+' 則指令';$('#empty').hidden=selected.length!==0;
  for(const p of selected){
    const card=element('article','prompt-card');
    const badge=element('span','category',p.category);badge.style.background=colors[all.indexOf(p.category)%colors.length];card.append(badge,element('h2','',p.title),element('p','description',p.description));
    const tagList=element('div','tag-list');
    for(const t of p.tags){const b=element('button','','#'+t);b.type='button';b.setAttribute('aria-label','篩選標籤 '+t);b.onclick=()=>{state.tag=t;tags.value=t;render();tags.focus()};tagList.append(b)}
    card.append(tagList);
    const detail=element('details');const summary=element('summary','','查看完整指令');const body=element('pre','prompt-body',p.prompt);detail.append(summary,body);card.append(detail);
    detail.addEventListener('toggle',()=>summary.textContent=detail.open?'收合完整指令':'查看完整指令');
    const b=element('button','copy','▣  一鍵複製指令');b.type='button';b.addEventListener('click',()=>copy(p.prompt,b));card.append(b);cards.append(card)
  }
}
// Use the browser's own copy mechanisms; never report success without a successful copy.
function legacyCopy(value,doc=document){
  let field;const previous=doc.activeElement;
  try{
    field=doc.createElement('textarea');field.value=value;field.readOnly=true;
    Object.assign(field.style,{position:'fixed',left:'0',top:'0',width:'2px',height:'2px',opacity:'0',pointerEvents:'none',fontSize:'16px'});
    doc.body.append(field);field.focus({preventScroll:true});field.select();field.setSelectionRange(0,value.length);
    return doc.execCommand('copy')===true;
  }catch{return false}
  finally{if(field)field.remove();try{previous?.focus({preventScroll:true})}catch{}}
}
function manualCopy(value,button){
  const card=button.closest('article');card.querySelector('details').open=true;
  let backup=card.querySelector('.manual-copy');
  if(!backup){
    backup=element('div','manual-copy');
    const instruction=element('p','','瀏覽器限制自動複製。已選取完整指令，請按 ⌘C（Mac）或 Ctrl+C（Windows）；手機可長按複製。');
    const field=element('textarea','manual-copy-field');field.readOnly=true;field.rows=5;
    field.setAttribute('aria-label','完整指令（手動複製）');
    const select=element('button','reset','重新選取完整指令');select.type='button';
    select.onclick=()=>{field.focus();field.select();field.setSelectionRange(0,field.value.length)};
    backup.append(instruction,field,select);card.append(backup);
  }
  const field=backup.querySelector('textarea');field.value=value;backup.hidden=false;
  field.focus();field.select();field.setSelectionRange(0,value.length);
}
async function copy(value,button){
  let copied=false;
  // Local/embedded previews can reject the Clipboard API even with a user gesture.
  // Try synchronous selection-based copying during the original click in these contexts.
  if(window.__studioPreview || !window.isSecureContext){
    copied=legacyCopy(value);
    if(!copied && window.__studioPreview){
      try{if(window.parent!==window)copied=legacyCopy(value,window.parent.document)}catch{}
    }
  }
  if(!copied && navigator.clipboard && window.isSecureContext){
    try{await navigator.clipboard.writeText(value);copied=true}catch{}
  }
  if(!copied)copied=legacyCopy(value);
  if(copied){
    const backup=button.closest('article').querySelector('.manual-copy');if(backup)backup.hidden=true;
    button.focus({preventScroll:true});announce('✦ 已複製完整指令');button.textContent='✓ 已複製';
    setTimeout(()=>button.textContent='▣  一鍵複製指令',1500);
  }else{
    manualCopy(value,button);announce('無法自動複製，已選取完整指令。');
  }
}
query.addEventListener('input',()=>{state.query=query.value;render()});
tags.addEventListener('change',()=>{state.tag=tags.value;render()});
$('#reset').addEventListener('click',()=>{state.query='';state.category='';state.tag='';query.value='';tags.value='';render();query.focus()});
$('#file').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{load(JSON.parse(await file.text()))}catch(err){showError(err.message)}});
function showError(msg){$('#error').textContent=msg;$('#error').hidden=false;count.textContent='資料未載入';$('#empty').hidden=true}
fetch('prompts.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(load).catch(()=>{showError('無法讀取指令資料，請重新整理；若為本機檔案，請從下方選擇 JSON。');$('#local').hidden=location.protocol!=='file:'});
