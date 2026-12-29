const $=s=>document.querySelector(s)
const topics=['Study design','Statistical analysis','Research reporting']
const intro=['Plan recruitment, define outcomes and choose a sampling approach for your research question.','Turn raw study records into a documented dataset, analysis plan and reproducible results.','Prepare readable charts, tables and methods for a manuscript or a programme briefing.']
const courses=[
 ['Data analysis with R','Beginner','Summarise a dataset while keeping missing observations visible.','Start with four fictional follow-up times in days. In R, run days <- c(2, 4, NA, 9). The NA marks an unknown time. Replacing it with zero would add a measurement nobody made.','Run sum(!is.na(days)) to count the three recorded times. Then run mean(days, na.rm = TRUE). The recorded times sum to 15, so the mean is 5 days. Report one missing value alongside that estimate.','Which summary matches this sample?',['3.75 days across four observations','5 days across three recorded observations','5 days across four recorded observations']],
 ['Study design essentials','Beginner','Choose a design that fits the research question.','Imagine a team wants to compare past travel patterns in people with and without a particular outcome. It recruits people based on whether the outcome occurred. This is a case-control design.','The team selects 30 cases and 60 controls from the same source population. The proportion of cases is fixed by recruitment. It cannot tell you the frequency of the outcome in the population.','What determined entry into the two groups?',['Outcome status','Travel distance','A randomised assignment']],
 ['Data visualisation','Intermediate','Compare groups with different sample sizes.','Two fictional sites report completed interviews. Site A completed 40 out of 50 planned interviews. Site B completed 60 out of 100. Counts tell us about workload. Rates tell us how close each team came to its target.','Divide completed interviews by planned interviews. A reached 80% and B reached 60%. Plot both bars from zero on the same percentage scale and include each denominator in the label.','Which site reached a higher share of its target?',['Site B','Both reached the same share','Site A']]]
const action=(id,title)=>'<button data-action="'+id+'">'+title+' <span>↗</span></button>'
$('#courses').innerHTML=courses.map(([title,level],i)=>`<button class="course" data-action="course${i}"><canvas aria-hidden="true"></canvas><small>${level} · 2 lessons + quiz</small><b>${title}<span>↗</span></b><div class="desc">${courses[i][2]}</div><div class="start">View course →</div></button>`).join('')
$('#offers').innerHTML=topics.map((title,i)=>`<article><h3>${title}</h3><p>${intro[i]}</p><button class="link" data-action="consult${i}">Discuss a project ↗</button></article>`).join('')
function draw(canvas,i){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d
 const c=canvas.getContext('2d');c.scale(d,d)
 const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x*w,y*h,r,0,7);c.fill()}
 const line=(x,y,a,b,color)=>{c.strokeStyle=color;c.beginPath();c.moveTo(x*w,y*h);c.lineTo(a*w,b*h);c.stroke()}
 if(i>=0){
 const ink=['#006e66','#995020','#534d97'][i]
 c.fillStyle=['#c9eee6','#ffe3be','#e0def9'][i];c.fillRect(0,0,w,h)
 for(let k=0;k<19;k++)line(k/18,0,k/18,1,ink+'16')
 for(let k=0;k<9;k++)line(0,k/8,1,k/8,ink+'16')
 for(let k=0;k<120;k++){
 let x=k/120
 if(!i){dot(x,.9-.8*x+.19*Math.sin(k*33)+.08*Math.cos(k*8),2+k%3,ink+'aa');line(0,.9,1,.1,ink)}
 if(i===1&&k<24){c.fillStyle=ink+'ab';c.fillRect(k*w/24,h*(1-.89*Math.exp(-((k-12)**2)/38)),w/29,h)}
 if(i===2)for(let j=0;j<13;j++)dot(x,.48+.32*Math.sin(x*7+j*.14)+.025*(j-6),1.6,ink)
 }
 c.fillStyle=ink;c.font='bold 12px Arial';c.fillText('MODULE  0'+(i+1),18,25);return
 }
 const G=c.createLinearGradient(0,0,w,0);G.addColorStop(0,'#00666600');G.addColorStop(.22,'#00666618');G.addColorStop(1,'#00666614')
 for(let x=.1;x<1;x+=.085)line(x,.09,x,.91,'#0066660e')
 for(let y=.15;y<.92;y+=.115)line(0,y,1,y,G)
 const curve=(x,z)=>.55+.31*(z-.5)+.12*Math.sin(8*x+z*4)-.36*Math.exp(-((x-.61-z*.17)**2)/.026)*Math.sin(1.1+z*2.3)+.07*Math.cos(13*x-3*z)
 for(let j=0;j<68;j++){
 let z=j/67
 for(let k=0;k<139;k++){
 let x=k/138,y=.12+.83*curve(x,z)
 c.globalAlpha=Math.min(1,Math.max(0,(x-.07)*5))*(.38+.59*z)
 dot(x,y,Math.max(.84,w/410)*(.66+.52*z),z>.62?'#0b4057':z>.38?'#007976':'#06a994')
 }}
 c.globalAlpha=1
 for(const [x,z] of [[.29,.71],[.59,.32],[.83,.76]]){
 let y=.12+.83*curve(x,z);c.setLineDash([3,5]);line(x,.1,x,.9,'#15666966');c.setLineDash([])
 dot(x,y,10,'#00867c33');dot(x,y,6,'white');dot(x,y,4,'#007c72')
 }
}
const redraw=()=>{draw($('#wave'),-1);document.querySelectorAll('.course canvas').forEach(draw)}
redraw();window.addEventListener('resize',redraw)
const dialog=$('dialog'),panel=$('#panel'),alertBox=$('[role=alert]')
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let mine=[],admin=''
async function api(data){

 const res=await fetch('/academy/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const result=await res.json()
 if(!res.ok)throw Error(result.error||'Please try again.')
 return result
}
function show(title,html,label='Royal Horizon Academy'){
 dialog.className=''
 panel.innerHTML='<div class="label">'+label+'</div><h2 id="title">'+title+'</h2>'+html
 alertBox.textContent=''
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
dialog.onclose=()=>{admin='';panel.innerHTML=''}
$('.close').onclick=()=>dialog.close()
function feature(i){
 const c=courses[i]
 return `<section class="feature"><canvas aria-hidden="true"></canvas><div><small>${c[1]} · Self-paced</small><h3>${c[0]}</h3><p>${c[2]}</p></div></section>`
}
function art(i){
 dialog.className='wide'
 draw($('.feature canvas'),i)
}
function form(i,course){
 const topic=course?courses[i][0]:'Discuss a project'
 show(course?'Course registration':topic,`<div class="enrol">${course?feature(i):''}<form>
 ${course?'<h3>Your details</h3>':'<label>Service<select name="topic">'+topics.map((t,j)=>'<option '+(i===j?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'}
 <label>Full name<input name="name" required maxlength="90" autocomplete="name" placeholder="First and last name"></label>
 <label>Email address<input name="email" type="email" required maxlength="190" autocomplete="email" placeholder="you@example.com"></label>
 ${course?'':'<label>What would you like help with?<textarea rows="4" required name="note" maxlength="1000" placeholder="Project goals and timeline"></textarea></label>'}
 <small>Royal Horizon stores your details for ${course?'training and progress tracking':'project follow-up'}. Leave out patient information. <a class="link" href="/privacy" target="_blank">Privacy policy ↗</a></small>
 <button>${course?'Enrol in course →':'Submit enquiry →'}</button>
 ${course?'<button type="button" class="link" data-action="restore">Use a learning code</button>':''}</form></div>`,course?'Royal Horizon Academy':'Royal Horizon Consulting')
 if(course)art(i)
 $('form').onsubmit=submit(async data=>{
 const result=await api({op:'register',kind:course?'Course':'Consultation',topic:String(i),note:'',...data})
 if(course){
 mine=result.courses
 const r=mine.find(x=>x.topic===String(i))
 show('You’re enrolled',`<h3>${topic}</h3><p>Save your private learning code to resume on another device. Anyone with the code can access your courses.</p><label>Learning code<input readonly value="${result.code}"></label><button class="link" data-action="copy">Copy code</button><hr>${action('open'+r.id,r.progress?'Continue course':'Start first lesson')}`,'Registration complete')
 }else show('Enquiry received','<p>Your project details are in Royal Horizon’s consultancy inbox.</p>','Consulting')
 })
}
function submit(handler){return async e=>{
 e.preventDefault()
 const btn=e.target.querySelector('button')
 btn.disabled=true
 try{await handler(Object.fromEntries(new FormData(e.target)))}catch(err){alertBox.textContent=err.message}finally{btn.disabled=false}
}}
function lesson(r){
 const c=courses[r.topic],step=r.progress
 show(c[0],`<progress value="${step}" max="3"></progress><small>${step} of 3 steps completed</small>`+
 (step===3?'<h3>Course complete</h3><p>Quiz passed · 1 of 1 correct</p><p>'+c[3]+'</p><p>'+c[4]+'</p>':
 step<2?'<h3>'+['The question','Worked example'][step]+'</h3><p>'+escapeText(c[3+step])+'</p><form><button>Complete lesson and continue →</button></form>':
 '<p>'+c[4]+'</p><form><strong>'+c[5]+'</strong>'+c[6].map((a,i)=>'<label><input type="radio" required name="answer" value="'+i+'">'+a+'</label>').join('')+'<button>Check answer</button></form>')+'<br><button data-action="mine" class="link">← My learning</button>')
 if(step<3)$('form').onsubmit=submit(async data=>{
 mine=await api({op:'learn',step,row:r.id,answer:Number(data.answer)})
 lesson(mine.find(x=>x.id===r.id))
 })
}
async function learning(){
 mine=await api({op:'mine'})
 const done=mine.filter(x=>x.progress===3).length
 show('My learning',`<div class="stats"><div><strong>${mine.length}</strong>Enrolled</div><div><strong>${mine.length-done}</strong>In progress</div><div><strong>${done}</strong>Completed</div></div>
 ${mine.length?mine.map(r=>`<article class="unit"><canvas aria-hidden="true"></canvas><div><b>${courses[r.topic][0]}</b><small>${['The question','Worked example','Knowledge check','Quiz passed'][r.progress]} · ${r.progress} of 3</small><progress value="${r.progress}" max="3"></progress></div>${action('open'+r.id,r.progress===3?'Review':'Continue')}</article>`).join(''):'<h3>Start a course</h3><p>Choose a course below or enter your private learning code to resume on this device.</p>'}
 <div class="actions">${action('browse','Browse courses')}<button class="link" data-action="restore">Use learning code</button>${mine.length?'<button class="link" data-action="signout">Sign out</button>':''}</div>`)
 dialog.className='wide'
 panel.querySelectorAll('canvas').forEach((el,n)=>draw(el,Number(mine[n].topic)))
}
async function dashboard(change={}){
 const {rows,manager,staff,issued}=await api({op:'admin',admin,...change})
 if(!admin||!dialog.open)return
 const count=rows.filter(r=>r.kind==='Course').length
 show(manager?'Academy management':'Trainer workspace',`
 <div class="stats"><div><strong>${count}</strong>Enrolments</div><div><strong>${rows.filter(r=>r.progress===3).length}</strong>Completed</div><div><strong>${manager?rows.length-count:rows.filter(r=>r.status==='Attended').length}</strong>${manager?'Enquiries':'Attended'}</div></div>
 ${manager?`<details ${change.op?'open':''}><summary>Manage trainers (${staff.length})</summary>
 <p>Trainers can view all course registrations and update attendance. Keep keys private.</p>
 ${issued?'<label>New trainer key · Copy now, shown once<input readonly value="'+issued+'"></label><button class="link" data-action="copy">Copy code</button>':''}
 ${staff.map(x=>'<div class="row"><b>'+escapeText(x.name)+'</b><button class="link" data-action="revoke'+x.id+'">Revoke access</button></div>').join('')}
 <form><label>New trainer name<input name="name" maxlength="90" required></label><button>Issue trainer key</button></form></details>`:''}
 <label>Find a record<input type="search" placeholder="Name, email or course"></label>
 `+rows.map(r=>{
 const course=r.kind==='Course'
 const choices=course?['Registered','Attended','Absent']:['New','Contacted','Closed']
 return `<article class="record"><div><small>${new Date(r.created).toLocaleDateString('en-GB')} · ${r.kind}</small><strong>${course?courses[r.topic][0]:escapeText(r.topic)}</strong><div>${escapeText(r.name)} · ${escapeText(r.email)}</div><div>${course?r.progress+' / 3 steps complete':escapeText(r.note)}</div></div><label>${course?'Attendance':'Follow-up'}<select data-row="${r.id}">${choices.map(x=>'<option '+(r.status===x?'selected':'')+'>'+x+'</option>').join('')}</select></label></article>`
 }).join('')+'<button data-action="refresh">Refresh list</button>','Royal Horizon · Private')
 dialog.className='wide'
 if(manager)$('form').onsubmit=submit(data=>dashboard({op:'issue',name:data.name}))
 $('input[type=search]').oninput=e=>panel.querySelectorAll('article').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(e.target.value.toLowerCase()))
 panel.querySelectorAll('select').forEach(s=>s.onchange=async()=>{try{await dashboard({row:Number(s.dataset.row),status:s.value})}catch(e){alertBox.textContent=e.message;s.value=rows.find(x=>x.id===Number(s.dataset.row)).status}})
}
document.addEventListener('click',async e=>{
 const nav=$('nav')
 if(e.target.closest('#menu')){$('#menu').setAttribute('aria-expanded',nav.classList.toggle('show'));return}
 nav.classList.remove('show');$('#menu').setAttribute('aria-expanded','false')
 const a=e.target.closest('[data-action]')?.dataset.action
 if(!a)return
 try{
 if(a.startsWith('consult'))form(Number(a.slice(7)),false)
 if(a.startsWith('course'))form(Number(a.slice(6)),true)
 if(a==='mine')await learning()
 if(a==='copy'){
 const input=panel.querySelector('input[readonly]')
 input.select()
 try{await navigator.clipboard.writeText(input.value);e.target.textContent='Copied ✓'}catch{alertBox.textContent='Select and copy your code.'}
 }
 if(a==='restore'){
 show('Resume learning','<form><label>Private learning code<input type="password" required name="code" autocomplete="off"></label><small>This switches the courses shown on this device. Save your current code before switching.</small><button>Open my courses</button></form>')
 $('form').onsubmit=submit(async data=>{await api({op:'restore',code:data.code.trim()});await learning()})
 }
 if(a==='signout'&&confirm('Do you have your learning code saved? You need it to sign back in.')){await api({op:'signout'});mine=[];dialog.close()}
 if(a.startsWith('revoke')&&confirm('Revoke this trainer’s access?'))await dashboard({op:'revoke',row:Number(a.slice(6))})
 if(a==='browse'){dialog.close();location.hash='training'}
 if(a.startsWith('open'))lesson(mine.find(r=>r.id===Number(a.slice(4))))
 if(a==='admin'){
 show('Trainer access','<form><label>Trainer or owner key<input required type="password" name="key"></label><button>Open workspace</button></form>','Royal Horizon · Private')
 $('form').onsubmit=submit(async data=>{admin=data.key.trim();await dashboard()})
 }
 if(a==='refresh')await dashboard()
 }catch(err){show('Unable to load','<p>'+escapeText(err.message)+'</p>')}
})
function active(){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash===(location.hash||'#home')))}
window.onhashchange=active;active()
