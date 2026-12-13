const data=[
['Healthcare supply','medical-supply','Supply that moves','Malawi forward.','Medical equipment and everyday essentials for hospitals and clinics.','Lab equipment · Diagnostics · Consumables','A clinical team checking a delivery'],
['ICT solutions','ict-deployment','Technology for','connected teams.','We equip offices with computers and install networks across Malawi.','Computers · Networks · Installation','Two technicians working on a network installation'],
['Solar & energy','solar-project','Solar power for','essential work.','Solar installations and backup power for clinics, offices and schools.','Solar panels · Backup power · Installation','Two technicians fitting rooftop solar panels'],
['Industrial & general supply','industrial','Equipment for','every worksite.','We source safety gear, tools and supplies for offices and industrial sites.','Protective clothing and PPE · Tools and machinery · Office and project supplies','Warehouse supervisor checking safety gear'],
['Design, print & social media','printing-pearl','Your brand,','online & in print.','We design corporate identities, manage social media and print branded materials.','Graphic design · Corporate branding · Social media management · Commercial printing','Print team in navy work suits with orange reflective bands inspecting a poster'],
['Facilities','facilities','Care for your','buildings.','We supply facility equipment and help keep buildings in working order.','Facility equipment · Building maintenance · Technical support','Technicians inspecting an air conditioner']]

const slides=data.map(([title,file,line,accent,body,,alt],i)=>{
 const src='/'+(i<3?'insight-':'')+file+'.png'
 return `<div class="scene${i%2?' right':''}${i===0?' active':''}"${i?' inert':''}><div class="photo"><img src="${src}" decoding="async" fetchpriority="${i===0?'high':'low'}" alt="${alt}"></div><div class="copy"><small>${title}</small><h1>${line}<br><em>${accent}</em></h1><p>${body}</p><div class="actions"><a class="cta" href="#quote" data-quote="${i}">Request a quote</a><a href="#services">Services ↗</a></div></div></div>`
}).join('')
// Only static site content is interpolated into this template.
export const markup=`
<header id="home"><a href="#home"><img alt="Royal Horizon Limited" src="/rh-logo-orange-cropped.png"></a>
<nav><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="/blog">Insights</a><a href="#contact">Contact</a></nav><details><summary aria-label="Menu"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary><div><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="/blog">Insights</a><a href="#contact">Contact</a><a href="https://app.royalhorizonmw.com/login">Business OS ↗</a></div></details></header>
<main>
<section id="services" tabindex="-1"><small>Supply &amp; solutions</small><div class="row"><h1>Services</h1><span id="count"></span></div><p>Select a service for details and a quote.</p><div class="track directory"></div></section>
<section id="hero" aria-label="Featured services. Tap the photo to pause or resume. Swipe to change service." aria-roledescription="carousel">
${slides}<div class="tools">
<button aria-label="Previous photo">←</button><button id="play"></button><button aria-label="Next photo">→</button><button aria-label="View full photograph">⤢</button>
</div>
</section>
<section class="home intro" id="about">
<div><small>Who we serve</small><h2>From Lilongwe to organisations across Malawi.</h2></div>
<div><p>Royal Horizon Limited supplies equipment and provides installation and maintenance for hospitals, government agencies, NGOs, research teams and businesses.</p><a href="#services">View all six services ↗</a></div>
</section>
<section class="home clients" aria-label="Clients"><small>Trusted by</small><div class="marks">
<img loading="lazy" decoding="async" src="/clients/cmst.png" alt="Central Medical Stores Trust">
<img loading="lazy" decoding="async" src="/clients/agcom.png" alt="Agricultural Commercialisation Project">
<img loading="lazy" decoding="async" src="/clients/sffrfm.png" alt="Smallholder Farmers Fertilizer Revolving Fund of Malawi">
<img loading="lazy" decoding="async" src="/clients/fobs-scientific.png" alt="FOBs Scientific">
<img loading="lazy" decoding="async" src="/clients/bioclinical-partners.png" alt="Bioclinical Partners">
<img loading="lazy" decoding="async" src="/clients/lilongwe-adventist-hospital.png" alt="Lilongwe Adventist Hospital">

</div></section>
</main>
<section id="contact"><div><small>Contact Royal Horizon</small><h2>Request a quote</h2><p>Tell us what you need, how many and where to deliver. For installation or maintenance, include the site and scope of work.</p>
<a class="cta" href="#quote" data-quote>Request a quote</a><a href="https://wa.me/265880273292">WhatsApp ↗</a></div>
<address><strong>Royal Horizon Limited</strong><br>Synergy CoWorks, Plot 526 Songwe Street<br>New Area 12, Lilongwe, Malawi<br><a href="tel:+265880273292">+265 880 273 292</a><a href="mailto:royalhorizonmw@gmail.com">royalhorizonmw@gmail.com</a></address></section>
<footer><span>© 2026 Royal Horizon Limited</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/cancellation-policy">Cancellations</a><a href="#home">Back to top ↑</a></div></footer>
<dialog aria-label="Full photograph"><img alt=""><button aria-label="Close">×</button></dialog>
<dialog id="info" aria-labelledby="title"><button aria-label="Close service details">×</button><small>Royal Horizon</small><h2 id="title"></h2><p></p>
<figure id="samples">
<svg viewBox="0 0 540 252" role="img" aria-label="Sample Mawa corporate identity on a social media post, letterhead and business card" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="paper" x2="1" y2="1"><stop stop-color="#fff5e6"/><stop offset="1" stop-color="#e1dbd0"/></linearGradient>
<linearGradient id="dawn" x2=".3" y2="1"><stop stop-color="#ff6433"/><stop offset="1" stop-color="#ffa551"/></linearGradient>
<g id="mark" fill="currentColor"><path d="M0 15 9 0l5 9 5-9 9 15h-6l-3-5-5 8-5-8-3 5Z"/><text x="33" y="15" font-weight="700" font-size="19" letter-spacing="-1">mawa</text></g>
<filter id="shadow" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="1" dy="5" stdDeviation="5" flood-color="#554230" flood-opacity=".19"/></filter>
</defs>
<rect width="540" height="252" fill="url(#paper)"/>
<g filter="url(#shadow)" transform="translate(25 14)">
<rect width="208" height="224" rx="12" fill="white"/>
<use href="#mark" transform="translate(12 9) scale(.72)" color="#16483f"/>
<path d="M0 30H208V198H0Z" fill="url(#dawn)"/>
<circle cx="147" cy="118" r="37" fill="#ffeaa5"/>
<path d="M0 151Q48 109 108 141T208 116V198H0Z" fill="#f4bd79"/>
<path d="M0 140Q48 132 100 162T208 141V198H0Z" fill="#367b61"/>
<path d="M0 183Q62 159 117 174T208 158V198H0Z" fill="#10483f"/>
<text fill="white" font-size="28" letter-spacing="-1.3" font-weight="700" x="14" y="64">A brighter<tspan x="14" dy="27">morning.</tspan></text>
<path d="M18 216l-6-6a3.5 3.5 0 0 1 6-4 3.5 3.5 0 0 1 6 4Z M189 204h9v12l-4.5-3-4.5 3Z" fill="none" stroke="#16483f" stroke-width="1.5"/>
</g>
<g transform="translate(300 11) rotate(7)" filter="url(#shadow)">
<rect width="175" height="218" fill="white"/>
<use href="#mark" transform="translate(14 15) scale(.85)" color="#16483f"/>
<path d="M15 44H159" stroke="#ff723b" stroke-width="2"/>
<path d="M15 64H68M15 83H153M15 91H142M15 99H156M15 107H118M15 129H150M15 137H134M15 145H120" fill="none" stroke="#ccd6d0" stroke-width="3"/>
</g>
<g transform="translate(337 149) rotate(-8)" filter="url(#shadow)">
<rect width="171" height="92" fill="#11483e" rx="3"/>
<circle cx="141" cy="27" r="15" fill="#ff793e"/>
<use href="#mark" transform="translate(15 28)" color="white"/>
<path d="M0 77Q48 56 94 73T171 56V92H0Z" fill="#398064"/>
<path d="M0 88Q38 66 94 83T171 72V92H0Z" fill="#ff793e"/>
</g></svg><figcaption>Sample identity · Social post, letterhead and business card</figcaption></figure><ul></ul><a class="cta" href="#quote">Request a quote ↗</a></dialog>
`
export function mountPearl(root,requestQuote){
 const controller=new AbortController()
 const {signal}=controller
 root.addEventListener('click',e=>{
   const target=e.target.closest('[data-quote]')
   if(!target)return
   e.preventDefault()
   if(info.open)info.close()
   requestQuote(['Healthcare','ICT','Energy','Industrial & General Supply','Commercial Printing','Facilities'][target.dataset.quote]||'Healthcare')
 },{signal})

const q=s=>root.querySelector(s),hero=q('#hero'),modal=q('dialog'),track=q('.track'),play=q('#play')
const info=q('#info'),menu=q('details')
document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false},{signal})
info.querySelector('button').onclick=()=>info.close()
const icons=[
'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
'M4 4h16v12H4ZM4 16l-2 4h20l-2-4M10 17.8h4',
'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4',
'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6ZM17 11h1',
'M4 21V3h12v18M16 9h5v12H2M8 7h1m3 0h1m-5 4h1m3 0h1M8 21v-6h4v6']

const cards=[],scenes=[]
data.forEach(([title,file,line,accent,body,list,alt],i)=>{
 const el=root.querySelectorAll('.scene')[i]
 scenes.push(el)
 const b=document.createElement('button')
 b.className='card'
 b.setAttribute('aria-haspopup','dialog')
 const glyph=kind=>`<svg class="${kind}" viewBox="0 0 24 24"><path d="${icons[i]}"/></svg>`
 b.innerHTML=`<span class="glyph" aria-hidden="true">${glyph('base')}${glyph('ink')}</span><span>${title}</span><span class="sub">${list}</span><span class="go" aria-hidden="true">↗</span>`
 b.onclick=()=>{
   show(i)
   q('#title').textContent=title
   q('#info p').textContent=body
   info.classList.toggle('creative',file==='printing-pearl')
   const offerings=file==='printing-pearl'?['Graphic design — flyers, posters and digital artwork','Corporate branding — logos, brand guidelines and stationery','Social media management — content calendars, captions, scheduling and reporting','Commercial printing — business cards, brochures, signs and banners']:list.split(' · ')
   q('#info ul').innerHTML=offerings.map(x=>'<li>'+x+'</li>').join('')
   q('#info a').dataset.quote=String(i)
   info.showModal();info.scrollTop=0
 }
 track.append(b);cards.push(b)
})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let index=0,paused=reduce.matches,elapsed=0,last=performance.now(),touch=null
function show(n){
 index=(n+data.length)%data.length;elapsed=0
 scenes.forEach((s,i)=>{s.inert=i!==index;s.classList.toggle('active',i===index);cards[i].setAttribute('aria-pressed',i===index)})
 q('#count').textContent='0'+(index+1)+'  /  0'+data.length
 track.style.setProperty('--progress',paused?1:0)
}
function mode(p){paused=p;if(p&&!elapsed)track.style.setProperty('--progress',1);play.textContent=p?'▶':'Ⅱ';play.setAttribute('aria-label',p?'Play slideshow':'Pause slideshow')}
const controls=q('.tools').children
controls[0].onclick=()=>show(index-1);play.onclick=()=>mode(!paused);controls[2].onclick=()=>show(index+1)
controls[3].onclick=()=>{const img=scenes[index].querySelector('img');q('dialog img').src=img.src;q('dialog img').alt=img.alt;modal.showModal()}
q('dialog button').onclick=()=>modal.close()
let startPoint
hero.onpointerdown=e=>{startPoint=[e.clientX,e.clientY]}
hero.onclick=e=>{
 if(e.target.closest('a,button,.tools')||!startPoint)return
 if(Math.hypot(e.clientX-startPoint[0],e.clientY-startPoint[1])<9)mode(!paused)
}
hero.onpointermove=e=>{
 if(e.pointerType!=='mouse'||reduce.matches)return
 const r=hero.getBoundingClientRect()
 hero.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*14+'px')
 hero.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*12+'px')
}
hero.onpointerleave=()=>{hero.style.removeProperty('--x');hero.style.removeProperty('--y')}
hero.ontouchstart=e=>{touch=e.touches.length===1&&!e.target.closest('a,button')?e.touches[0]:null}
hero.ontouchend=e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch.clientX;if(Math.abs(dx)>Math.max(48,Math.abs(t.clientY-touch.clientY)))show(index-Math.sign(dx));touch=null}
hero.ontouchcancel=()=>touch=null
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu.open=false;if(!document.querySelector("dialog[open]")&&!info.open&&!modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(index+(e.key==='ArrowLeft'?-1:1))},{signal})
reduce.onchange=()=>mode(reduce.matches)
mode(paused);show(0)
function route(){
 const hash=location.hash
 if(hash==='#services'||hash==='#home')window.scrollTo(0,0)
 else if(hash==='#about'||hash==='#contact')q(hash).scrollIntoView()
}
window.addEventListener('hashchange',route,{signal})
route()
const timer=setInterval(()=>{
 const now=performance.now(),dt=Math.min(150,now-last);last=now
 if(paused||document.querySelector('.rh-quote-dialog[open]')||document.hidden||modal.open||info.open||menu.open||touch||hero.querySelector('.actions:focus-visible,.actions a:focus-visible')||(matchMedia('(hover:hover)').matches&&hero.querySelector('.actions:hover')))return
 elapsed+=dt
 if(elapsed>=7500)show(index+1)
 track.style.setProperty('--progress',elapsed/7500)
},50)

 return ()=>{controller.abort();clearInterval(timer);reduce.onchange=null;track.replaceChildren()}
}
