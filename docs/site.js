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
  byId("photo").src=byId("zoom").href=button.dataset.photo+".png";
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
 });
}
byId("lang").onchange=guide;
guide();
const notes={"v2.31.0":"Søgbar F1-hjælp, oversatte tips og enklere menuer.","v2.30.0":"Døgnplan, myldretid, forsinkelser og trafikcentral.","v2.26.0":"Ruteguide og køreplaner i Rocrail.","v2.20.0":"Virtuel by med 16 udgange pr. modul.","v2.19.0":"Vælg mellem Rocrail, Windows og et selvstændigt modelur."};
function historyList(tags){
 const list=byId("history");
 list.replaceChildren();
 for(const tag of tags){
  const row=make(list,"div");
  make(row,"a",tag).href="https://github.com/Mugge66/RocLight/releases/tag/"+tag;
  row.append(notes[tag]||"Åbn udgivelsen på GitHub ↗");
 }
}
historyList(Object.keys(notes));
fetch("https://api.github.com/repos/Mugge66/RocLight/releases?per_page=10")
 .then(r=>r.ok?r.json():[])
 .then(rows=>{
  const tags=rows.filter(r=>!r.draft&&!r.prerelease&&/^v\d+\.\d+\.\d+$/.test(r.tag_name)).map(r=>r.tag_name);
  if(tags.length)historyList(tags);
 }).catch(()=>{});
