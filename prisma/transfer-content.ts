import { PrismaClient, RoadmapPhase, TrainingType } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'
import {
  buildRoadSignsCatalog,
  buildFlashcardsCatalog,
  buildSimulationsCatalog,
} from '../lib/data/content-catalog'
import { LEARNING_CARDS } from '../lib/data/learning-cards-data'
import { QUIZ_QUESTIONS } from '../lib/data/rto-data'
import { DEFAULT_SYLLABUS } from '../lib/data/syllabusData'

export async function transferContentToDatabase(prisma: PrismaClient, projectRoot = process.cwd()) {
  const signs = buildRoadSignsCatalog(projectRoot)
  const flashcards = buildFlashcardsCatalog(signs)
  const simulations = buildSimulationsCatalog()

  console.log(`Transferring ${signs.length} road signs...`)
  for (const sign of signs) {
    await prisma.roadSign.upsert({
      where: { signKey: sign.signKey },
      update: {
        name: sign.name,
        category: sign.category,
        meaning: sign.meaning,
        rule: sign.rule,
        steps: sign.steps,
        imagePath: sign.imagePath,
        translations: sign.translations,
        orderIndex: sign.orderIndex,
      },
      create: {
        signKey: sign.signKey,
        name: sign.name,
        category: sign.category,
        meaning: sign.meaning,
        rule: sign.rule,
        steps: sign.steps,
        imagePath: sign.imagePath,
        translations: sign.translations,
        orderIndex: sign.orderIndex,
      },
    })
  }

  console.log(`Transferring ${flashcards.length} flashcards...`)
  for (const card of flashcards) {
    await prisma.flashcard.upsert({
      where: { slug: card.slug },
      update: {
        signKey: card.signKey,
        category: card.category,
        frontTitle: card.frontTitle,
        backMeaning: card.backMeaning,
        backRule: card.backRule,
        imagePath: card.imagePath,
        translations: card.translations,
        orderIndex: card.orderIndex,
      },
      create: {
        slug: card.slug,
        signKey: card.signKey,
        category: card.category,
        frontTitle: card.frontTitle,
        backMeaning: card.backMeaning,
        backRule: card.backRule,
        imagePath: card.imagePath,
        translations: card.translations,
        orderIndex: card.orderIndex,
      },
    })
  }

  console.log(`Transferring ${simulations.length} interactive simulations...`)
  for (const sim of simulations) {
    await prisma.simulation.upsert({
      where: { slug: sim.slug },
      update: {
        title: sim.title,
        category: sim.category,
        phase: sim.phase as RoadmapPhase,
        componentKey: sim.componentKey,
        description: sim.description,
        xpReward: sim.xpReward,
        steps: sim.steps,
        commonMistakes: sim.commonMistakes,
        instructorTips: sim.instructorTips,
        safetyWarnings: sim.safetyWarnings,
        quizQuestion: sim.quizQuestion,
        quizOptions: sim.quizOptions,
        quizAnswer: sim.quizAnswer,
        translations: sim.translations,
        orderIndex: sim.orderIndex,
      },
      create: {
        slug: sim.slug,
        title: sim.title,
        category: sim.category,
        phase: sim.phase as RoadmapPhase,
        componentKey: sim.componentKey,
        description: sim.description,
        xpReward: sim.xpReward,
        steps: sim.steps,
        commonMistakes: sim.commonMistakes,
        instructorTips: sim.instructorTips,
        safetyWarnings: sim.safetyWarnings,
        quizQuestion: sim.quizQuestion,
        quizOptions: sim.quizOptions,
        quizAnswer: sim.quizAnswer,
        translations: sim.translations,
        orderIndex: sim.orderIndex,
      },
    })
  }

  // Upsert LearningCard records (static LEARNING_CARDS + prisma/data/learning-cards.json)
  const cardsJsonPath = path.join(projectRoot, 'prisma', 'data', 'learning-cards.json')
  const jsonCards = fs.existsSync(cardsJsonPath) ? JSON.parse(fs.readFileSync(cardsJsonPath, 'utf8')) : []
  const mergedCardMap = new Map<string, any>()
  for (const jc of jsonCards) mergedCardMap.set(jc.slug, jc)
  for (const lc of LEARNING_CARDS) mergedCardMap.set(lc.slug, lc)

  console.log(`Transferring ${mergedCardMap.size} learning cards...`)
  for (const card of Array.from(mergedCardMap.values())) {
    await prisma.learningCard.upsert({
      where: { slug: card.slug },
      update: {
        title: card.title,
        category: card.category,
        phase: card.phase as RoadmapPhase,
        xpReward: card.xpReward,
        steps: card.steps,
        commonMistakes: card.commonMistakes,
        instructorTips: card.instructorTips,
        safetyWarnings: card.safetyWarnings,
        quizQuestion: card.quizQuestion,
        quizOptions: card.quizOptions,
        quizAnswer: card.quizAnswer,
        orderIndex: card.orderIndex,
      },
      create: {
        slug: card.slug,
        title: card.title,
        category: card.category,
        phase: card.phase as RoadmapPhase,
        xpReward: card.xpReward,
        steps: card.steps,
        commonMistakes: card.commonMistakes,
        instructorTips: card.instructorTips,
        safetyWarnings: card.safetyWarnings,
        quizQuestion: card.quizQuestion,
        quizOptions: card.quizOptions,
        quizAnswer: card.quizAnswer,
        orderIndex: card.orderIndex,
      },
    })
  }

  // Upsert RTO Questions (only insert missing questions by exact question text)
  const existingQCount = await prisma.rTOQuestion.count()
  if (existingQCount === 0) {
    console.log(`Transferring ${QUIZ_QUESTIONS.length} RTO quiz questions...`)
    await prisma.rTOQuestion.createMany({
      data: QUIZ_QUESTIONS.map((q) => ({
        question: q.question,
        options: q.options,
        answer: q.options[q.correctIndex] || q.options[0] || '',
        category: q.topic || 'general',
        difficulty: 'medium',
        explanation: q.explanation,
      })),
    })
  }

  // Upsert Syllabus Days
  for (const [trainingKey, days] of Object.entries(DEFAULT_SYLLABUS)) {
    const trainingType = trainingKey as TrainingType
    for (const day of days) {
      await prisma.syllabusDay.upsert({
        where: { trainingType_dayNumber: { trainingType, dayNumber: day.dayNumber } },
        update: { title: day.title, description: day.description },
        create: {
          trainingType,
          dayNumber: day.dayNumber,
          title: day.title,
          description: day.description,
        },
      })
    }
  }

  return {
    signs: signs.length,
    flashcards: flashcards.length,
    simulations: simulations.length,
    learningCards: mergedCardMap.size,
  }
}

if (require.main === module) {
  const prisma = new PrismaClient()
  transferContentToDatabase(prisma)
    .then((summary) => {
      console.log('Content transfer complete:', summary)
    })
    .catch((err) => {
      console.error('Content transfer failed:', err)
      process.exit(1)
    })
    .finally(() => prisma.$disconnect())
}
