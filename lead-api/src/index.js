import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { createPool, ensureLeadsTable } from './db.js'
import { leadBodySchema } from './validation.js'

const app = express()
const port = Number(process.env.PORT) || 3001

const pool = createPool()

function corsOptions() {
  const raw = process.env.CORS_ORIGIN?.trim()
  if (!raw) {
    return { origin: true }
  }
  const allowed = raw.split(',').map((s) => s.trim()).filter(Boolean)
  return {
    origin(origin, callback) {
      if (!origin || allowed.includes(origin)) {
        callback(null, true)
      } else {
        callback(null, false)
      }
    },
  }
}

app.use(cors(corsOptions()))
app.use(express.json({ limit: '32kb' }))

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/leads', async (req, res) => {
  const parsed = leadBodySchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      error: 'validation_error',
      details: parsed.error.flatten(),
    })
  }

  const { name, phone } = parsed.data

  try {
    const result = await pool.query(
      `INSERT INTO leads (name, phone) VALUES ($1, $2) RETURNING id, created_at`,
      [name, phone],
    )
    const row = result.rows[0]
    return res.status(201).json({ id: row.id, createdAt: row.created_at })
  } catch (err) {
    console.error('Failed to insert lead', err)
    return res.status(500).json({ error: 'server_error' })
  }
})

async function main() {
  await ensureLeadsTable(pool)
  app.listen(port, () => {
    console.log(`lead-api listening on http://127.0.0.1:${port}`)
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
