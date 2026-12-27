'use strict';
const $=s=>document.querySelector(s);
const asset=name=>'store/assets/'+name+'.webp'+(name.startsWith('ink-')?'?v=motion1':'');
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
 dialog.classList.remove('piece');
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
 $('#grid').innerHTML=list.map(({p,t})=>'<button class="product" data-id="'+p.id+'" data-type="'+t+'">'+portrait(p,t)+'<span class="row"><strong class="name">'+p.title+'</strong>'+icon('plus')+'</span><span class="meta">'+kind(t)+'</span></button>').join('');
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 $('#announce').textContent=list.length+' garments';
}
// Layout in 210 × 315 portrait units. Centre at top of artwork, width,
// baseline angle, horizontal fall per 100 vertical units, bow, taper, ink.
const shots={
 dirty:{tee:['A2',122,110,56,-14,24,1.65,1.04,201,-0.44,0.59],hoodie:['B1']},
 instrumentalist:{tee:['J2',108,143,84,1,-2,-1.65,1,202,-0.06,0.78],hoodie:['B0',113,134,77,-10,20,-1.1,1.04,196,-0.4,0.72]},
 bars:{tee:['C0',97,141,58,-5,-5,1.5,1.03,194,-0.48,0.64],hoodie:['F0',84,143,51,-6,-11,-1.15,1.02,188,-0.55,0.56]},
 beats:{tee:['J1',96,135,57,3,-5,-0.8,1,198,0.02,0.58],hoodie:['D1',100,129,62,-5,-2,1.3,1.01,198,-0.22,0.55]},
 rhymes:{tee:['C2',98,151,77,-4,-4,1.5,1.02,192,-0.32,0.71],hoodie:['I3',105,166,83,-1,0,2.45,1,207,0.06,0.71]},
 samplist:{tee:['E3',106,119,70,-6,10,1.65,1.02,199,-0.31,0.68],hoodie:['K3',104,149,57,0,-2,-1,1,186,-0.21,0.63]},
 sweet:{tee:['E2',105,113,46,-3,2,1.1,1,197,-0.23,0.49],hoodie:['I1',101,156,54,5,-8,1.6,1,195,0.16,0.45]},
 mean:{tee:['J3',94,159,50,3,-5,-0.85,1,202,0.06,0.47],hoodie:['F2',95,140,53,-4,1,-0.9,1.02,191,-0.34,0.49]},
 samples:{tee:['A1',123,112,65,-14,23,2,1.02,201,-0.45,0.66],hoodie:['K1',102,133,58,-4,0,-1.25,1.03,195,0.33,0.65]}
};
function portrait(p,t){
 const [f,x]=shots[p.id][t];
 const art=x?'<img class="ink" alt="" src="'+asset('ink-'+f)+'">':'';
 return '<span class="shot"><img alt="" src="'+asset(x?'look-'+f:f)+'">'+art+'<video class="portrait" muted playsinline loop preload="none" aria-hidden="true" data-src="store/assets/'+(f==='B1'?'quiet-B1':f)+'.mp4"></video></span>';
}


collection('all');
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-filter],[data-id],[data-info]');
 if(!target)return;
 if(target.dataset.filter){if(dialog.open)dialog.close();collection(target.dataset.filter)}
 else if(target.dataset.id){if(target.closest('#looks'))display([...$('#looks').children].indexOf(target));product(find(target.dataset.id),target.dataset.type,!!target.closest('#looks'))}
 else info();
});
const studio=[
 {p:items[0],t:'hoodie',src:'fit',alt:'Dirty drums. hoodie with army green cargos, grey beanie and black skate shoes'},
 {p:items[1],t:'hoodie',src:'second',alt:'Instrumentalist. hoodie with olive fatigue pants'}
];
const looks=['B1','B4'].map((src,i)=>({p:items[0],t:'hoodie',src,alt:['Dirty drums. hoodie seen from inside the record bin','Window light across the Dirty drums. hoodie while digging for vinyl'][i]}));
let current=0;
function display(i){
 current=(i+looks.length)%looks.length;
 const {p,t,src,alt}=looks[current];
 const scene=$('.scene');
 if(scene.tagName==='VIDEO'){clip(scene,src);scene.setAttribute('aria-label',alt);syncMotion()}
 else{scene.src=asset(src);scene.alt=alt}
 $('.hero').dataset.look=src;
 $('#featured').innerHTML='<span class="crop"><img src="'+asset(src)+'" alt=""></span><span class="row">'+p.title+icon('arrow')+'</span><span>'+kind(t)+'</span>';
 $('#featured').onclick=()=>product(p,t,true);
 $('#index').textContent='0'+(current+1)+'  /  02';
}
display(0);
$('#prev').onclick=()=>display(current-1);
$('#next').onclick=()=>display(current+1);
$('#looks').innerHTML=looks.map(({p,t,src,alt},i)=>'<button data-id="'+p.id+'" data-type="'+t+'"><img loading="lazy" src="'+asset(src)+'" alt="'+alt+'"><span class="row">0'+(i+1)+' &nbsp; / &nbsp; '+p.title+' '+kind(t)+icon('arrow')+'</span></button>').join('');
dialog.addEventListener('click',e=>{if(e.target.closest('a[href="#lookbook"]'))dialog.close()});
$('#menu').onclick=()=>show('The Crate.', '<div class="menu">'+$('nav').innerHTML+'</div>');
function info(){
 show('How to order','<h3>Choose your piece.</h3><p>Choose a design, garment and preferred size. You can request a different size using Other.</p><h3>Send your request.</h3><p>Review your bag, then open the email draft and press Send in your email app. You can also copy the request into a new email.</p><h3>Confirm before paying.</h3><p>Rhythm Research will reply with availability, pricing and delivery options. Sending a request doesn’t place a paid order.</p><a class="address" href="mailto:'+email+'">'+email+'</a><a class="cta" href="#collection" data-filter="all">Shop the collection '+icon('arrow')+'</a>');
}
const step=n=>'<div class="step"><button type="button" aria-label="Decrease quantity" data-delta="-1">−</button><output>'+n+'</output><button type="button" aria-label="Increase quantity" data-delta="1">+</button></div>';
function product(p,type,fromLook=false,chosen='',qty=1){
 const other=chosen&&!sizes.includes(chosen);
 show(p.title,'<div class="gallery"><div id="image"></div><div id="views"></div></div><div class="details"><p>We’ll confirm price, availability and delivery by email before payment.</p><form><strong>Garment</strong><div class="sizes">'+types.map(t=>'<button type="button" aria-pressed="'+(t===type)+'" data-style="'+t+'">'+kind(t)+'</button>').join('')+'</div><strong>Preferred size</strong><div class="sizes">'+[...sizes,'Other'].map(s=>'<button type="button" data-size="'+s+'" aria-pressed="'+(chosen===s||Boolean(other&&s==='Other'))+'">'+s+'</button>').join('')+'</div><input id="custom" placeholder="Enter preferred size" aria-label="Other preferred size" maxlength="24" '+(other?'':'hidden')+'><div class="row" style="margin-top:18px"><strong>Quantity</strong>'+step(qty)+'</div><div class="notice" role="alert"></div><button class="cta">Add to bag '+icon('plus')+'</button></form></div>');
 dialog.classList.add('piece');
 const input=$('#custom');
 input.value=other?chosen:'';
 const size=()=>input.hidden?chosen:input.value.trim();
 function gallery(){
  const look=studio.find(l=>l.p===p&&l.t===type);
  const views={'Front':photo(p,type),'Print':'<img class="detail" alt="Print artwork" src="'+asset(p.id+(type==='hoodie'&&p.id==='instrumentalist'?'-h':''))+'">'};
  views['Campaign']=portrait(p,type);
  if(look)views['On model']='<img class="model" alt="'+look.alt+'" src="'+asset(look.src)+'">';
  if(p===items[0]&&type==='hoodie'){
   views.B1=views.Campaign;
   delete views.Campaign;
   views.B4=views.B1.replace('quiet-B1.', 'B4.').replace('B1.', 'B4.');
  }
  $('#views').innerHTML='';
  for(const label in views){
   const btn=document.createElement('button');
   btn.textContent=({B1:'01',B4:'02'})[label]||label;
   btn.onclick=()=>{
    $('#image').innerHTML=views[label];
    if($('#image video')){
     const control=document.createElement('button');
     control.className='motion';
     control.onclick=()=>toggleMotion(!paused);
     $('#image').append(control);
    }
    for(const el of $('#views').children)el.setAttribute('aria-pressed',el===btn);
   };
   $('#views').append(btn);
   if(label===(views.B1?looks[fromLook?current:0].src:'Campaign'))btn.click();
  }
 }
 gallery();
 panel.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{
  type=b.dataset.style;
  panel.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',el===b));
  gallery();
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

const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const pauseMotion=document.createElement('button');
pauseMotion.className='motion';
const hero=$('.hero');
hero.append(pauseMotion);
const panels=[hero,...document.querySelectorAll('#looks button')];
const visible=new Set();
let paused=reduce.matches || !!navigator.connection?.saveData;
const collectionMotion=bookControl();
function bookControl(){
 const button=document.createElement('button');
 button.className='under collection-motion';
 button.onclick=()=>toggleMotion(!paused);
 $('#title').after(button);
 return button;
}
const portraits=new Set();
const nearby=new IntersectionObserver(entries=>{
 for(const {target:v,isIntersecting} of entries){
  if(!isIntersecting&&!visible.has(v)&&v.hasAttribute('src')){
   v.pause();
   v.classList.remove('ready');
   v.removeAttribute('src');
   v.load();
  }
 }
},{rootMargin:'120% 0px'});
const viewport=new IntersectionObserver(entries=>{
 for(const e of entries)if(portraits.has(e.target)){
  if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);
 }
 syncMotion();
});
function bindPortraits(){
 for(const v of portraits)if(!v.isConnected){
  nearby.unobserve(v);viewport.unobserve(v);visible.delete(v);portraits.delete(v);
  v.pause();v.removeAttribute('src');v.load();
 }
 for(const v of document.querySelectorAll('video.portrait'))if(!portraits.has(v)){
  portraits.add(v);v.muted=true;
  v.onplaying=()=>v.classList.add('ready');
  v.onerror=()=>v.classList.remove('ready');
  nearby.observe(v);viewport.observe(v);
 }
 syncMotion();
}
function syncMotion(){
 const control=$('#image .motion');
 if(control){
  control.innerText=paused?'▶':'Ⅱ';
  control.setAttribute('aria-label',paused?'Play motion':'Pause motion');
 }
 collectionMotion.textContent=paused?'Play motion':'Pause motion';
 for(const v of portraits){
  if(paused||document.hidden||!visible.has(v)||dialog.open!==dialog.contains(v)){v.pause();continue}
  if(!v.hasAttribute('src'))v.src=v.dataset.src;
  if(v.paused)v.play().catch(()=>{});
 }
 pauseMotion.textContent=paused?'▶':'Ⅱ';
 pauseMotion.setAttribute('aria-label',paused?'Play motion':'Pause motion');
 for(const panel of panels){
  const v=panel.querySelector('video');
  if(paused || !visible.has(panel)||document.hidden||dialog.open){v.pause();continue}
  if(!v.getAttribute('src'))v.src=v.dataset.src;
  v.play().catch(()=>{});
 }
}
function clip(v,src){
 v.pause();v.removeAttribute('src');v.poster=asset(src);
 v.dataset.src='store/assets/'+src+'.mp4';
 v.load();
}
const watch=new IntersectionObserver(entries=>{
 for(const e of entries)e.isIntersecting?visible.add(e.target):visible.delete(e.target);
 syncMotion()
},{threshold:.05});
panels.forEach((panel,i)=>{
 const v=document.createElement('video');
 v.playsInline=true;v.loop=true;v.muted=true;v.preload='none';
 v.setAttribute('aria-hidden','true');
 const img=panel.querySelector('img');
 v.className=i?'reel':'scene';
 img.replaceWith(v);
 if(i){panel.setAttribute('aria-label',looks[i-1].alt);clip(v,looks[i-1].src)}
 else{v.setAttribute('aria-label',img.alt);v.removeAttribute('aria-hidden');clip(v,hero.dataset.look)}
 watch.observe(panel);
});
const bookMotion=pauseMotion.cloneNode();
bookMotion.className='under';
$('#lookbook .toolbar').append(bookMotion);
function toggleMotion(value){
 paused=value;
 bookMotion.textContent=paused?'Play motion':'Pause motion';
 syncMotion();
}
pauseMotion.onclick=bookMotion.onclick=()=>toggleMotion(!paused);
toggleMotion(paused);
reduce.addEventListener('change',()=>toggleMotion(reduce.matches));
document.addEventListener('visibilitychange',syncMotion);
new MutationObserver(syncMotion).observe(dialog,{attributes:true,attributeFilter:['open']});

const refresh=new MutationObserver(changes=>{
 if(changes.some(e=>[...e.addedNodes,...e.removedNodes].some(n=>n.nodeType===1&&(n.matches('.portrait')||n.querySelector('.portrait')))))bindPortraits();
});
for(const r of [$('#grid'),dialog])refresh.observe(r,{childList:true,subtree:true});
bindPortraits();
