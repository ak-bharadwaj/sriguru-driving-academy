import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { buildSimulationsCatalog } from '@/lib/data/content-catalog'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const dbSims = await db.simulation.findMany({
      orderBy: { orderIndex: 'asc' },
    })

    if (dbSims.length > 0) {
      return NextResponse.json(
        { source: 'database', count: dbSims.length, simulations: dbSims },
        { status: 200, headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }
      )
    }
  } catch (err) {
    console.warn('Simulations DB query failed, falling back to static catalog:', err)
  }

  const catalog = buildSimulationsCatalog()
  return NextResponse.json({ source: 'static-fallback', count: catalog.length, simulations: catalog }, { status: 200 })
}
