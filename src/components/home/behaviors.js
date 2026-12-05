// Browser behaviour for the homepage and blog: motion, explorers, Fi chat and the contact form.
// Plain JS on purpose: it is a port of the approved prototype. Every block checks its elements exist,
// so the same file runs on the homepage and on blog pages.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initHome() {
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
const G=reduce?null:gsap;
if(G)G.registerPlugin(ScrollTrigger);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cleanups=[];
const on=(t,ev,fn,o)=>{t.addEventListener(ev,fn,o);cleanups.push(()=>t.removeEventListener(ev,fn,o))};
const every=(fn,ms)=>{const id=setInterval(fn,ms);cleanups.push(()=>clearInterval(id))};
const later=(fn,ms)=>{const id=setTimeout(fn,ms);cleanups.push(()=>clearTimeout(id))};

/* header, progress bar, menu */
const hdr=$('hdr'),sprog=$('sprog'),isHome=!!$('top');
const onScroll=()=>{if(hdr)hdr.classList.toggle('solid',scrollY>40||!isHome);if(sprog){const h=document.documentElement.scrollHeight-innerHeight;sprog.style.transform=`scaleX(${h>0?scrollY/h:0})`}};
on(window,'scroll',onScroll,{passive:true});onScroll();
const nav=$('nav'),menu=$('menu');
if(nav&&menu){on(menu,'click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);hdr&&hdr.classList.add('solid')});
 nav.querySelectorAll('ul a').forEach(a=>on(a,'click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}))}

/* tab explorers (clouds, use cases): all panels are rendered on the server; we only switch them */
const explorer=(list,panel,indEl,label)=>{if(!list||!panel)return;
 const tabs=[...list.querySelectorAll('[role=tab]')],panes=[...panel.querySelectorAll('.pp')];
 const move=b=>{if(!b||!indEl)return;indEl.style.transform=`translateY(${b.offsetTop}px)`;indEl.style.height=b.offsetHeight+'px'};
 const show=(i,anim,focus)=>{tabs.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});panes.forEach((p,k)=>p.hidden=k!==i);move(tabs[i]);
  if(focus){tabs[i].focus();tabs[i].scrollIntoView({block:'nearest',inline:'nearest'})}
  if(G&&anim)G.from(panes[i].querySelectorAll(label),{y:18,opacity:0,duration:.5,stagger:.05,ease:'power3.out'})};
 on(list,'click',e=>{const b=e.target.closest('[role=tab]');if(b)show(tabs.indexOf(b),true)});
 on(list,'keydown',e=>{const b=e.target.closest('[role=tab]');if(!b)return;let i=tabs.indexOf(b);if(['ArrowDown','ArrowRight'].includes(e.key))i=(i+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))i=(i-1+tabs.length)%tabs.length;else return;e.preventDefault();show(i,true,true)});
 move(tabs[0]);on(window,'resize',()=>move(list.querySelector('[aria-selected=true]')))};
explorer($('cl'),$('pane'),$('ind'),'.tag,h3,.for,li,.act');
explorer($('ucl'),$('upane'),$('uind'),'.tag,h3,.prob,.demo div,li,.bw');

/* testimonials */
const tt=$('ttrack');
if(tt)document.querySelectorAll('[data-t]').forEach(b=>on(b,'click',()=>{const f=tt.querySelector('figure');tt.scrollBy({left:(+b.dataset.t)*(f.offsetWidth+22),behavior:reduce?'auto':'smooth'})}));

/* hero: rotating words and live toasts */
if(isHome){

const rotW=[...document.querySelectorAll('#rot b')];let rotI=0;
const toastEls=[...document.querySelectorAll('.toast')];let tI=-1;
const cycleToast=()=>{if(tI>=0){const o=toastEls[tI];o.classList.remove('on');o.classList.add('out');setTimeout(()=>o.classList.remove('out'),700)}tI=(tI+1)%toastEls.length;toastEls[tI].classList.add('on')};
if(!reduce){every(()=>{if(document.hidden)return;rotW[rotI].classList.remove('on');rotW[rotI].classList.add('out');const prev=rotW[rotI];setTimeout(()=>prev.classList.remove('out'),700);rotI=(rotI+1)%rotW.length;rotW[rotI].classList.add('on')},2600);
 setTimeout(()=>{cycleToast();every(()=>{if(!document.hidden)cycleToast()},2800)},1800)}
else{toastEls[1].classList.add('on')}
}


/* Fi: chat with the AI agent through /api/agent */
const logs=[...document.querySelectorAll('[data-log]')],chipBoxes=[...document.querySelectorAll('[data-chips]')],asks=[...document.querySelectorAll('[data-ask]')];
if(logs.length){
const hist=[];let busy=false,pass='';
let sid='';try{sid=sessionStorage.getItem('fiSid')||'';if(!sid){sid=Date.now().toString(36)+Math.random().toString(36).slice(2,8);sessionStorage.setItem('fiSid',sid)}}catch(e){sid=Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
const scroll=()=>logs.forEach(l=>l.scrollTop=l.scrollHeight);
const bubble=(who,text)=>logs.map(l=>{const m=document.createElement('div');m.className='msg '+who;m.textContent=text;l.appendChild(m);return m});
const setText=(els,t)=>els.forEach(e=>{e.classList.remove('typing');e.textContent=t});
const typing=()=>logs.map(l=>{const m=document.createElement('div');m.className='msg fi-m typing';m.innerHTML='<i></i><i></i><i></i>';l.appendChild(m);return m});
const chipsSet=l=>{chipBoxes.forEach(b=>{b.innerHTML=l.map(c=>`<button class="chip" type="button">${esc(c)}</button>`).join('')})};
const START=['I want to build an AI agent','I need Salesforce help','Book a call','What have you built?'];
const OFFLINE='I can\'t reach my brain right now. Please leave your details in the form below or message us on WhatsApp, and a person will reply within a day.';
let lastSend=0;const MAXMSG=30;const used=()=>{try{return +sessionStorage.getItem('fiN')||0}catch(e){return 0}};
const send=async text=>{text=(text||'').trim().slice(0,600);if(!text||busy)return;const now=Date.now();if(now-lastSend<1500)return;lastSend=now;
 if(used()>=MAXMSG){bubble('sys','Chat limit reached for this visit. Please use the form below or WhatsApp and a person will reply.');scroll();return}
 try{sessionStorage.setItem('fiN',used()+1)}catch(e){}
 busy=true;chipsSet([]);asks.forEach(f=>f.querySelector('button').disabled=true);
 bubble('me',text);hist.push({role:'user',content:text});scroll();
 const els=typing();scroll();let reply='';
 try{
  const res=await fetch('/api/agent',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sessionId:sid,messages:hist.slice(-20),page:location.pathname,pass:pass||undefined,website:''})});
  const data=await res.json().catch(()=>({}));
  if(data.pass)pass=data.pass;
  reply=(data.reply||'').trim()||OFFLINE;
 }catch(e){reply=OFFLINE}
 setText(els,reply);hist.push({role:'assistant',content:reply});scroll();
 busy=false;asks.forEach(f=>f.querySelector('button').disabled=false);
 if(hist.length<=3)chipsSet(['Book a call','Tell me about pricing'])};
asks.forEach(f=>on(f,'submit',e=>{e.preventDefault();const i=f.querySelector('input');const v=i.value;i.value='';send(v)}));
chipBoxes.forEach(b=>on(b,'click',e=>{const c=e.target.closest('.chip');if(c)send(c.textContent)}));
document.querySelectorAll('[data-mode]').forEach(p=>p.textContent='Fi is an AI agent. It answers from our knowledge base and can request a call. Chats are saved so our team can follow up.');
bubble('fi-m','Hi, I\'m Fi, the AI agent for TechFi Labs. I can tell you how we build AI agents and deliver Salesforce, note what you need, and book a call.');chipsSet(START);

/* dock + teaser */
const dock=$('dock'),launch=$('launch'),teaser=$('teaser');
if(dock&&launch&&teaser){
const openDock=()=>{dock.classList.add('on');teaser.classList.remove('on');launch.setAttribute('aria-expanded','true');scroll();setTimeout(()=>dock.querySelector('input').focus(),50)};
const closeDock=()=>{dock.classList.remove('on');launch.setAttribute('aria-expanded','false');launch.focus()};
on(launch,'click',()=>dock.classList.contains('on')?closeDock():openDock());
on($('dclose'),'click',closeDock);
document.querySelectorAll('[data-open]').forEach(b=>on(b,'click',openDock));
on($('tx'),'click',()=>teaser.classList.remove('on'));
on(teaser,'click',e=>{const b=e.target.closest('[data-q]');if(b){openDock();send(b.dataset.q)}});
on(window,'keydown',e=>{if(e.key==='Escape'&&dock.classList.contains('on'))closeDock()});
let seen=false;try{seen=sessionStorage.getItem('fiSeen')==='1'}catch(e){}
if(!seen&&isHome)later(()=>{if(!dock.classList.contains('on')){teaser.classList.add('on');try{sessionStorage.setItem('fiSeen','1')}catch(e){}}},6000);
}
}

/* pointer effects */
const eyes=$('eyes'),fiSvg=$('fiSvg'),glow=$('glow'),tilt=$('tilt');
if(!reduce&&fine){
 on(window,'pointermove',e=>{if(fiSvg&&eyes){const r=fiSvg.getBoundingClientRect();const dx=(e.clientX-(r.left+r.width/2))/innerWidth,dy=(e.clientY-(r.top+r.height/2))/innerHeight;eyes.setAttribute('transform',`translate(${Math.round(Math.max(-1,Math.min(1,dx*5)))*20} ${Math.round(Math.max(-1,Math.min(0,dy*5)))*20})`)}if(glow){glow.style.opacity=1;glow.style.transform=`translate(${e.clientX}px,${e.clientY}px)`}},{passive:true});
 document.querySelectorAll('.mag').forEach(b=>{on(b,'pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.25}px`});on(b,'pointerleave',()=>b.style.translate='')});
 if(tilt){on(tilt.parentElement,'pointermove',e=>{const r=tilt.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg)`});
 on(tilt.parentElement,'pointerleave',()=>tilt.style.transform='')}
}

/* particle network */
const cv=$('net');
if(cv){

const cx=cv.getContext('2d');let W=0,H=0,pts=[],mx=-999,my=-999,netRaf=0,netOn=false;
const sizeNet=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);const n=Math.round(Math.min(90,W*H/16000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))};
const drawNet=()=>{cx.clearRect(0,0,W,H);for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
 for(let i=0;i<pts.length;i++){const a=pts[i];for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.strokeStyle=`rgba(166,226,90,${(1-d/130)*.22})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  const dm=Math.hypot(a.x-mx,a.y-my);if(dm<180){cx.strokeStyle=`rgba(194,240,126,${(1-dm/180)*.5})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mx,my);cx.stroke()}
  cx.fillStyle='rgba(166,226,90,.7)';cx.beginPath();cx.arc(a.x,a.y,1.6,0,7);cx.fill()}
 if(!reduce&&netOn)netRaf=requestAnimationFrame(drawNet)};
const heroEl=document.querySelector('.hero');
on(heroEl,'pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});
on(heroEl,'pointerleave',()=>{mx=my=-999});
const netRO=new ResizeObserver(()=>{sizeNet();if(reduce)drawNet()});netRO.observe(cv);
const netIO=new IntersectionObserver(([en])=>{cancelAnimationFrame(netRaf);netOn=en.isIntersecting;if(netOn&&!reduce)drawNet()});netIO.observe(cv);
cleanups.push(()=>{cancelAnimationFrame(netRaf);netRO.disconnect();netIO.disconnect()});
}

/* FieldLens bars */
if(tilt){

const barIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.querySelectorAll('.bar').forEach(b=>b.setAttribute('width',b.dataset.w));barIO.disconnect()}}),{threshold:.4});
barIO.observe(tilt);
if(reduce||!G)tilt.querySelectorAll('.bar').forEach(b=>b.setAttribute('width',b.dataset.w));
cleanups.push(()=>barIO.disconnect());
}

/* GSAP motion */
const jbar=$('jbar');
if(isHome){

if(G){
 G.from('#h1 .ln>span',{yPercent:110,duration:1.1,stagger:.12,ease:'expo.out',delay:.15});
 G.from('.hero .rv',{y:30,opacity:0,duration:1,stagger:.12,ease:'power3.out',delay:.45});
 G.from('.fi',{scale:.6,opacity:0,duration:1.4,ease:'elastic.out(1,.6)',delay:.6});
 G.to('.fi',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 document.querySelectorAll('.rh').forEach(h=>{if(h.querySelector('.ln'))return;h.innerHTML=`<span class="ln"><span>${h.innerHTML}</span></span>`;G.from(h.querySelector('.ln>span'),{yPercent:105,duration:1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}})});
 G.utils.toArray('.tf main .rv, #contact .rv').filter(el=>!el.closest('.hero')).forEach(el=>G.from(el,{y:40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));

 // hero flies out as the next section slides over it
 G.to('.hero .hgrid',{y:-90,scale:.94,opacity:.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 // colour bands open up from a rounded card
 G.utils.toArray('.clipr').forEach(sec=>G.fromTo(sec,{clipPath:'inset(4% 3% 0% 3% round 48px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:sec,start:'top bottom',end:'top 25%',scrub:true}}));
 // what we do: rows fly in from alternate sides
 G.utils.toArray('.pil').forEach((el,i)=>G.from(el,{x:i%2?160:-160,rotate:i%2?3:-3,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
 // promises flip in
 G.from('.promise li',{y:60,rotateX:-40,opacity:0,transformPerspective:800,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.promise',start:'top 85%'}});
 // testimonials fly in from the right
 G.from('#ttrack figure',{x:220,rotate:6,opacity:0,duration:1.1,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'#ttrack',start:'top 85%'}});
 // big words slide with scroll
 G.fromTo('#bigmq',{x:'5%'},{x:'-40%',ease:'none',scrollTrigger:{trigger:'.bigmq',start:'top bottom',end:'bottom top',scrub:.4}});
 // products stack: each card shrinks and dims as the next one lands on it
 const pcs=G.utils.toArray('.pc');
 pcs.forEach((card,i)=>{const next=pcs[i+1];if(!next)return;
  G.to(card,{scale:.93,ease:'none',scrollTrigger:{trigger:next,start:'top 65%',end:'top 130px',scrub:true}});
  G.to(card.querySelector('.dim'),{opacity:.3,ease:'none',scrollTrigger:{trigger:next,start:'top 65%',end:'top 130px',scrub:true}})});
 pcs.forEach(card=>G.from(card.querySelector('.pv'),{x:120,rotate:8,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:card,start:'top 75%'}}));
 // use-case and cloud lists fly in
 G.utils.toArray('#ucl li:not(.ind), #cl li:not(.ind)').forEach((el,i)=>G.from(el,{x:-60,opacity:0,duration:.7,ease:'power3.out',delay:(i%9)*.04,scrollTrigger:{trigger:el.parentElement,start:'top 85%'}}));
 G.utils.toArray('.row').forEach(el=>G.from(el,{x:-30,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
 const mm=G.matchMedia();cleanups.push(()=>mm.revert());
 mm.add('(min-width:761px)',()=>{const track=document.getElementById('track');
  const dist=()=>Math.max(0,track.scrollWidth-track.parentElement.clientWidth+40);
  G.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#how',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.6,invalidateOnRefresh:true,onUpdate:s=>document.getElementById('jbar').style.width=(s.progress*100)+'%'}})});
 mm.add('(max-width:760px)',()=>{G.utils.toArray('.step').forEach(s=>G.from(s,{y:40,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 88%'}}));
  G.to('#jbar',{width:'100%',ease:'none',scrollTrigger:{trigger:'#track',start:'top 70%',end:'bottom 70%',scrub:true}})});
 ScrollTrigger.sort();ScrollTrigger.refresh();
}else if(jbar){jbar.style.width='100%'}

}else if(G){G.utils.toArray('.tf main .rv').forEach(el=>G.from(el,{y:30,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'}}))}


/* contact form -> /api/lead (Google Sheet) */
const form=$('form');
if(form){const formT=Date.now();
 on(form,'submit',async e=>{e.preventDefault();const f=e.target;const ok=$('ok');
  if(f.website.value||Date.now()-formT<3000){ok.style.display='block';return}
  const em=f.e.value.trim(),ph=f.p.value.replace(/[^0-9+]/g,'');const bad=!f.n.value.trim()?f.n:(em&&!/^\S+@\S+\.\S+$/.test(em))?f.e:(!em&&ph.length<8)?f.p:null;
  if(bad){bad.style.boxShadow='inset 0 0 0 2px #F87171';bad.focus();return}
  const btn=f.querySelector('button[type=submit]');btn.disabled=true;
  let sid='';try{sid=sessionStorage.getItem('fiSid')||''}catch(_){}if(!sid)sid=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  try{const res=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sessionId:sid,name:f.n.value.trim(),email:em,phone:ph,company:f.c.value.trim(),need:f.s.value,details:f.m.value.trim().slice(0,2000),elapsedMs:Date.now()-formT,website:f.website.value})});
   const data=await res.json().catch(()=>({}));
   if(data.ok){ok.textContent='Thanks. We got your request and will reply within one working day.';ok.style.display='block'}
   else{ok.textContent=data.error||'Something went wrong. Please email contact.team@techfilabs.com or WhatsApp us.';ok.style.display='block';btn.disabled=false}
  }catch(_){ok.textContent='Something went wrong. Please email contact.team@techfilabs.com or WhatsApp us.';ok.style.display='block';btn.disabled=false}
 })}

return()=>{cleanups.forEach(f=>{try{f()}catch(_){}});if(G)ScrollTrigger.getAll().forEach(t=>t.kill())};
}
