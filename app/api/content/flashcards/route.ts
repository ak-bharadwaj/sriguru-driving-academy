import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { buildFlashcardsCatalog, buildRoadSignsCatalog } from '@/lib/data/content-catalog'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')

  try {
    const dbCards = await db.flashcard.findMany({
      where: category && category !== 'All' ? { category } : undefined,
      orderBy: { orderIndex: 'asc' },
    })

    if (dbCards.length > 0) {
      return NextResponse.json(
        { source: 'database', count: dbCards.length, flashcards: dbCards },
        { status: 200, headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }
      )
    }
  } catch (err) {
    console.warn('Flashcards DB query failed, falling back to static catalog:', err)
  }

  let catalog = buildFlashcardsCatalog(buildRoadSignsCatalog())
  if (category && category !== 'All') {
    catalog = catalog.filter((c) => c.category.toUpperCase() === category.toUpperCase())
  }
  return NextResponse.json({ source: 'static-fallback', count: catalog.length, flashcards: catalog }, { status: 200 })
}
