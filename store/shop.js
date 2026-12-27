'use strict';
const $=s=>document.querySelector(s);
const asset=name=>'store/assets/'+name+'.webp';
const email='rhythmresearch028@gmail.com';
const items=[
 ['dirty','Dirty drums.',10.5],['instrumentalist','Instrumentalist.',13.5],['bars','Bars.',9.5],
 ['beats','Beats.',10.5],['rhymes','Rhymes.',12.5],['samplist','Samplist.',12.5],
 ['sweet','Sweet soul. Dirty drums.',10.5],['mean','Beautiful music with a mean streak.',10.5],['samples','Samples.',12.5]
].map(([id,title,width])=>({id,title,width}));
const find=id=>items.find(p=>p.id===id);
const kind=t=>t==='tee'?'T-shirt':'Hoodie';
const types=['tee','hoodie'];
const sizes=['XS','S','M','L','XL','2XL','3XL'];
const key='thecrate.shop.v1';
let bag=[];
try{bag=JSON.parse(localStorage.getItem(key)||'[]').filter(x=>x&&find(x.id)&&types.includes(x.type)&&typeof x.size==='string'&&x.size.length<=24&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99)}catch{bag=[]}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(bag))}catch{}$('#count').textContent='('+bag.reduce((a,b)=>a+b.qty,0)+')'};
save();
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dialog=$('dialog'),panel=$('#panel');
function show(title,body){
 $('#panelTitle').textContent=title;
 panel.innerHTML=body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('#dismiss').focus({preventScroll:true});
}
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
function photo(p,t){
 const hood=t==='hoodie',wide=hood&&p.id==='instrumentalist';
 const width=(wide?14:p.width)*(hood?525:610)/24/887*100;
 return '<span class="photo '+t+'" style="--width:'+width+'%"><span class="garment"><img class="blank" src="'+asset(t)+'" alt=""><img class="print" src="'+asset(p.id+(wide?'-h':''))+'" alt=""></span></span>';
}
function collection(filter){
 const list=items.flatMap((p,i)=>(filter==='all'?(i%2?[...types].reverse():types):[filter]).map((t,j)=>({p,t,j}))).sort((a,b)=>a.j-b.j);
 $('#grid').innerHTML=list.map(({p,t})=>'<button class="product" data-id="'+p.id+'" data-type="'+t+'">'+photo(p,t)+'<span class="row"><strong class="name">'+p.title+'</strong>'+icon('plus')+'</span><span class="meta">'+kind(t)+'</span></button>').join('');
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 $('#announce').textContent=list.length+' garments';
}
collection('all');
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-filter],[data-id],[data-info]');
 if(!target)return;
 if(target.dataset.filter){if(dialog.open)dialog.close();collection(target.dataset.filter)}
 else if(target.dataset.id)product(find(target.dataset.id),target.dataset.type);
 else info();
});
$('#featured').onclick=()=>product(items[0],'tee');
$('#menu').onclick=()=>show('The Crate.', '<div class="menu">'+$('nav').innerHTML+'</div>');
function info(){
 show('How to order','<h3>Choose your piece.</h3><p>Choose a design, garment and preferred size. You can request a different size using Other.</p><h3>Send your request.</h3><p>Review your bag, then open the email draft and press Send in your email app. You can also copy the request into a new email.</p><h3>Confirm before paying.</h3><p>Rhythm Research will reply with availability, pricing and delivery options. Sending a request doesn’t place a paid order.</p><a class="address" href="mailto:'+email+'">'+email+'</a><a class="cta" href="#collection" data-filter="all">Shop the collection '+icon('arrow')+'</a>');
}
const step=n=>'<div class="step"><button type="button" aria-label="Decrease quantity" data-delta="-1">−</button><output>'+n+'</output><button type="button" aria-label="Increase quantity" data-delta="1">+</button></div>';
function product(p,type,chosen='',qty=1){
 const other=chosen&&!sizes.includes(chosen);
 show(p.title,'<button type="button" id="zoom" aria-label="View print detail" aria-pressed="false">'+photo(p,type)+'<span>View print</span></button><p>We’ll confirm price, availability and delivery by email before payment.</p><form><strong>Garment</strong><div class="sizes">'+types.map(t=>'<button type="button" aria-pressed="'+(t===type)+'" data-style="'+t+'">'+kind(t)+'</button>').join('')+'</div><strong>Preferred size</strong><div class="sizes">'+[...sizes,'Other'].map(s=>'<button type="button" data-size="'+s+'" aria-pressed="'+(chosen===s||Boolean(other&&s==='Other'))+'">'+s+'</button>').join('')+'</div><input id="custom" placeholder="Enter preferred size" aria-label="Other preferred size" maxlength="24" '+(other?'':'hidden')+'><div class="row" style="margin-top:18px"><strong>Quantity</strong>'+step(qty)+'</div><div class="notice" role="alert"></div><button class="cta">Add to bag '+icon('plus')+'</button></form>');
 const input=$('#custom');
 input.value=other?chosen:'';
 const size=()=>input.hidden?chosen:input.value.trim();
 const zoom=$('#zoom');
 function renderZoom(detail){
  zoom.setAttribute('aria-pressed',detail);
  zoom.setAttribute('aria-label',detail?'View garment':'View print detail');
  zoom.innerHTML=(detail?'<img class="detail" src="'+asset(p.id+(type==='hoodie'&&p.id==='instrumentalist'?'-h':''))+'" alt="">':photo(p,type))+'<span>'+(detail?'View garment':'View print')+'</span>';
 }
 zoom.onclick=()=>renderZoom(zoom.getAttribute('aria-pressed')!=='true');
 panel.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{
  type=b.dataset.style;
  panel.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',el===b));
  renderZoom(false);
 });
 panel.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{
  chosen=b.dataset.size;input.hidden=chosen!=='Other';
  if(!input.hidden)input.focus();
  panel.querySelectorAll('[data-size]').forEach(el=>el.setAttribute('aria-pressed',el===b));
  $('.notice').textContent='';
 });
 panel.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>{$('output').value=qty=Math.max(1,Math.min(99,qty+Number(b.dataset.delta)))});
 $('form').onsubmit=e=>{
  e.preventDefault();
  if(!size()){$('.notice').textContent='Choose a preferred size.';return}
  const line=bag.find(x=>x.id===p.id&&x.type===type&&x.size===size());
  if(line&&line.qty+qty>99){$('.notice').textContent='Maximum 99 per size. Adjust the quantity in your bag.';return}
  if(line)line.qty+=qty;else bag.push({id:p.id,type,size:size(),qty});
  save();viewBag()
 };
}
$('#bag').onclick=viewBag;
function viewBag(){
 if(!bag.length){note='';show('Your bag','<p>Your bag is empty.</p><a class="cta" href="#collection" data-filter="all">Shop the collection '+icon('arrow')+'</a>');return}
 show('Your bag',bag.map((x,i)=>'<div class="line" data-line="'+i+'">'+photo(find(x.id),x.type)+'<div><h3>'+find(x.id).title+'</h3><small>'+kind(x.type)+' · '+escapeText(x.size)+'</small><div class="row">'+step(x.qty)+'<button class="under" data-remove>Remove</button></div></div></div>').join('')+'<p>Send a request for pricing, availability and delivery. No payment is taken here.</p><button class="cta" id="review">Review request '+icon('arrow')+'</button><button class="under" id="continue">Continue shopping</button>');
 $('#continue').onclick=()=>{dialog.close();$('#collection').scrollIntoView()};
 $('#review').onclick=review;
 panel.querySelectorAll('.line').forEach((el,i)=>{
  el.querySelector('[data-remove]').onclick=()=>{bag.splice(i,1);save();viewBag()};
  el.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>{bag[i].qty=Math.max(1,Math.min(99,bag[i].qty+Number(b.dataset.delta)));el.querySelector('output').value=bag[i].qty;save()})
 });
}
let note='';
function review(){
 const request=['Hi Rhythm Research,','','Please confirm price, availability and delivery for:',...bag.map(x=>x.qty+' × '+find(x.id).title+' / Black '+kind(x.type)+' / '+x.size)].join('\n');
 show('Order request','<p>Send this request to <a class="address" href="mailto:'+email+'">'+email+'</a>. You can include your city for delivery options.</p><label for="note">City or notes (optional)</label><input id="note" maxlength="240"><label for="draft">Your message</label><textarea readonly rows="9" id="draft"></textarea><a class="cta" id="draftlink">Open email draft '+icon('arrow')+'</a><p id="hint">Press Send in your email app to finish. Your bag stays here until you remove items.</p><div class="row"><button class="under" id="copy">Copy message</button><button class="under" id="edit">Edit bag</button></div><div role="status" class="notice"></div>');
 const draft=$('#draft'),link=$('#draftlink');
 const field=$('#note');
 field.value=note;
 field.oninput=()=>{note=field.value;update()};
 function update(){
  draft.value=[request,note.trim(),'Thanks!'].filter(Boolean).join('\n\n');
  link.href='mailto:'+email+'?subject=The%20Crate%20order%20request&body='+encodeURIComponent(draft.value);
  link.hidden=link.href.length>1900||!draft.value.trim();
  $('#hint').textContent=link.hidden?'Copy your message into an email to send it.':'Press Send in your email app to finish. Your bag stays here until you remove items.';
 }
 draft.oninput=update;update();
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(draft.value);$('.notice').textContent='Copied. Paste into your email app.'}catch{draft.select();$('.notice').textContent='Message selected. Use Copy on your device.'}};
 $('#edit').onclick=viewBag;
}
