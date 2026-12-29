'use strict';
const $=s=>document.querySelector(s);
const asset=name=>'store/assets/'+name+'.webp'+(/^(ink-|type-|collection-02\/hip-hop|collection-02\/boom-bap|heather-|B[14]$)/.test(name)?'?v=boxorange01':'');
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
const isGrey=t=>t==='heather'||t==='heather-hoodie';
const kind=t=>isHood(t)?'Hoodie':'T-shirt';
const types=['tee','heather','hoodie','heather-hoodie'];
const garmentName=t=>(isGrey(t)?'Heather grey ':'Black ')+(isHood(t)?'hoodie':'T-shirt');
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
 dialog.classList.remove('piece');
 $('#panelTitle').textContent=title;
 panel.innerHTML=body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('#dismiss').focus({preventScroll:true});
}
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
// Top of artwork as a percentage of the square mockup, tee then hoodie.
const printTop={
 dirty:[31,33], instrumentalist:[34,37], bars:[32.5,35], beats:[33,35.5],
 rhymes:[33,36], samplist:[33,36], samples:[33,36], sweet:[29.43,29.2], mean:[29.43,29.2]
};
function photo(p,t){
 const hood=isHood(t),wide=hood&&p.id==='instrumentalist';
 const width=(wide?14:p.width)*(hood?525:610)/24/887*100;
 return '<span class="photo '+t+(t==='heather-hoodie'?' hoodie':'')+'" style="--width:'+width+'%;--print-top:'+(p.placement||printTop[p.id])[hood?1:0]+'%"><span class="garment"><img class="blank" src="'+asset(t)+'" alt=""><img class="print" src="'+asset(printFile(p,t))+'" alt=""></span></span>';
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
 const list=group.flatMap((p,i)=>(filter==='all'?(i%2?['hoodie','tee']:['tee','hoodie']):[filter]).map((t,j)=>({p,t,j}))).sort((a,b)=>a.j-b.j);
 $(grid).innerHTML=list.map(({p,t})=>'<button class="product" data-id="'+p.id+'" data-type="'+t+'">'+((p.art?newFlat:flat)?photo(p,t):portrait(p,t))+'<span class="row"><strong class="name">'+p.title+'</strong>'+icon('plus')+'</span><span class="meta">'+kind(t)+'</span></button>').join('');
 }
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 $('#announce').textContent=document.querySelectorAll('.product').length+' garments';
}
// Layout in 210 × 315 portrait units. Centre at top of artwork, width,
// baseline angle, horizontal fall per 100 vertical units, bow, taper, ink.
const shots={
"lyricist":{"tee":["02L1",98,203,82,-1.15,-1,0.5,1,174,1.01,-0.018,0.13,1.12,5],"hoodie":["02S1",98,165,69,-3,1,1.9,1,155,1.05,-0.13,-0.13,0.99,5]},
"boom-bap":{"tee":["02Loop",111,209,101,1,-2,1.1,1.01,175,1.02,-0.045,0.025,1.1,6],"hoodie":["02N0",112,161,69,-3,3,1.6,1.03,168,1,-0.1,0.06,1.1,7]},
"hip-hop":{"tee":["02O0",104.0,169.0,73.0,-5.0,4.0,2.5,1.02,175.0,1.04,-0.12,0.09,1.05,4.0],"hoodie":["02CastH2r",105,159,68,3,-5,2.3,1.04,159,1.04,0.14,-0.16,1.08,4]},
"vinyl":{"tee":["02R1",102.0,150.0,69.0,7.0,-8.0,2.1,1.01,188.0,1.05,0.14,0.17,1.14,7.0],"hoodie":["02M0",108,174,70,-4,5,2.5,1.03,172,1.04,-0.1,-0.15,1.14,7]},
"record-collector":{"tee":["02U2",113.0,127.0,56.0,12.0,-8.0,2.0,0.98,203.0,1.04,0.16,-0.18,0.94,7.0],"hoodie":["02Q0",111,197,88,-2,2,2.1,1,189,1.02,-0.11,0.12,1.15,8]},
"crate-digger":{"tee":["02CastF0r",98.0,157.0,65.0,-4.0,6.0,1.8,0.99,169.0,1.09,0.09,0.12,0.94,4.0],"hoodie":["02Records",98.0,188.0,73.0,-2.0,1.0,1.6,1.03,174.0,1.01,-0.07,0.24,1.35,9.0]},
"loop-junkie":{"tee":["02CastB3r",101.0,140.0,62.0,3.0,-2.0,1.7,1.0,168.0,1.07,0.11,-0.09,1.1,5.0],"hoodie":["02CastH1l",110,139,69,-3,1,1.9,1.02,171,1.03,-0.12,0.14,1,3]},
"dusty-fingers":{"tee":["02Dig",119,178,61,2,-1,0.65,1.01,177,1.02,0.035,-0.1,1.18,6],"hoodie":["02W3",106,165,69,-2,5,2.2,1.02,167,1,-0.09,0.07,1,5]},
"breakbeat":{"tee":["02T0",119,150,65,-2,-1,2,1,165,1.07,-0.11,-0.1,1.05,6],"hoodie":["02CastK1r",111,146,73,10,-9,2,1,159,1.11,0.12,-0.11,1.05,4]},
"soul-brother":{"tee":["02CastA2l",101.0,142.0,70.0,-3.0,2.0,2.0,1.04,159.0,1.06,-0.16,-0.16,0.99,4.0],"hoodie":["02CastK2l",109,156,78,-3,1,1.7,1.01,185,1.04,0.11,0.21,0.98,4]},
"soul-sister":{"tee":["02Soul",101,189,63,2,-3,1.6,1.02,160,1.045,-0.08,-0.26,1.5,4],"hoodie":["02CastG3l",109.0,156.0,59.0,6.0,-2.0,2.3,1.0,186.0,1.08,-0.12,0.25,1.05,4.0]},
"dirty":{"tee":["02Kit",96,163,69,-4,4,1.4,1.02,179,1.02,-0.06,-0.13,1.2,5],"hoodie":["B1"]},
"instrumentalist":{"tee":["02Keys",117,183,90,2,-2,0.8,1,176,1.025,0.04,0.09,1.06,5],"hoodie":["B0",112,140,81,-12,17,1.9,1.03,160,1.09,-0.18,-0.23,0.97,4]},
"bars":{"tee":["C0",98,149,58,-8,1,1.7,1.04,165,1.09,-0.19,0.15,0.97,4],"hoodie":["02Door",113,185,59,3,0,0.85,1.01,163,1.02,0.035,0.08,1.06,6]},
"beats":{"tee":["J1",96.0,141.0,54.0,4.0,-3.0,1.1,1.01,170.0,1.05,0.1,-0.16,0.99,8.0],"hoodie":["02CastJ2l",105,157,69,-2,3,2.1,1.02,171,1.08,0.13,0.25,1.02,4]},
"rhymes":{"tee":["02CastC2r",109,151,79,5,-6,2.4,1.03,159,1.06,0.12,-0.14,1.02,4],"hoodie":["I3",104,168,84,-2,1,3.2,0.99,179,1.04,0.1,-0.12,1.16,7]},
"samplist":{"tee":["02CastA0r",116.0,145.0,66.0,5.0,-3.0,2.0,1.01,152.0,1.08,-0.14,-0.32,1.07,4.0],"hoodie":["K3",104,158,59,1,-2,1.8,1.01,166,1.04,0.1,0.13,1.05,7]},
"sweet":{"tee":["02CastE0l",110,158,54,1,-1,0.45,1,165,1,0.008,-0.16,1.08,4],"hoodie":["02CastJ0r",109,150,42,-2,2,1.3,1.01,156,1.05,0.08,-0.1,1.06,5]},
"mean":{"tee":["02CastD2l",102,135,41,-6,3,1.2,1,162,1.04,-0.17,-0.11,1,5],"hoodie":["F2",95,149,56,-5,3,1.8,1,163,1.06,-0.15,-0.26,0.93,3]},
"samples":{"tee":["02CastC0l",117.0,142.0,73.0,-2.0,2.0,2.0,1.03,162.0,1.06,-0.14,-0.17,0.92,4.0],"hoodie":["02CastG2r",107,161,77,1,0,2.4,1.03,165,1.04,0.11,0.21,1.07,4]}
};
function portrait(p,t){
 const [f,x]=shots[p.id][t];
 const art=x?'<img loading="lazy" class="ink" alt="" src="'+asset('ink-'+f)+'">':'';
 return '<span class="shot'+(f==='A1'||f==='A2'?' studio-crop':'')+'"><img loading="lazy" alt="" src="'+asset(x?'look-'+f:f)+'">'+art+'</span>';
}

document.addEventListener('click',e=>{
 const target=e.target.closest('[data-filter],[data-id],[data-info]');
 if(!target)return;
 if(target.dataset.filter){if(dialog.open)dialog.close();collection(target.dataset.filter)}
 else if(target.dataset.id){product(find(target.dataset.id),target.dataset.type,target.dataset.frame||(target.closest('#new-grid')&&!newFlat?'Campaign':''))}
 else info();
});
const studio=[
 {p:items[0],t:'hoodie',src:'fit',alt:'Dirty drums. hoodie with army green cargos, grey beanie and black skate shoes'},
 {p:items[1],t:'hoodie',src:'second',alt:'Instrumentalist. hoodie with olive fatigue pants'}
];
function streetPhoto(name){
 return '<picture class="streetpic"><source media="(max-width:800px)" srcset="'+asset(name+'-WalkPhone')+'"><img alt="" fetchpriority="high" src="'+asset(name+'-WalkWide')+'"></picture>';
}
function shopTees(){
 collection('tee');
 $('#collection').scrollIntoView();
 $('#collection [data-filter=tee]').focus({preventScroll:true});
}
const looks=[
 ['street','tee'],
 ['dirty','hoodie'],['instrumentalist','hoodie'],['beats','tee'],
 ['samplist','tee'],['bars','hoodie'],['sweet','hoodie'],
 ['rhymes','tee'],['mean','hoodie'],['samples','hoodie']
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
  scene.innerHTML=streetPhoto('street')+heatherFabric()+streetPhoto('type');
  scene.setAttribute('aria-label','Shop Rhythm Research T-shirts from the downtown group portrait');
  scene.onclick=shopTees;
  return;
 }
 const p=find(id),frame=id==='dirty'?'B1':'Campaign';
 scene.innerHTML=portrait(p,t);
 scene.setAttribute('aria-label','View '+p.title+' '+kind(t));
 $('#featured').innerHTML='<span class="row">'+p.title+icon('arrow')+'</span><span>'+kind(t)+'</span>';
 scene.onclick=$('#featured').onclick=()=>product(p,t,frame);
}
display(0);
collection('all');
matchMedia('(max-width:800px)').addEventListener('change',()=>{if(current===0)display(0)});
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
 [['dirty','hoodie','B4'],['beats','tee'],['bars','hoodie']],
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
dialog.addEventListener('click',e=>{if(e.target.closest('a[href="#lookbook"]'))dialog.close()});
$('#menu').onclick=()=>show('The Crate.', '<div class="menu">'+$('nav').innerHTML+'</div>');
function info(){
 show('How to order','<h3>Choose your piece.</h3><p>Choose a design, garment, colour and preferred size. You can request a different size using Other.</p><h3>Send your request.</h3><p>Review your bag, then open the email draft and press Send in your email app. You can also copy the request into a new email.</p><h3>Confirm before paying.</h3><p>Rhythm Research will reply with availability, pricing and delivery options. Sending a request doesn’t place a paid order.</p><a class="address" href="mailto:'+email+'">'+email+'</a><a class="cta" href="#collection" data-filter="all">Shop the collection '+icon('arrow')+'</a>');
}
const step=n=>'<div class="step"><button type="button" aria-label="Decrease quantity" data-delta="-1">−</button><output>'+n+'</output><button type="button" aria-label="Increase quantity" data-delta="1">+</button></div>';
function product(p,type,frame='',chosen='',qty=1){
 const other=chosen&&!sizes.includes(chosen);
 show(p.title,'<div class="gallery"><div id="image"></div><div id="views"></div></div><div class="details"><p>We’ll email pricing and delivery options before payment.</p><form><strong>Garment</strong><div class="sizes" role="group" aria-label="Garment"><button type="button" data-style="tee">T-shirt</button><button type="button" data-style="hoodie">Hoodie</button></div><div id="colours"><strong>Colour</strong><div class="sizes" role="group" aria-label="Garment colour"><button type="button" data-colour="tee">Black</button><button type="button" data-colour="heather">Heather grey</button></div></div><strong>Preferred size</strong><div class="sizes">'+[...sizes,'Other'].map(s=>'<button type="button" data-size="'+s+'" aria-pressed="'+(chosen===s||Boolean(other&&s==='Other'))+'">'+s+'</button>').join('')+'</div><input id="custom" placeholder="Enter preferred size" aria-label="Other preferred size" maxlength="24" '+(other?'':'hidden')+'><div class="row" style="margin-top:18px"><strong>Quantity</strong>'+step(qty)+'</div><div class="notice" role="alert"></div><button class="cta">Add to bag '+icon('plus')+'</button></form></div>');
 dialog.classList.add('piece');
 const input=$('#custom');
 input.value=other?chosen:'';
 const size=()=>input.hidden?chosen:input.value.trim();
 function gallery(){
  $('#image').classList.toggle('heather-view',isGrey(type));
  const look=studio.find(l=>l.p===p&&l.t===type);
  const views={'Front':photo(p,type),'Print':'<img class="detail" alt="Print artwork" src="'+asset(printFile(p,type))+'">'};
  if(!isGrey(type))views['Campaign']=portrait(p,type);
  if(look)views['On model']='<img class="model" alt="'+look.alt+'" src="'+asset(look.src)+'">';
  if(p===items[0]&&type==='hoodie'){
   views.B1=views.Campaign;
   delete views.Campaign;
   views.B4=views.B1.replace('B1.', 'B4.');
  }
  $('#views').innerHTML='';
  for(const label in views){
   const btn=document.createElement('button');
   btn.textContent=({B1:'01',B4:'02'})[label]||label;
   btn.onclick=()=>{
    frame=label;
    $('#image').innerHTML=views[label];
    for(const el of $('#views').children)el.setAttribute('aria-pressed',el===btn);
   };
   $('#views').append(btn);
   if(label===(views[frame]?frame:'Front'))btn.click();
  }
 }
 let hoodie=isHood(type),grey=isGrey(type);
 function updateVariant(){
  type=hoodie?(grey?'heather-hoodie':'hoodie'):(grey?'heather':'tee');
  panel.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.style===(hoodie?'hoodie':'tee')));
  panel.querySelectorAll('[data-colour]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.colour===(grey?'heather':'tee')));
  gallery();
 }
 updateVariant();
 panel.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{
  hoodie=b.dataset.style==='hoodie';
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
