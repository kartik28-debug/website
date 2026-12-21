import crypto from 'node:crypto'

export const SESSION_COOKIE_NAME = 'nk_admin_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 12 // 12 hours

function getSecret() {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 16) {
    throw new Error('SESSION_SECRET environment variable must be configured with at least 16 characters.')
  }
  return secret
}

export function signSessionToken(payload) {
  const data = {
    ...payload,
    exp: Date.now() + SESSION_TTL_MS,
  }
  const encoded = Buffer.from(JSON.stringify(data), 'utf8').toString('base64url')
  const sig = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url')
  return `${encoded}.${sig}`
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [encoded, sig] = parts
  const expected = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url')
  const sigBuf = Buffer.from(sig, 'utf8')
  const expBuf = Buffer.from(expected, 'utf8')
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'))
    if (!payload.exp || Date.now() > payload.exp) return null
    return payload
  } catch {
    return null
  }
}

export function requireAdmin(req, res, next) {
  try {
    const token = req.cookies?.[SESSION_COOKIE_NAME]
    const session = verifySessionToken(token)
    if (!session || !session.adminId) {
      return res.status(401).json({ error: 'Authentication required' })
    }
    req.admin = session
    next()
  } catch {
    return res.status(500).json({ error: 'Session verification misconfigured' })
  }
}
