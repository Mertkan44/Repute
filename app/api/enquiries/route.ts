import { createHash } from 'node:crypto'
import { head, put } from '@vercel/blob'
import { parseEnquiry } from '@/lib/enquiry'
import { readJson } from '@/lib/request'

export const preferredRegion = 'fra1'

// Bound bursts per instance without writing addresses to the enquiry or event log.
const bursts = new Map<string, number>()
let windowEnd = 0
function limited(request: Request) {
  if (Date.now() >= windowEnd) {
    bursts.clear()
    windowEnd = Date.now() + 60_000
  }
  const key = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'local'
  const count = (bursts.get(key) ?? 0) + 1
  if (bursts.size >= 5000 && !bursts.has(key)) return true
  bursts.set(key, count)
  return count > 6
}

export async function POST(request: Request) {
  const body = await readJson(request, 16_384)
  const enquiry = body && parseEnquiry(body)
  if (!enquiry || typeof body?.requestId !== 'string' || !/^[a-f0-9-]{36}$/i.test(body.requestId)) {
    return Response.json({ ok: false }, { status: 400 })
  }
  if (limited(request)) return Response.json({ ok: false }, { status: 429 })
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
    return Response.json({ ok: false }, { status: 503 })
  }

  // A retry of the same submission has the same private path, even after a lost response.
  const id = createHash('sha256').update(body.requestId + JSON.stringify(enquiry)).digest('hex')
  const path = 'enquiries/' + id + '.json'
  const record = { ...enquiry, receivedAt: new Date().toISOString() }
  try {
    await put(path, JSON.stringify(record), {
      access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: false,
    })
  } catch {
    const existing = await head(path).catch(() => null)
    if (existing?.pathname === path) return Response.json({ ok: true, id })
    console.error('enquiry_storage_failed')
    return Response.json({ ok: false }, { status: 503 })
  }
  console.info({ event: 'enquiry_saved', lang: enquiry.lang })
  return Response.json({ ok: true, id }, { status: 201 })
}
