// Only used on Vercel: passes /api requests on to the backend project. Website and API must share one address,
// because the browser only sends the sign-in cookie to its own site. Elsewhere the backend serves the website itself.

const PASSED_ON = ['accept', 'authorization', 'content-type', 'cookie', 'user-agent']

const failure = (status, code, message) => Response.json({ error: { code, message } }, { status, headers: { 'Cache-Control': 'no-store' } })

async function handle(request) {
  const { BACKEND_URL, PROXY_SECRET } = process.env
  if (!BACKEND_URL || !PROXY_SECRET) {
    console.error('[proxy] BACKEND_URL and PROXY_SECRET must be set')
    return failure(500, 'NOT_CONFIGURED', 'The website is not set up correctly.')
  }

  const headers = new Headers()
  for (const name of PASSED_ON) {
    if (request.headers.has(name)) headers.set(name, request.headers.get(name))
  }
  // Vercel writes this header itself, so a visitor cannot choose the address the rate limits see.
  headers.set('x-client-ip', (request.headers.get('x-forwarded-for') || '').split(',')[0].trim())
  headers.set('x-proxy-secret', PROXY_SECRET)

  const { pathname, search } = new URL(request.url)
  try {
    const answer = await fetch(BACKEND_URL.replace(/\/+$/, '') + pathname + search, {
      method: request.method,
      headers,
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.arrayBuffer(),
      redirect: 'manual',
      signal: AbortSignal.timeout(55000),
    })
    const answerHeaders = new Headers(answer.headers)
    // fetch has already unpacked the body
    for (const name of ['content-encoding', 'content-length', 'transfer-encoding', 'connection']) answerHeaders.delete(name)
    return new Response(answer.body, { status: answer.status, headers: answerHeaders })
  } catch (error) {
    console.error(`[proxy] ${request.method} ${pathname}: ${error.message}`)
    return failure(502, 'BACKEND_UNREACHABLE', 'The server did not answer. Please try again.')
  }
}

export default { fetch: handle }
