const q=document.querySelector('#search'), results=document.querySelector('#results'), area=document.querySelector('#search-section'), explore=document.querySelector('#explore'), status=document.querySelector('#search-status');
let promptData=[],promptLoad='loading';
function search(){
  const term=q.value.trim().toLowerCase(); area.hidden=!term; explore.hidden=!!term; results.replaceChildren();
  if(!term)return;
  const found=tools.filter(p=>[p.title,p.category,p.subcategory,p.description].join(' ').toLowerCase().includes(term)).map(p=>({title:p.title,detail:'英文百寶袋 · '+p.category,url:p.url||'teaching.html'}));
  for(const p of promptData.filter(p=>[p.title,p.category,p.description,p.prompt,...p.tags].join(' ').toLowerCase().includes(term)))found.push({title:p.title,detail:'指令魔法書 · '+p.category,url:'prompts/index.html?q='+encodeURIComponent(p.title)});
  for(const p of found){const a=document.createElement('a');a.className='result';a.href=p.url;if(/^https?:\/\//i.test(p.url)){a.target='_blank';a.rel='noopener noreferrer'}const t=document.createElement('strong');t.textContent=p.title;const d=document.createElement('small');d.textContent=p.detail;a.append(t,d);results.append(a)}
  status.textContent=(found.length?'共 '+found.length+' 筆結果':'找不到符合的項目')+(promptLoad==='loading'?' · 正在讀取指令…':promptLoad==='failed'?' · 指令資料暫未載入，請直接進入指令庫。':'');
}
q.addEventListener('input',search);
fetch('prompts/prompts.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{if(!Array.isArray(data))throw Error();promptData=data;promptLoad='ready';search()}).catch(()=>{promptLoad='failed';search()});
