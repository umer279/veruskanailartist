import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getSiteUrl } from './env.js'

const ALLOWED_METHODS = 'GET, POST, OPTIONS'

export function setCorsHeaders(req: VercelRequest, res: VercelResponse): void {
  const origin = req.headers.origin
  const siteUrl = getSiteUrl()
  const allowed = [siteUrl, 'http://localhost:5173', 'http://localhost:3000']

  if (origin && allowed.some((a) => origin === a || origin.startsWith(a))) {
    res.setHeader('Access-Control-Allow-Origin', origin)
  }
  res.setHeader('Access-Control-Allow-Methods', ALLOWED_METHODS)
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

export function handleOptions(req: VercelRequest, res: VercelResponse): boolean {
  setCorsHeaders(req, res)
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return true
  }
  return false
}
