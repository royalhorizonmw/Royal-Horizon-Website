import { createHmac } from "node:crypto";

export async function POST(request: Request) {
  const key = process.env.RFQ_INTAKE_SECRET;
  if (process.env.RFQ_INTAKE_ENABLED !== "true" || !key || key.length < 32)
    return new Response(null, { status: 404 });
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      !request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 403 });
  const length = Number(request.headers.get("content-length"));
  if (!length || length > 24000) return new Response(null, {status:413});
  const body = await request.json().catch(() => null);
  if (!body || body.consent !== true || body.website ||
      !["name","email","phone","requirements","division"].every(k => typeof body[k] === "string" && body[k].trim()))
    return new Response(null, {status:400});
  const {name,email,phone,requirements,division} = body;
  const raw = JSON.stringify({name,email,phone,requirements,division,consent:true});
  const time = String(Date.now());
  const mac = createHmac("sha256",key).update(time+"."+raw).digest("hex");
  const base = process.env.RFQ_OS_ORIGIN;
  if (!base || !/^https:\/\/[a-z0-9.-]+$/i.test(base) ||
      (process.env.VERCEL_ENV !== "production" && new URL(base).hostname === "app.royalhorizonmw.com"))
    return new Response(null, {status:503});
  const result = await fetch(base + "/api/website-rfq",{
    method:"POST", headers:{"Content-Type":"application/json","x-rfq-time":time,"x-rfq-signature":mac},
    body:raw, cache:"no-store", redirect:"error", signal:AbortSignal.timeout(8000)
  }).catch(()=>null);
  return new Response(null,{status:result?.status===204?204:503});
}
