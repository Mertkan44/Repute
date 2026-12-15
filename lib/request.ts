export async function readJson(request: Request, maxSize: number): Promise<Record<string, unknown> | null> {
  // Next.js can use an internal loopback name for request.url behind a proxy.
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  const local = host && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)
  if (!host || (origin !== 'https://' + host && !(local && origin === 'http://' + host)) ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json' ||
      Number(request.headers.get('content-length')) > maxSize || !request.body) return null

  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let text = ''
  let size = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > maxSize) {
        await reader.cancel()
        return null
      }
      text += decoder.decode(value, { stream: true })
    }
    const body = JSON.parse(text + decoder.decode())
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null
  } catch {
    return null
  }
}
