import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { LEARNING_CARDS } from '@/lib/data/learning-cards-data'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const dbSimulations = await db.simulation.findMany({
      orderBy: { orderIndex: 'asc' },
    })

    if (dbSimulations.length > 0) {
      return NextResponse.json(
        dbSimulations.map((sim) => ({
          id: sim.slug,
          slug: sim.slug,
          title: sim.title,
          category: sim.category,
          phase: sim.phase,
          xpReward: sim.xpReward,
          orderIndex: sim.orderIndex,
          steps: sim.steps,
          commonMistakes: sim.commonMistakes,
          instructorTips: sim.instructorTips,
          safetyWarnings: sim.safetyWarnings,
          quizQuestion: sim.quizQuestion,
          quizOptions: sim.quizOptions,
          quizAnswer: sim.quizAnswer,
        })),
        {
          status: 200,
          headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
        }
      )
    }
  } catch (err) {
    console.warn('Simulation table unreachable, serving static LEARNING_CARDS fallback:', err)
  }

  return NextResponse.json(LEARNING_CARDS, {
    status: 200,
    headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
  })
}
