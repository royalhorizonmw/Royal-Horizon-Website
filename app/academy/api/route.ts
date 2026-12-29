import {createHash,randomBytes} from 'node:crypto'
import {NextRequest,NextResponse} from 'next/server'

const hash=(s:string)=>createHash('sha256').update(s).digest('hex')
const token=()=>randomBytes(32).toString('hex')
const valid=(s:unknown):s is string=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
const error=(message:string,status=400)=>reply({error:message},status)
const limits=new Map<string,{until:number,hits:number}>()
export async function POST(request:NextRequest){
 const gate=process.env.ACADEMY_GATE
 const origin=request.headers.get('origin')
 const local=process.env.NODE_ENV==='development'
 if(!gate)return error('The academy is temporarily unavailable.',503)
 if(!origin||origin!==(local?'http://':'https://')+request.headers.get('host')||
    request.headers.get('content-type')!=='application/json')return error('Invalid request.',403)
 if(Number(request.headers.get('content-length'))>8192)return error('Request too large.',413)
 const now=Date.now()
 const ip=request.headers.get('x-vercel-forwarded-for')||request.headers.get('x-real-ip')||'local'
 for(const [id,v] of limits)if(v.until<now)limits.delete(id)
 const rate=limits.get(ip)||{until:now+60000,hits:0}
 limits.set(ip,rate)
 if(++rate.hits>90)return error('Please wait a minute and try again.',429)
 const data=await request.json().catch(()=>null)
 if(!data||typeof data!=='object'||JSON.stringify(data).length>6000)return error('Check your details.')
 const {op,row,topic,kind,step,answer,status}=data
 const name=typeof data.name==='string'?data.name.trim():''
 const email=typeof data.email==='string'?data.email.trim():''
 const note=typeof data.note==='string'?data.note.trim():''
 const cookie=request.cookies.get('rh_learner')?.value
 let session=valid(cookie)?cookie:token()
 let issued:string|undefined
 const payload:Record<string,unknown>={op}
 if(op==='register'){
   if(!name||name.length>90||email.length>190||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||email.length<5||
     !(kind==='Course'?['0','1','2'].includes(topic):kind==='Consultation'&&['Study design','Statistical analysis','Research reporting'].includes(topic)&&note&&note.length<=1000))
      return error('Check the registration details.')
   Object.assign(payload,{name,email,kind,topic,note:kind==='Course'?'':note})
 }else if(op==='learn'){
   if(!Number.isSafeInteger(row)||![0,1,2].includes(step)||(step===2&&![0,1,2].includes(answer)))return error('Select an answer.')
   Object.assign(payload,{row,step,answer})
 }else if(['admin','issue','revoke'].includes(op)){
   if(!valid(data.admin))return error('Enter a valid trainer key.',403)
   payload.credential=hash(data.admin)
   if(op==='issue'){
     if(!name||name.length>90)return error('Enter the trainer’s name.')
     issued=token()
     Object.assign(payload,{name,issued:hash(issued)})
   }else if(row!==undefined||op==='revoke'){
     if(!Number.isSafeInteger(row)||typeof status!=='string'&&op==='admin')return error('Invalid record.')
     Object.assign(payload,{row,status})
   }
 }else if(op==='restore'){
   if(!valid(data.code))return error('Check your learning code.')
   session=data.code
   payload.op='mine'
 }else if(op==='signout'){
   const res=reply([])
   res.cookies.set('rh_learner','',{path:'/academy',maxAge:0})
   return res
 }else if(op!=='mine')return error('Invalid action.')
 payload.learner=hash('student:'+session)
 try{
   const response=await fetch('https://icwnsrmklkiqozpafuvi.supabase.co/rest/v1/rpc/rh_academy_v1',{
     method:'POST',headers:{apikey:'sb_publishable_VcWzwNAuJd21LtQwqX3wNg_wN8y4U6z','Content-Type':'application/json'},
     body:JSON.stringify({gate_key:gate,payload}),cache:'no-store',signal:AbortSignal.timeout(10000)})
   if(!response.ok)throw Error()
   const result=await response.json()
   if(result.error)return error(result.error)
   if(op==='restore'&&!result.length)return error('No courses found for this code.')
   const enrolled=op==='register'&&kind==='Course'
   const res=reply(issued?{...result,issued}:enrolled?{courses:result,code:session}:result)
   if(enrolled||op==='restore')res.cookies.set('rh_learner',session,{path:'/academy',httpOnly:true,sameSite:'lax',secure:!local,maxAge:7776000})
   return res
 }catch{return error('Connection unavailable. Please retry shortly.',503)}
}
