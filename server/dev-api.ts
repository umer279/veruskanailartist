/**
 * Local API server for development (no Vercel login required).
 * Vite proxies /api/* to this server on port 3000.
 */
import 'dotenv/config'
import http from 'node:http'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { VercelRequest, VercelResponse } from '@vercel/node'
import availabilityHandler from '../api/availability.js'
import bookingsHandler from '../api/bookings.js'
import checkoutHandler from '../api/checkout.js'

const PORT = Number(process.env.API_PORT ?? 3000)

const routes: Record<string, (req: VercelRequest, res: VercelResponse) => Promise<unknown>> = {
  '/api/availability': availabilityHandler,
  '/api/bookings': bookingsHandler,
  '/api/checkout': checkoutHandler,
}

async function readBody(req: IncomingMessage): Promise<unknown> {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    return undefined
  }
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(chunk as Buffer)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  if (!raw) return undefined
  try {
    return JSON.parse(raw) as unknown
  } catch {
    return undefined
  }
}

function toVercelResponse(res: ServerResponse): VercelResponse {
  let statusCode = 200
  const vercelRes = {
    status(code: number) {
      statusCode = code
      return vercelRes
    },
    setHeader(name: string, value: string | number | string[]) {
      res.setHeader(name, value)
      return vercelRes
    },
    json(body: unknown) {
      if (!res.headersSent) {
        res.statusCode = statusCode
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
      }
      res.end(JSON.stringify(body))
    },
    end(data?: string) {
      if (!res.headersSent) res.statusCode = statusCode
      res.end(data)
    },
  }
  return vercelRes as VercelResponse
}

function toVercelRequest(
  req: IncomingMessage,
  url: URL,
  body: unknown,
): VercelRequest {
  const query: Record<string, string | string[]> = {}
  url.searchParams.forEach((value, key) => {
    const existing = query[key]
    if (existing === undefined) query[key] = value
    else if (Array.isArray(existing)) existing.push(value)
    else query[key] = [existing, value]
  })

  return {
    method: req.method ?? 'GET',
    headers: req.headers,
    query,
    body,
  } as VercelRequest
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://127.0.0.1:${PORT}`)
  const pathname = url.pathname
  const handler = routes[pathname]

  if (!handler) {
    res.statusCode = 404
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Not found', path: pathname }))
    return
  }

  try {
    const body = await readBody(req)
    await handler(toVercelRequest(req, url, body), toVercelResponse(res))
  } catch (err) {
    console.error('[dev-api]', pathname, err)
    if (!res.headersSent) {
      res.statusCode = 500
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'Internal server error' }))
    }
  }
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[dev-api] Prenotazioni API → http://127.0.0.1:${PORT}/api`)
})
