import { readFile } from 'node:fs/promises'
import path from 'node:path'

export async function GET() {
  const template = await readFile(path.join(process.cwd(),'app/academy/index.html'), 'utf8')
  const local = process.env.NODE_ENV === 'development' && process.env.ACADEMY_LOCAL === '1'
  return new Response(template.replace('data-mode="preview"', local ? 'data-mode="local"' : 'data-mode="preview"'), {
    headers: {'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex', 'Cache-Control':'no-store'}
  })
}
