import path from 'path'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { localeParser } from './middleware/localeParser'
import { timingMiddleware } from './middleware/timing'
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler'
import productsRouter from './routes/products'
import flagsRouter from './routes/flags'

dotenv.config()

const app = express()
const PORT = process.env.PORT ?? 3001
const IS_PROD = process.env.NODE_ENV === 'production'

app.use(helmet({
  // Allow Vite's inline scripts in dev; relax CSP in prod for React app
  contentSecurityPolicy: IS_PROD ? undefined : false,
}))
app.use(cors())
app.use(morgan(IS_PROD ? 'combined' : 'dev'))
app.use(express.json())
app.use(timingMiddleware)
app.use(localeParser)

// ── API routes (must come before static catch-all) ────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/products', productsRouter)
app.use('/api/flags', flagsRouter)

// ── 404 for unmatched API routes ──────────────────────────────────────────────
app.use('/api', notFoundHandler)

// ── Static file serving (production only) ────────────────────────────────────
if (IS_PROD) {
  // __dirname = dist/server/src — public is 3 levels up then into public/
  const clientDist = path.join(__dirname, '..', '..', '..', 'public')
  app.use(express.static(clientDist))

  // Catch-all: serve index.html for client-side routing (Express 5 syntax)
  app.get('/{*path}', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
  })
}

// ── Global error handler (must be last) ───────────────────────────────────────
app.use(globalErrorHandler)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} [${IS_PROD ? 'production' : 'development'}]`)
})
