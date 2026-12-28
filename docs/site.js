"use strict";
const byId=id=>document.getElementById(id);
function make(parent,tag,text){
 const node=document.createElement(tag);
 if(text) node.textContent=text;
 parent.append(node);
 return node;
}
for(const button of document.querySelectorAll("[data-photo]")){
 button.onclick=()=>{
  for(const other of document.querySelectorAll("[data-photo]")) other.setAttribute("aria-pressed",String(other===button));
  byId("photo").src=byId("zoom").href=photoPath(button);
  byId("photo").alt=button.querySelector("b").textContent;
 };
}
for(let n=0;n<16;n++){
 const pin=Math.floor(n/2)+(n%2)*8;
 make(byId("pins"),"code",String(pin+1).padStart(2,"0")+" → GP"+pin);
}
function guide(){
 const i=Number(byId("lang").value);
 const book=byId("book");
 const previous=Array.from(book.children,d=>d.open);
 book.replaceChildren();
 book.lang=["en","de","fr","da","sv","nl","nl-BE"][i];
 const t=k=>help.words[k][i]||help.words[k][5];
 help.topics.forEach(([title,...steps],j)=>{
  const panel=make(book,"details");
  make(panel,"summary",t(title));
  const order=make(panel,"ol");
  steps.forEach(k=>make(order,"li",t(k)));
  panel.open=previous[j]??false;
  if(title==="planningTitle"){
   panel.id="planningGuide";
   if(location.hash==="#planningGuide")panel.open=true;
   byId("planningLink").onclick=()=>{panel.open=true;};
  }
  if(title==="monitorTitle"){
   panel.id="monitorGuide";
   if(location.hash==="#monitorGuide")panel.open=true;
   byId("monitorLink").onclick=()=>{panel.open=true;};
  }
 });
}
const codes=["en","de","fr","da","sv","nl","nl-BE"];
const picker=byId("lang");
let language=0;
let releases=Object.keys(words).filter(k=>/^v\d+\.\d+\.\d+$/.test(k)).sort((a,b)=>b.localeCompare(a,"en",{numeric:true}));
function tr(key){return words[key][language]||words[key][5];}
function photoPath(btn){
 return (language===3?"":codes[language]+"/")+btn.dataset.photo+".png";
}
function translate(){
 language=Number(picker.value);
 const locale=[["en-US","Privacy","Support & guide"],["de-DE","Datenschutz","Hilfe und Anleitung"],["fr-FR","Confidentialité","Assistance et guide"],["da-DK","Privatlivspolitik","Support og vejledning"],["sv-SE","Integritetspolicy","Support och guide"],["nl-NL","Privacybeleid","Ondersteuning en handleiding"],["nl-BE","Privacybeleid","Hulp en handleiding"]][language];
 for(const [key,n] of [["privacy",1],["support",2]]){
  const el=byId(key);if(!el)continue;
  el.textContent=locale[n];el.href=key+(language?"-"+locale[0]:"")+".html";
 }
 document.documentElement.lang=codes[language];
 document.title="RocLight · "+tr("title");
 document.querySelector('meta[name=description]').content=tr("intro");
 for(const node of document.querySelectorAll("[data-word]")) node.textContent=tr(node.dataset.word);
 document.querySelector('[data-photo][aria-pressed=true]').click();
 const store=document.querySelector('.downloads[data-store-live="true"] .store-link');
 if(store){
  const msi=byId('top').querySelector('.downloads a:first-child');
  msi.querySelector('span').textContent='GitHub · MSI';
  msi.setAttribute('aria-label',tr('download')+' (GitHub MSI)');
  store.setAttribute('aria-label',tr('download')+' (Microsoft Store)');
  store.href=store.dataset.href;
  store.hidden=false;
 }
 guide();
 historyList(releases);
}
const key="roclight-language";
try{
 const index=codes.indexOf(localStorage.getItem(key));
 picker.value=String(Math.max(0,index));
}catch{picker.value="0";}
picker.onchange=()=>{
 translate();
 try{localStorage.setItem(key,codes[language]);}catch{}
};
translate();
function historyList(tags){
 releases=tags;
 const list=byId("history");
 list.replaceChildren();
 for(const tag of tags){
  const row=make(list,"div");
  make(row,"a",tag).href="https://github.com/Mugge66/RocLight/releases/tag/"+tag;
  row.append(words[tag]?tr(tag):tr("more")+" ↗");
 }
}

fetch("https://api.github.com/repos/Mugge66/RocLight/releases?per_page=10")
 .then(r=>r.ok?r.json():[])
 .then(rows=>{
  const tags=rows.filter(r=>!r.draft&&!r.prerelease&&/^v\d+\.\d+\.\d+$/.test(r.tag_name)).map(r=>r.tag_name);
  if(tags.length)historyList(tags);
 }).catch(()=>{});
