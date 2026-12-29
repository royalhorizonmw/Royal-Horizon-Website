// Developer preview only. Never forward production requests to loopback.
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== 'development' || process.env.ACADEMY_LOCAL !== '1')
    return new Response(null, {status:404})
  const origin = request.headers.get('origin')
  if (!origin || !['http://127.0.0.1:4198','http://localhost:4198'].includes(origin) ||
      new URL(origin).host !== request.headers.get('host') ||
      request.headers.get('content-type') !== 'application/json') return new Response(null,{status:403})
  const cookie = request.headers.get('cookie')?.match(/(?:^|; )at_session=[a-f0-9]{48}/)?.[0].trim().replace(/^; /,'') || ''
  const response = await fetch('http://127.0.0.1:4196/api', {
    method:'POST', headers:{'Content-Type':'application/json',origin:'http://127.0.0.1:4196', cookie},
    body:await request.text(), cache:'no-store'
  })
  const headers = new Headers({'Cache-Control':'no-store','Content-Type':'application/json'})
  const session = response.headers.get('set-cookie')
  if(session) headers.set('Set-Cookie',session)
  return new Response(response.body,{status:response.status,headers})
}
