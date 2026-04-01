import fs from 'fs'
import path from 'path'
import { Pool } from 'pg'
import dotenv from 'dotenv'

dotenv.config()

async function migrate() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL })

  try {
    const schemaPath = path.join(__dirname, 'schema.sql')
    const seedPath = path.join(__dirname, 'seed.sql')

    const schema = fs.readFileSync(schemaPath, 'utf-8')
    const seed = fs.readFileSync(seedPath, 'utf-8')

    console.log('Running schema migration...')
    await pool.query(schema)
    console.log('Schema applied.')

    console.log('Running seed...')
    await pool.query(seed)
    console.log('Seed complete.')
  } finally {
    await pool.end()
  }
}

migrate().catch((err) => {
  console.error('Migration failed:', err)
  process.exit(1)
})
