'use strict';
const $=s=>document.querySelector(s);
const asset=name=>name==='session-WalkPhone'?'store/assets/session-WalkPhone.webp?v=bba2f7fe':name==='crates-WalkPhone'?'store/assets/crates-WalkPhone.webp?v=chest03':(name.startsWith('wax-Walk')||name.startsWith('crates-Walk'))?'store/assets/'+name+'.webp?v=wax01':'store/assets/'+name+'.webp'+(/^(ink-|type-|collection-02\/hip-hop|collection-02\/boom-bap|heather-|B[14]$)/.test(name)?'?v=boxorange01':'');
const email='rhythmresearch028@gmail.com';
// Keep each print and its underlying photograph in the same paint.
function revealPair(event){
 const img=event.target;
 if(!(img instanceof HTMLImageElement))return;
 const pair=img.closest('.streetpic')?img.closest('.scene'):img.closest('.shot,.garment');
 if(!pair || pair.classList.contains('loaded'))return;
 const [photo,print]=pair.querySelectorAll('img');
 if(!photo?.complete || (print && !print.complete))return;
 if(!photo.naturalWidth)return;
 if(print && !print.naturalWidth)print.hidden=true;
 pair.classList.add('loaded');
}
document.addEventListener('load',revealPair,true);
document.addEventListener('error',revealPair,true);
const originals=[
 ['dirty','Dirty drums.',10.5],['instrumentalist','Instrumentalist.',13.5],['bars','Bars.',9.5],
 ['beats','Beats.',10.5],['rhymes','Rhymes.',12.5],['samplist','Samplist.',12.5],
 ['sweet','Sweet soul. Dirty drums.',10.5],['mean','Beautiful music with a mean streak.',10.5],['samples','Samples.',12.5]
].map(([id,title,width])=>({id,title,width}));
const additions=[
 ["lyricist", "Lyricist.", 12, [33.34, 35.0]],
 ["boom-bap", "BoomBap.", 12.5, [33.85, 35.78]],
 ["hip-hop", "HipHop.", 11.5, [33.59, 35.39]],
 ["vinyl", "Vinyl.", 11.5, [32.6, 33.9]],
 ["record-collector", "Record Collector.", 13, [32.44, 33.66]],
 ["crate-digger", "Crate Digger.", 11.5, [31.49, 32.23]],
 ["loop-junkie", "Loop Junkie.", 11.5, [31.58, 32.37]],
 ["dusty-fingers", "Dusty Fingers.", 12, [31.41, 32.12]],
 ["breakbeat", "Breakbeat.", 13.5, [34.0, 35.99]],
 ["soul-brother", "Soul Brother.", 12.5, [32.0, 33.0]],
 ["soul-sister", "Soul Sister.", 9.779, [31.96, 32.93]]
].map(([id,title,width,placement])=>({id,title,width,placement,art:'collection-02/'+id}));
const items=[...originals,...additions];
const find=id=>items.find(p=>p.id===id);
const isHood=t=>t==='hoodie'||t==='heather-hoodie';
const isLong=t=>t==='long'||t==='heather-long';
const isGrey=t=>t==='heather-long'||t==='heather'||t==='heather-hoodie';
const kind=t=>isLong(t)?'Long sleeve':isHood(t)?'Hoodie':'T-shirt';
const types=['tee','heather','hoodie','heather-hoodie','long','heather-long'];
const garmentName=t=>(isGrey(t)?'Heather grey ':'Black ')+(isLong(t)?'long sleeve':isHood(t)?'hoodie':'T-shirt');
const printFile=(p,t)=>(isGrey(t)?'heather-'+p.id:p.art||p.id)+(isHood(t)&&p.id==='instrumentalist'?'-h':'');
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
 dialog.classList.remove('piece','quick','checkout','receipt');
 $('#panelTitle').textContent=title;
 panel.innerHTML=body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('#dismiss').focus({preventScroll:true});
}
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&(e.clientX<dialog.getBoundingClientRect().left||e.clientY<dialog.getBoundingClientRect().top||e.clientX>=dialog.getBoundingClientRect().right))dialog.close()};
// Top of artwork as a percentage of the square mockup, tee then hoodie.
const printTop={
 dirty:[31,33], instrumentalist:[34,37], bars:[32.5,35], beats:[33,35.5],
 rhymes:[33,36], samplist:[33,36], samples:[33,36], sweet:[29.43,29.2], mean:[29.43,29.2]
};
function printMarkup(p,t,cls){
 const src=asset(printFile(p,t)),alt=cls==='detail'?'Print artwork':'';
 if(p.id!=='sweet'&&p.id!=='mean')return '<img class="'+cls+'" src="'+src+'" alt="'+alt+'">';
 // Right-align both signature lines with the last word, preserving the original letterforms.
 const [h,edge,base,rhythm,split,research]=p.id==='sweet'?[745,620,645,694,718,720]:[728,482,632,679,703,705];
 const gap=12, target=base+gap;
 const part=(top,end,dx,dy)=>'<img src="'+src+'" alt="" style="clip-path:inset('+100*top/h+'% 0 '+100*(h-end)/h+'% 0);transform:translate('+100*dx/620+'%,'+100*dy/h+'%)">';
 return '<span class="'+cls+' aligned-mark" style="--ratio:620/'+h+'" '+(alt?'role="img" aria-label="'+alt+'"':'aria-hidden="true"')+'>'+
  part(0,base+6,0,0)+part(rhythm-5,split,edge-126,target-rhythm)+part(split,h,edge-160,target+25-research)+'</span>';
}
function sleeve(p,t,detail=false){
 const file='long-sleeves/'+(detail?'print-':'')+p.id+(isGrey(t)?'-heather':'-black');
 return '<span class="shot sleeve"><img loading="lazy" alt="'+escapeText(p.title+' '+garmentName(t)+(detail?' print':''))+'" src="'+asset(file)+'"></span>';
}
function photo(p,t){
 if(isLong(t))return sleeve(p,t);
 const hood=isHood(t),wide=hood&&p.id==='instrumentalist';
 const width=(wide?14:p.width)*(hood?525:610)/24/887*100;
 return '<span class="photo '+t+(t==='heather-hoodie'?' hoodie':'')+'" style="--width:'+width+'%;--print-top:'+(p.placement||printTop[p.id])[hood?1:0]+'%"><span class="garment"><img class="blank" src="'+asset(t)+'" alt="">'+printMarkup(p,t,'print')+'</span></span>';
}
let newFlat=false;
$('#newView').onclick=()=>{
 newFlat=!newFlat;
 $('#newView span').textContent=newFlat?'Show campaign':'Show garments';
 collection(active);
};
let flat=false,active='all';
$('#switchView').onclick=()=>{
 flat=!flat;
 $('#switchView span').textContent=flat?'Show campaign':'Show garments';
 collection(active);
};
function collection(filter){
 active=filter;
 for(const [group,grid] of [[additions,'#new-grid'],[originals,'#grid']]){
 const list=group.flatMap((p,i)=>(filter==='long'?['long','heather-long']:filter==='all'?[...(i%2?['hoodie','tee']:['tee','hoodie']),i%2?'heather-long':'long']:[filter]).map((t,j)=>({p,t,j}))).sort((a,b)=>a.j-b.j);
 $(grid).innerHTML=list.map(({p,t})=>'<article class="product"><button class="openPiece" aria-label="View '+p.title+' '+garmentName(t)+'" data-id="'+p.id+'" data-type="'+t+'">'+((p.art?newFlat:flat)?(isLong(t)?sleeve(p,t,true):photo(p,t)):portrait(p,t))+'</button><div class="row"><button class="name" data-open>'+p.title+'</button><button class="quickPlus" aria-label="Quick add '+p.title+' '+garmentName(t)+'" aria-haspopup="dialog">'+icon('plus')+'</button></div><span class="meta">'+(isLong(t)?garmentName(t):kind(t))+'</span></article>').join('');
 }
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 $('#announce').textContent=document.querySelectorAll('.product').length+' garments';
}
// Approved portraits include the print and its fabric shading in a single frame.
const placementPhotos=new Set([
 'campaign-80/boom-bap-black-hoodie',
 'campaign-80/loop-junkie-black-tee',
 'campaign-80/lyricist-black-hoodie',
 'campaign-80/lyricist-black-tee',
 'campaign-80/mean-black-hoodie',
 'campaign-80/mean-black-tee',
 'campaign-80/mean-heather-hoodie',
 'campaign-80/mean-heather-tee',
 'campaign-80/record-collector-heather-hoodie',
 'campaign-80/soul-brother-black-hoodie',
 'campaign-80/soul-sister-black-hoodie',
 'campaign-80/sweet-black-hoodie',
 'campaign-80/sweet-black-tee',
 'campaign-80/sweet-heather-hoodie',
 'campaign-80/sweet-heather-tee',
]);
const scalePhotos=new Set([
 'campaign-80/beats-black-hoodie',
 'campaign-80/boom-bap-black-tee',
 'campaign-80/dusty-fingers-heather-tee',
 'campaign-80/instrumentalist-heather-tee',
 'campaign-80/rhymes-black-tee'
]);
function portrait(p,t){
 if(isLong(t))return sleeve(p,t);
 const file='campaign-80/'+p.id+(isGrey(t)?'-heather':'-black')+(isHood(t)?'-hoodie':'-tee');
 const version=scalePhotos.has(file)?'scale01':file==='campaign-80/record-collector-black-tee'?'sleeves01':placementPhotos.has(file)?'placement01':file==='campaign-80/soul-brother-black-tee'?'soul01':'rrtight04';
 return '<span class="shot"><img loading="lazy" alt="'+escapeText(p.title+' '+garmentName(t))+'" src="'+asset(file)+'?v='+version+'"></span>';
}

document.addEventListener('click',e=>{
 const action=e.target.closest('.quickPlus,[data-open]');
 if(action){
  const card=action.closest('.product').querySelector('.openPiece');
  if(action.hasAttribute('data-open'))card.click();
  else product(find(card.dataset.id),card.dataset.type,'', '',1,true);
  return;
 }
 const target=e.target.closest('[data-filter],[data-id],[data-info]');
 if(!target)return;
 if(target.dataset.filter){if(dialog.open)dialog.close();collection(target.dataset.filter)}
 else if(target.dataset.id){product(find(target.dataset.id),target.dataset.type,target.dataset.frame||(target.querySelector('.sleeve img[src*="/print-"]')?'Print':target.querySelector('.shot')?'Campaign':''))}
 else info();
});
const studio=[
 {p:items[0],t:'hoodie',src:'fit',alt:'Dirty drums. hoodie with army green cargos, grey beanie and black skate shoes'},
 {p:items[1],t:'hoodie',src:'second',alt:'Instrumentalist. hoodie with olive fatigue pants'}
];
function streetPhoto(name){
 return '<picture class="streetpic"><source media="(max-width:800px)" srcset="'+asset(name+'-WalkPhone')+'"><img alt="" fetchpriority="high" src="'+asset((name==='crates'?'wax':name)+'-WalkWide')+'"></picture>';
}
function shopTees(){
 collection('tee');
 $('#collection').scrollIntoView();
 $('#collection [data-filter=tee]').focus({preventScroll:true});
}
const looks=[
 ['street','tee'],
 ['boom-bap','heather-hoodie'],['dirty','hoodie'],['instrumentalist','hoodie'],
 ['dusty-fingers','heather'],['beats','tee'],
 ['samplist','tee'],['bars','hoodie'],['sweet','hoodie'],
 ['soul-sister','heather-hoodie'],['rhymes','tee'],['mean','hoodie'],
 ['breakbeat','heather'],['samples','hoodie']
];
const scene=$('.scene');
let current=0;
function display(i){
 scene.classList.remove("loaded");
 current=(i+looks.length)%looks.length;
 const [id,t]=looks[current];
 $('.hero').dataset.look=id;
 $('#index').textContent=String(current+1).padStart(2,'0')+'  /  '+String(looks.length).padStart(2,'0');
 if(id==='street'){
  scene.innerHTML=streetPhoto(document.body.dataset.hero || document.body.dataset.shoot);
  scene.setAttribute('aria-label','Shop T-shirts from Find your people.');
  scene.onclick=shopTees;
  return;
 }
 const p=find(id),frame='Campaign';
 scene.innerHTML=portrait(p,t);
 if(matchMedia('(min-width:801px)').matches){
  const detail=scene.firstElementChild.cloneNode(true);
  detail.setAttribute('aria-hidden','true');
  detail.querySelector('img').alt='';
  scene.append(detail);
 }
 scene.setAttribute('aria-label','View '+p.title+' '+garmentName(t));
 $('#featured').innerHTML='<span class="row">'+p.title+icon('arrow')+'</span><span>'+(isGrey(t)?garmentName(t):kind(t))+'</span>';
 scene.onclick=$('#featured').onclick=()=>product(p,t,frame);
}
display(0);
collection('all');
matchMedia('(max-width:800px)').addEventListener('change',()=>{display(current)});
$('#prev').onclick=()=>display(current-1);
$('#next').onclick=()=>display(current+1);
let start;
const hero=$('.hero');
hero.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
hero.addEventListener('touchcancel',()=>{start=null});
hero.addEventListener('touchend',e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 start=null;
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){
  if(e.cancelable)e.preventDefault();
  display(current+(dx<0?1:-1));
 }
},{passive:false});
hero.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault(); display(current+(e.key==='ArrowLeft'?-1:1));
 }
});
// Each spread pairs a lead portrait with two companion photographs.
const firstBook=[
 [['instrumentalist','hoodie'],['samplist','tee'],['samples','hoodie']],
 [['dirty','hoodie'],['beats','tee'],['bars','hoodie']],
 [['sweet','tee'],['rhymes','tee'],['mean','hoodie']]
];
const secondBook=[
 [['record-collector','tee'],['vinyl','hoodie'],['crate-digger','tee']],
 [['lyricist','tee'],['hip-hop','tee'],['boom-bap','hoodie']],
 [['dusty-fingers','tee'],['loop-junkie','hoodie'],['breakbeat','tee']],
 [['soul-brother','tee'],['soul-sister','hoodie']]
];
function showBook(edition){
 const spreads=edition==='02'?secondBook:firstBook;
 document.querySelectorAll('[data-edition]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.edition===edition));
 $('#lookbook .toolbar a').href=edition==='02'?'#collection':'#collection-01';
 $('#looks').innerHTML=spreads.map((spread,i)=>'<div class="spread'+(spread.length===2?' pair':'')+'">'+spread.map(([id,t,frame='Campaign'],j)=>{
 const p=find(id);
 const image=frame==='B4'?'<span class="shot"><img loading="lazy" alt="" src="'+asset(frame)+'"></span>':portrait(p,t);
 return '<button data-id="'+id+'" data-type="'+t+'" data-frame="'+frame+'">'+image+
 '<span class="credit"><span class="number">'+String(3*i+j+1).padStart(2,'0')+'</span><span class="lookname">'+p.title+'</span><span class="style">'+kind(t)+'</span>'+icon('arrow')+'</span></button>';
}).join('')+'</div>').join('');
}
document.querySelectorAll('[data-edition]').forEach(b=>b.onclick=()=>showBook(b.dataset.edition));
showBook('02');
const menuButton=$('#menu'), menuIcon=menuButton.innerHTML;
const links=$('header nav').cloneNode(true);
links.id='mobileLinks';
links.className='menu';
links.hidden=true;
menuButton.after(links);
function setMenu(open){
 links.hidden=!open;
 menuButton.setAttribute('aria-expanded',String(open));
 menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');
 menuButton.innerHTML=open?icon('close'):menuIcon;
}
menuButton.onclick=()=>setMenu(links.hidden);
document.addEventListener('click',e=>{
 if(!links.hidden&&!menuButton.contains(e.target))setMenu(false);
},true);
document.addEventListener('keydown',e=>{
 if(!links.hidden&&e.key==='Escape'){
  setMenu(false);
  menuButton.focus({preventScroll:true});
 }
});
document.addEventListener('focusin',e=>{
 if(!links.hidden&&!links.contains(e.target)&&!menuButton.contains(e.target))setMenu(false);
});
matchMedia('(max-width:740px)').addEventListener('change',()=>setMenu(false));
function info(){
 show('How to order','<h3>Choose your piece.</h3><p>Choose a design, garment, colour and preferred size. You can request a different size using Other.</p><h3>Send your request.</h3><p>Review your bag, then open the email draft and press Send in your email app. You can also copy the request into a new email.</p><h3>Confirm before paying.</h3><p>Rhythm Research will reply with availability, pricing and delivery options. Sending a request doesn’t place a paid order.</p><a class="address" href="mailto:'+email+'">'+email+'</a><a class="cta" href="#collection" data-filter="all">Shop the collection '+icon('arrow')+'</a>');
}
const step=n=>'<div class="step"><button type="button" aria-label="Decrease quantity" data-delta="-1">−</button><output>'+n+'</output><button type="button" aria-label="Increase quantity" data-delta="1">+</button></div>';
function product(p,type,frame='',chosen='',qty=1,quick=false){
 const other=chosen&&!sizes.includes(chosen);
 show(p.title,'<div class="gallery"><div id="image"></div><div id="views"></div></div><div class="details"><p>We’ll email pricing and delivery options before payment.</p><form><strong>Garment</strong><div class="sizes" role="group" aria-label="Garment"><button type="button" data-style="tee">T-shirt</button><button type="button" data-style="long">Long sleeve</button><button type="button" data-style="hoodie">Hoodie</button></div><div id="colours"><strong>Colour</strong><div class="sizes" role="group" aria-label="Garment colour"><button type="button" data-colour="tee">Black</button><button type="button" data-colour="heather">Heather grey</button></div></div><strong>Preferred size</strong><div class="sizes">'+[...sizes,'Other'].map(s=>'<button type="button" data-size="'+s+'" aria-pressed="'+(chosen===s||Boolean(other&&s==='Other'))+'">'+s+'</button>').join('')+'</div><input id="custom" placeholder="Enter preferred size" aria-label="Other preferred size" maxlength="24" '+(other?'':'hidden')+'><div class="row" style="margin-top:18px"><strong>Quantity</strong>'+step(qty)+'</div><div class="notice" role="alert"></div><button class="cta">Add to bag '+icon('plus')+'</button></form></div>');
 if(quick){
  dialog.classList.add('quick');
  $('#panelTitle').textContent='Quick add';
  $('.gallery').remove();
  $('.details p').remove();
  const group=$('[data-style]').parentNode;
  group.previousElementSibling.remove();group.remove();
  $('#custom').nextElementSibling.remove();
  panel.insertAdjacentHTML('afterbegin','<div class="summary"><div id="mini"></div><div><h3>'+p.title+'</h3><span id="variant"></span></div></div>');
  $('#colours').nextElementSibling.textContent='Size';
 }else dialog.classList.add('piece');
 const input=$('#custom');
 input.value=other?chosen:'';
 const size=()=>input.hidden?chosen:input.value.trim();
 function gallery(){
  if(quick){$('#mini').innerHTML=thumbnail(p,type);$('#variant').textContent=garmentName(type);return}
  $('#image').classList.toggle('heather-view',isGrey(type));
  const look=studio.find(l=>l.p===p&&l.t===type);
  const views=isLong(type)?{Campaign:sleeve(p,type),Print:sleeve(p,type,true)}:{'Front':photo(p,type),'Print':printMarkup(p,type,'detail')};
  if(!isLong(type))views.Campaign=portrait(p,type);
  if(!Object.hasOwn(views,frame))frame=isLong(type)?'Campaign':'Front';
  if(look)views['On model']='<img class="model" alt="'+look.alt+'" src="'+asset(look.src)+'">';
  if(p===items[0]&&type==='hoodie'){
   views.B4='<span class="shot"><img loading="lazy" alt="Dirty drums. Black hoodie" src="'+asset('B4')+'"></span>';
  }
  if(frame==='B1'||(frame==='B4'&&!views.B4))frame='Campaign';
  $('#views').innerHTML='';
  for(const label in views){
   const btn=document.createElement('button');
   btn.textContent=label==='B4'?'02':label;
   btn.onclick=()=>{
    frame=label;
    $('#image').innerHTML=views[label];
    for(const el of $('#views').children)el.setAttribute('aria-pressed',el===btn);
   };
   $('#views').append(btn);
   if(label===(views[frame]?frame:'Front'))btn.click();
  }
 }
 let style=isLong(type)?"long":isHood(type)?"hoodie":"tee",grey=isGrey(type);
 function updateVariant(){
  type=style==='long'?(grey?'heather-long':'long'):style==='hoodie'?(grey?'heather-hoodie':'hoodie'):(grey?'heather':'tee');
  panel.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.style===style));
  panel.querySelectorAll('[data-colour]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.colour===(grey?'heather':'tee')));
  gallery();
 }
 updateVariant();
 panel.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{
  style=b.dataset.style;
  updateVariant();
 });
 panel.querySelectorAll('[data-colour]').forEach(b=>b.onclick=()=>{
  grey=b.dataset.colour==='heather';
  updateVariant();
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
function thumbnail(p,t){
 return portrait(p,t).replace('loading="lazy"','loading="eager" fetchpriority="high"')
}
function viewBag(){
 if(!bag.length){note='';show('Your bag','<p>Your bag is empty.</p><a class="cta" href="#collection" data-filter="all">Shop the collection '+icon('arrow')+'</a>');return}
 show('Your bag',bag.map((x,i)=>'<div class="line" data-line="'+i+'">'+photo(find(x.id),x.type)+'<div><h3>'+find(x.id).title+'</h3><small>'+garmentName(x.type)+' · '+escapeText(x.size)+'</small><div class="row">'+step(x.qty)+'<button class="under" data-remove>Remove</button></div></div></div>').join('')+'<p>Send a request for pricing, availability and delivery. No payment is taken here.</p><button class="cta" id="review">Review request '+icon('arrow')+'</button><button class="under" id="continue">Continue shopping</button>');
 $('#continue').onclick=()=>{dialog.close();$('#collection').scrollIntoView()};
 $('#review').onclick=review;
 panel.querySelectorAll('.line').forEach((el,i)=>{
  el.querySelector('[data-remove]').onclick=()=>{bag.splice(i,1);save();viewBag()};
  el.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>{bag[i].qty=Math.max(1,Math.min(99,bag[i].qty+Number(b.dataset.delta)));el.querySelector('output').value=bag[i].qty;save()})
 });
}
let note='';
function review(){
 const request=['Hi Rhythm Research,','','Please confirm price, availability and delivery for:',...bag.map(x=>x.qty+' × '+find(x.id).title+' / '+garmentName(x.type)+' / '+x.size)].join('\n');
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

function heatherFabric(){
 const layer=(view,paths)=>'<svg aria-hidden="true" class="fabric" viewBox="0 0 '+view+'" preserveAspectRatio="xMidYMid slice"><path fill="#b1b1b1" d="'+paths+'"/></svg>';
 return layer('1024 1536','M261 490L258 489 265 464 282 453Q293 466 303 451L318 458 327 485 317 489 318 529Q298 535 273 528L274 492Z M446 349L452 331 462 324 469 332 477 331 483 324 491 329 497 350 490 353 490 383 452 381 454 353Z')+
 layer('1675 939','M510 439L517 419 528 414Q538 425 542 414L552 418 560 440 552 442 549 471 518 471 518 442Z M784 454L794 413 812 399 818 396 843 404 859 416 869 458 856 461 855 516 795 511 798 459Z M904 500L927 443 939 436 974 431 1005 446 1018 460 1010 490 985 499 965 523 952 531 949 487 922 506Z M409 449L417 427 428 420 445 425 450 432 432 442 421 455Z');
}

if(location.hash==='#grey-hoodie'||location.hash==='#grey-tee'){
 product(find('hip-hop'),location.hash==='#grey-hoodie'?'heather-hoodie':'heather','Front');
}
