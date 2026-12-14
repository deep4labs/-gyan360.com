/* EDIT HERE */
const L=window.L||{};
const CONFIG={phone:'919307481211',msg:'Hi, I would like a free demo of अGyan360.',feed:{url:'./news.json',cacheBust:true,timeoutMs:8000,max:9}};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>{try{const x=new URL(String(u??''),location.href);return /^https?:$/.test(x.protocol)?x.href:''}catch{return''}};
const $=id=>document.getElementById(id),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wa=t=>safeUrl('https://wa.me/'+CONFIG.phone+'?text='+encodeURIComponent(t));
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa(L.msg||CONFIG.msg);a.target='_blank';a.rel='noopener noreferrer'});
$('yr').textContent=new Date().getFullYear();
/* nav */
const tog=$('tog'),lk=$('links');
const closeNav=()=>{lk.classList.remove('open');tog.setAttribute('aria-expanded','false')};
tog.addEventListener('click',()=>tog.setAttribute('aria-expanded',String(lk.classList.toggle('open'))));
lk.addEventListener('click',e=>{if(e.target.closest('a'))closeNav()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
/* progress + reveal */
if(!reduce){const f=()=>{const h=document.documentElement,m=h.scrollHeight-h.clientHeight;$('bar').style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')'};addEventListener('scroll',f,{passive:true});f()}
const rv=document.querySelectorAll('.rv');
if('IntersectionObserver'in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});rv.forEach(el=>io.observe(el))}else rv.forEach(el=>el.classList.add('in'));
/* lead form -> WhatsApp (honeypot checked) */
$('lead').addEventListener('submit',e=>{e.preventDefault();if(e.target.website.value)return;
const u=wa((L.msg||CONFIG.msg)+' '+(L.nmk||'Name: ')+$('nm').value.trim()+' | '+(L.tyk||'Type: ')+$('ty').value);if(u)window.open(u,'_blank','noopener,noreferrer')});
/* ROI calculator */
(()=>{if(!$('calls'))return;const P={c:[30,20,25,500,50],e:[50,30,35,750,70],o:[80,40,45,1000,85]},ids=['calls','missed','conv','val','rec'],el=ids.map($);
const inr=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
function calc(){const [c,m,v,val,r]=el.map(x=>+x.value);
ids.forEach((id,i)=>$('o-'+id).textContent=id==='val'?inr.format(+el[i].value):el[i].value+(id==='calls'?'':'%'));
const missed=c*(m/100)*26,book=missed*(v/100)*(r/100);
$('total').textContent=inr.format(book*val);
$('sub').textContent=(L.sub||((m,b)=>'About '+m+' missed calls a month, roughly '+b+' extra bookings recovered.'))(Math.round(missed),Math.round(book))}
function set(k){const p=P[k];el.forEach((x,i)=>x.value=p[i]);document.querySelectorAll('.pre button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.p===k)));calc()}
el.forEach(x=>x.addEventListener('input',calc));document.querySelectorAll('.pre button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.p)));set('e')})();
/* news feed: loading / empty / error / offline fallback */
(()=>{if(!$('ngrid'))return;const g=$('ngrid'),s=$('nstatus'),b=$('refresh'),F=CONFIG.feed;
const FB=[{title:L.fbT||'Updates will appear here',summary:L.fbS||'Add items to news.json or connect n8n to publish automatically.',date:'',tag:'Info',url:''}];
const fd=d=>{const x=new Date(d);return isNaN(x)?'':x.toLocaleDateString((L.loc||'en-IN'),{day:'numeric',month:'short',year:'numeric'})};
const card=i=>{const l=safeUrl(i.url),t=esc(i.title||'Untitled'),d=fd(i.date);
return '<article class="card">'+(i.tag?'<span class="tag">'+esc(i.tag)+'</span> ':'')+(d?'<time class="muted" datetime="'+esc(i.date)+'">'+esc(d)+'</time>':'')+'<h3>'+(l?'<a href="'+esc(l)+'" target="_blank" rel="noopener noreferrer">'+t+'</a>':t)+'</h3><p class="muted">'+esc(i.summary||'')+'</p></article>'};
const draw=(a,n)=>{g.innerHTML=a.slice(0,F.max).map(card).join('');s.textContent=n||''};
async function load(){s.textContent=(L.loading||'Loading updates...');b.disabled=true;const base=safeUrl(F.url);
if(!base){draw(FB,(L.nocfg||'Feed is not configured yet.'));b.disabled=false;return}
const u=new URL(base);if(F.cacheBust)u.searchParams.set('t',Date.now());const c=new AbortController(),tm=setTimeout(()=>c.abort(),F.timeoutMs);
try{const r=await fetch(u.href,{signal:c.signal,cache:'no-store'});if(!r.ok)throw 0;const j=await r.json(),a=(Array.isArray(j)?j:Array.isArray(j.items)?j.items:[]).filter(i=>i&&i.title).sort((x,y)=>new Date(y.date||0)-new Date(x.date||0));
a.length?draw(a,(L.upd||'Updated ')+new Date().toLocaleTimeString((L.loc||'en-IN'),{hour:'2-digit',minute:'2-digit'})):draw(FB,(L.empty||'No updates yet. Check back soon.'))}
catch{draw(FB,(L.err||'Could not load live updates. Showing saved content.'))}finally{clearTimeout(tm);b.disabled=false}}
b.addEventListener('click',load);load()})();
document.addEventListener('play',e=>{if(e.target.matches&&e.target.matches('.vcard video'))document.querySelectorAll('.vcard video').forEach(v=>{if(v!==e.target)v.pause()})},true);
(()=>{const ids=['t-n','t-m','t-a','t-c'];if(!$('t-n'))return;const el=ids.map($),inr=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
const f=()=>{const [n,m,a,c]=el.map(x=>+x.value);ids.forEach((id,i)=>$('o-'+id).textContent=id==='t-c'?inr.format(+el[i].value):el[i].value+(id==='t-m'?' min':id==='t-a'?'%':''));const h=n*m/60*26*a/100;$('t-total').textContent=inr.format(h*c);$('t-sub').textContent='About '+Math.round(h)+' hours saved every month.'};
el.forEach(x=>x.addEventListener('input',f));f()})();
