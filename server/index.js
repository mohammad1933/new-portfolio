import express from 'express'
import bcrypt from 'bcryptjs'
import { existsSync } from 'node:fs'
import { mkdir, rename, unlink, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  adminStatements,
  createSession,
  hashSessionToken,
  portfolioStatements,
  sessionStatements,
} from './database.js'

const app = express()
const here = fileURLToPath(new URL('.', import.meta.url))
const port = Number(process.env.PORT || 3001)
const isProduction = process.env.NODE_ENV === 'production'
const host = process.env.HOST || (isProduction ? '0.0.0.0' : '127.0.0.1')
const sessionCookieName = 'portfolio_session'
const loginAttempts = new Map()
const maxLoginAttempts = 8
const loginWindowMs = 10 * 60 * 1000
const dataDirectory = process.env.VERCEL ? '/tmp/portfolio-data' : resolve(here, '../data')
const cvDirectory = resolve(dataDirectory, 'uploads')
const cvPath = resolve(cvDirectory, 'cv.pdf')
const maxCvSize = 10 * 1024 * 1024
const projectImagesDirectory = resolve(dataDirectory, 'project-images')
const maxProjectImageSize = 8 * 1024 * 1024

app.disable('x-powered-by')
app.use((request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.setHeader('X-Frame-Options', 'DENY')
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  next()
})
app.use(express.json({ limit: '15mb', strict: true }))

function readCookie(request, name) {
  const cookies = request.headers.cookie?.split(';') ?? []
  const cookie = cookies.find((part) => part.trim().startsWith(`${name}=`))
  return cookie ? decodeURIComponent(cookie.trim().slice(name.length + 1)) : null
}

function setSessionCookie(response, token, maxAgeSeconds = 60 * 60 * 24 * 7) {
  const secure = isProduction ? '; Secure' : ''
  response.setHeader(
    'Set-Cookie',
    `${sessionCookieName}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAgeSeconds}${secure}`,
  )
}

function clearSessionCookie(response) {
  const secure = isProduction ? '; Secure' : ''
  response.setHeader(
    'Set-Cookie',
    `${sessionCookieName}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`,
  )
}

function requireAdmin(request, response, next) {
  const token = readCookie(request, sessionCookieName)
  if (!token || token.length > 200) {
    return response.status(401).json({ error: 'Please sign in to continue.' })
  }

  const tokenHash = hashSessionToken(token)
  const session = sessionStatements.find.get(tokenHash, Date.now())
  if (!session) {
    clearSessionCookie(response)
    return response.status(401).json({ error: 'Your session expired. Please sign in again.' })
  }

  request.sessionTokenHash = tokenHash
  request.admin = adminStatements.get.get()
  next()
}

function validString(value, maxLength = 10000) {
  return typeof value === 'string' && value.length <= maxLength
}

function isValidPortfolio(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  if (!value.profile || typeof value.profile !== 'object') return false
  if (!value.about || typeof value.about !== 'object') return false
  if (!Array.isArray(value.projects) || !Array.isArray(value.skills) || !Array.isArray(value.principles)) return false
  if (!validString(value.profile.name, 120) || !validString(value.profile.role, 160)) return false
  if (value.projects.length > 100 || value.skills.length > 50 || value.principles.length > 50) return false

  const ids = new Set()
  return value.projects.every((project) => {
    if (!project || typeof project !== 'object') return false
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.id || '') || ids.has(project.id)) return false
    ids.add(project.id)
    return (
      validString(project.title, 180) &&
      validString(project.description, 3000) &&
      validString(project.image, 3000) &&
      Array.isArray(project.technologies) &&
      project.technologies.length <= 40
    )
  })
}

function getPortfolio() {
  const record = portfolioStatements.get.get()
  return { ...JSON.parse(record.content), updatedAt: record.updated_at }
}

app.get('/api/portfolio', (_request, response) => {
  response.setHeader('Cache-Control', 'no-store')
  response.json(getPortfolio())
})

app.get('/api/cv', (_request, response) => {
  response.setHeader('Cache-Control', 'no-store')
  if (!existsSync(cvPath)) return response.status(404).json({ error: 'CV has not been uploaded yet.' })
  response.download(cvPath, 'CV.pdf')
})

app.get('/project-images/:projectId/:imageName', (request, response) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(request.params.projectId) || !/^[a-z0-9-]+\.(?:png|jpe?g|webp|gif|avif)$/i.test(request.params.imageName)) {
    return response.status(400).end()
  }
  response.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  response.sendFile(resolve(projectImagesDirectory, request.params.projectId, request.params.imageName), (error) => {
    if (error && !response.headersSent) response.status(error.statusCode === 404 ? 404 : 500).end()
  })
})

app.put('/api/admin/cv', requireAdmin, async (request, response, next) => {
  try {
    const { fileName, data } = request.body || {}
    if (typeof fileName !== 'string' || !fileName.toLowerCase().endsWith('.pdf') || typeof data !== 'string') {
      return response.status(400).json({ error: 'Choose a PDF file to upload.' })
    }
    const match = data.match(/^data:application\/pdf;base64,([A-Za-z0-9+/]+=*)$/)
    if (!match) return response.status(400).json({ error: 'The uploaded file must be a valid PDF.' })
    const buffer = Buffer.from(match[1], 'base64')
    if (!buffer.length || buffer.length > maxCvSize || buffer.subarray(0, 5).toString() !== '%PDF-') {
      return response.status(400).json({ error: 'PDF must be valid and no larger than 10 MB.' })
    }
    await mkdir(cvDirectory, { recursive: true })
    const temporaryPath = `${cvPath}.${Date.now()}.tmp`
    await writeFile(temporaryPath, buffer, { mode: 0o644 })
    await rename(temporaryPath, cvPath)
    response.json({ cvUrl: '/api/cv', fileName: 'CV.pdf' })
  } catch (error) {
    next(error)
  }
})

app.delete('/api/admin/cv', requireAdmin, async (_request, response, next) => {
  try {
    await unlink(cvPath).catch((error) => { if (error.code !== 'ENOENT') throw error })
    response.json({ cvUrl: '' })
  } catch (error) {
    next(error)
  }
})

app.put('/api/admin/project-images/:projectId', requireAdmin, async (request, response, next) => {
  try {
    const { projectId } = request.params
    const { fileName, data } = request.body || {}
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(projectId)) return response.status(400).json({ error: 'Save the project with a valid title before uploading images.' })
    if (typeof fileName !== 'string' || typeof data !== 'string') return response.status(400).json({ error: 'Choose an image to upload.' })
    const match = data.match(/^data:image\/(png|jpeg|webp|gif|avif);base64,([A-Za-z0-9+/]+=*)$/)
    if (!match) return response.status(400).json({ error: 'Use a PNG, JPG, WEBP, GIF, or AVIF image.' })
    const buffer = Buffer.from(match[2], 'base64')
    const ext = { png: 'png', jpeg: 'jpg', webp: 'webp', gif: 'gif', avif: 'avif' }[match[1]]
    const signatures = { png: '89504e470d0a1a0a', jpg: 'ffd8ff', gif: '47494638', webp: '52494646', avif: null }
    const signature = signatures[ext]
    const hasValidSignature = ext === 'webp'
      ? buffer.subarray(0, 4).toString() === 'RIFF' && buffer.subarray(8, 12).toString() === 'WEBP'
      : ext === 'avif'
        ? buffer.subarray(4, 12).toString() === 'ftypavif'
        : buffer.subarray(0, signature.length / 2).toString('hex') === signature
    if (!buffer.length || buffer.length > maxProjectImageSize || !hasValidSignature) {
      return response.status(400).json({ error: 'Image must be valid and no larger than 8 MB.' })
    }
    const safeName = fileName.replace(/\.[^.]*$/, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'project-image'
    const directory = resolve(projectImagesDirectory, projectId)
    await mkdir(directory, { recursive: true })
    const imageName = `${safeName}-${Date.now()}.${ext}`
    await writeFile(resolve(directory, imageName), buffer, { flag: 'wx', mode: 0o644 })
    response.json({ image: `/project-images/${projectId}/${imageName}` })
  } catch (error) {
    next(error)
  }
})

app.get('/api/admin/session', (request, response) => {
  const token = readCookie(request, sessionCookieName)
  if (!token || token.length > 200) return response.json({ authenticated: false })

  const session = sessionStatements.find.get(hashSessionToken(token), Date.now())
  if (!session) {
    clearSessionCookie(response)
    return response.json({ authenticated: false })
  }

  response.json({ authenticated: true, username: adminStatements.get.get().username })
})

app.post('/api/admin/login', (request, response) => {
  const now = Date.now()
  const key = request.ip || request.socket.remoteAddress || 'unknown'
  const attempts = loginAttempts.get(key) || { count: 0, resetAt: now + loginWindowMs }
  if (attempts.resetAt <= now) {
    attempts.count = 0
    attempts.resetAt = now + loginWindowMs
  }
  if (attempts.count >= maxLoginAttempts) {
    response.setHeader('Retry-After', Math.ceil((attempts.resetAt - now) / 1000))
    return response.status(429).json({ error: 'Too many sign-in attempts. Try again later.' })
  }

  const { username, password } = request.body || {}
  const admin = adminStatements.get.get()
  if (
    typeof username !== 'string' ||
    typeof password !== 'string' ||
    username.length > 120 ||
    password.length > 200 ||
    username !== admin.username ||
    !bcrypt.compareSync(password, admin.password_hash)
  ) {
    attempts.count += 1
    loginAttempts.set(key, attempts)
    return response.status(401).json({ error: 'Username or password is incorrect.' })
  }

  loginAttempts.delete(key)
  const session = createSession()
  setSessionCookie(response, session.token)
  response.json({ authenticated: true, username: admin.username })
})

app.post('/api/admin/logout', requireAdmin, (request, response) => {
  sessionStatements.remove.run(request.sessionTokenHash)
  clearSessionCookie(response)
  response.json({ authenticated: false })
})

app.put('/api/admin/portfolio', requireAdmin, (request, response) => {
  if (!isValidPortfolio(request.body)) {
    return response.status(400).json({ error: 'Portfolio data is invalid or too large.' })
  }

  portfolioStatements.save.run(JSON.stringify(request.body))
  response.json({ portfolio: getPortfolio() })
})

app.put('/api/admin/credentials', requireAdmin, (request, response) => {
  const { currentPassword, username, newPassword } = request.body || {}
  const admin = adminStatements.get.get()
  if (!bcrypt.compareSync(String(currentPassword || ''), admin.password_hash)) {
    return response.status(400).json({ error: 'Current password is incorrect.' })
  }
  if (typeof username !== 'string' || username.trim().length < 3 || username.trim().length > 120) {
    return response.status(400).json({ error: 'Username must be between 3 and 120 characters.' })
  }
  if (typeof newPassword !== 'string' || newPassword.length < 8 || newPassword.length > 200) {
    return response.status(400).json({ error: 'New password must be between 8 and 200 characters.' })
  }

  try {
    adminStatements.updateCredentials.run(
      username.trim(),
      bcrypt.hashSync(newPassword, 12),
    )
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return response.status(409).json({ error: 'That username is already in use.' })
    }
    throw error
  }

  response.json({ username: username.trim() })
})

if (isProduction && existsSync(resolve(here, '../dist'))) {
  app.use(express.static(resolve(here, '../dist'), { index: false, maxAge: '1h' }))
  app.get(/^(?!\/api\/).*/, (_request, response) => {
    response.sendFile(resolve(here, '../dist/index.html'))
  })
}

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return response.status(400).json({ error: 'Request body must be valid JSON.' })
  }
  console.error(error)
  response.status(500).json({ error: 'An unexpected server error occurred.' })
})

// Vercel imports the Express app as a serverless function; local development
// still starts the standalone HTTP server.
if (!process.env.VERCEL) {
  app.listen(port, host, () => {
    console.log(`Portfolio API listening on http://localhost:${port}`)
  })
}

export default app
