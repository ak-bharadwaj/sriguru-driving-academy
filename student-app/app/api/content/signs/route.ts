import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { buildRoadSignsCatalog } from '@/lib/data/content-catalog'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')

  try {
    const dbSigns = await db.roadSign.findMany({
      where: category && category !== 'ALL' ? { category } : undefined,
      orderBy: { orderIndex: 'asc' },
    })

    if (dbSigns.length > 0) {
      return NextResponse.json(
        { source: 'database', count: dbSigns.length, signs: dbSigns },
        { status: 200, headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }
      )
    }
  } catch (err) {
    console.warn('RoadSigns DB query failed, falling back to static catalog:', err)
  }

  let catalog = buildRoadSignsCatalog()
  if (category && category !== 'ALL') {
    catalog = catalog.filter((s) => s.category.toUpperCase() === category.toUpperCase())
  }
  return NextResponse.json({ source: 'static-fallback', count: catalog.length, signs: catalog }, { status: 200 })
}
