import { createHash, createHmac, randomBytes } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

const providers=['google','apple']
const origin='https://www.royalhorizonmw.com'
const callback=origin+'/academy/auth'
const options={path:'/academy',secure:true,httpOnly:true,sameSite:'lax' as const}
const noStore={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'}
const base=process.env.ACADEMY_AUTH_URL||''
const apikey=process.env.ACADEMY_AUTH_PUBLISHABLE_KEY||''
const secret=process.env.ACADEMY_IDENTITY_SECRET||''
const configured=/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(base)&&!!apikey&&secret.length>=32
async function available():Promise<string[]>{
 if(!configured)return []
 try{
  const res=await fetch(base+'/auth/v1/settings',{headers:{apikey},cache:'no-store',signal:AbortSignal.timeout(4000)})
  if(!res.ok)return []
  const settings=await res.json()
  return providers.filter(p=>settings.external?.[p]===true)
 }catch{return []}
}

export async function GET(req:NextRequest){
 const q=req.nextUrl.searchParams
 if(q.has('options'))return NextResponse.json(await available(),{headers:noStore})
 const finish=(result:string)=>{
   const res=NextResponse.redirect(origin+'/academy?access='+result,{headers:noStore})
   res.cookies.set('rh_pkce','',{...options,maxAge:0})
   return res
 }
 if(!configured||req.headers.get('host')!==new URL(origin).host)return finish('unavailable')
 const provider=q.get('provider')
 if(provider){
   if(!(await available()).includes(provider))return finish('unavailable')
   const verifier=randomBytes(48).toString('base64url')
   const url=new URL(base+'/auth/v1/authorize')
   url.search=new URLSearchParams({provider,redirect_to:callback,code_challenge_method:'s256',code_challenge:createHash('sha256').update(verifier).digest('base64url')}).toString()
   const res=NextResponse.redirect(url,{headers:noStore})
   res.cookies.set('rh_pkce',verifier,{...options,maxAge:600})
   return res
 }
 const verifier=req.cookies.get('rh_pkce')?.value
 const code=q.get('code')
 if(!verifier||!code||code.length>512)return finish('cancelled')
 try{
   const token=await fetch(base+'/auth/v1/token?grant_type=pkce',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({auth_code:code,code_verifier:verifier}),cache:'no-store',signal:AbortSignal.timeout(9000)})
   if(!token.ok)return finish('cancelled')
   const {user}=await token.json()
   if(!user?.id||!user.email_confirmed_at||!providers.includes(user.app_metadata?.provider))return finish('cancelled')
   // Use the authenticated account ID, never an address typed into a form.
   const session=createHmac('sha256',secret).update(base+'|'+user.id).digest('hex')
   const res=finish('ok')
   res.cookies.set('rh_learner',session,{...options,maxAge:7776000})
   return res
 }catch{return finish('cancelled')}
}
