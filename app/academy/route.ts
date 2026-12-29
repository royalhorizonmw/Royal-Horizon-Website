import { readFile } from 'node:fs/promises'
import path from 'node:path'

export async function GET() {
  const template = await readFile(path.join(process.cwd(),'app/academy/index.html'), 'utf8')
  return new Response(template, {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})
}
