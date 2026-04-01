import http from 'http'

const TARGET = 'http://localhost:3001/api/products'
const TOTAL_REQUESTS = 50

interface RequestResult {
  time: number
  cacheStatus: string
  statusCode: number
}

function request(url: string): Promise<RequestResult> {
  return new Promise((resolve, reject) => {
    const start = Date.now()
    http.get(url, (res) => {
      const cacheStatus = (res.headers['x-cache'] as string) ?? 'UNKNOWN'
      res.resume() // consume response body
      res.on('end', () => {
        resolve({ time: Date.now() - start, cacheStatus, statusCode: res.statusCode ?? 0 })
      })
    }).on('error', reject)
  })
}

function avg(arr: number[]): string {
  if (arr.length === 0) return 'N/A'
  return (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1)
}

async function run() {
  console.log(`\nBenchmark: ${TOTAL_REQUESTS} sequential requests to GET /api/products\n`)

  const results: RequestResult[] = []

  for (let i = 0; i < TOTAL_REQUESTS; i++) {
    const r = await request(TARGET)
    results.push(r)
    process.stdout.write(`  [${String(i + 1).padStart(2)}] ${r.time}ms  ${r.cacheStatus}\n`)
  }

  const cold = results.filter((r) => r.cacheStatus === 'MISS').map((r) => r.time)
  const warm = results.filter((r) => r.cacheStatus === 'HIT').map((r) => r.time)
  const hits = results.filter((r) => r.cacheStatus === 'HIT').length

  console.log('\n──────────────────────────────')
  console.log(`Total requests : ${TOTAL_REQUESTS}`)
  console.log(`Cache HITs     : ${hits}  (${((hits / TOTAL_REQUESTS) * 100).toFixed(0)}%)`)
  console.log(`Cache MISSes   : ${TOTAL_REQUESTS - hits}`)
  console.log(`Avg MISS (cold): ${avg(cold)}ms`)
  console.log(`Avg HIT (warm) : ${avg(warm)}ms`)
  if (cold.length > 0 && warm.length > 0) {
    const speedup = (parseFloat(avg(cold)) / parseFloat(avg(warm))).toFixed(1)
    console.log(`Speedup        : ${speedup}x faster with cache`)
  }
  console.log('──────────────────────────────\n')
}

run().catch((err) => {
  console.error('Benchmark failed:', err.message)
  process.exit(1)
})
