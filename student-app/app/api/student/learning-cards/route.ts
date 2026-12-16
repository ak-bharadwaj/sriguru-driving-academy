// Learning cards are 100% static content — no DB query or auth required for free public learning.
import { NextResponse } from 'next/server'
import { LEARNING_CARDS } from '@/lib/data/learning-cards-data'

export async function GET() {
  return NextResponse.json(LEARNING_CARDS, {
    status: 200,
    headers: {
      'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=86400'
    }
  })
}
