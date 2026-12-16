import fs from 'fs/promises'
import path from 'path'
import React from 'react'
import { db } from '@/lib/db'
import SignsClient, { SignEntry } from './SignsClient'

export const metadata = {
  title: 'Indian Road Signs Guide | Sri Guru Driving School',
  description: 'Browse 240+ Mandatory, Warning, and Informatory Indian road signs to prepare for your RTO Learner License test.',
}

const FOLDER_TO_CATEGORY: Record<string, SignEntry['category']> = {
  mandatory: 'MANDATORY',
  warning: 'WARNING',
  information: 'INFORMATORY',
}

function normalizeCategory(cat: string): SignEntry['category'] {
  const upper = cat.toUpperCase()
  if (upper === 'WARNING' || upper === 'EMERGENCIES') return 'WARNING'
  if (upper === 'INFORMATORY' || upper === 'PARKING') return 'INFORMATORY'
  return 'MANDATORY'
}

export default async function SignsPage() {
  try {
    const dbSigns = await db.roadSign.findMany({
      orderBy: { orderIndex: 'asc' },
    })
    if (dbSigns.length > 0) {
      const mapped: SignEntry[] = dbSigns.map((s) => ({
        id: s.signKey,
        src: s.imagePath,
        name: s.name,
        category: normalizeCategory(s.category),
      }))
      return <SignsClient signs={mapped} />
    }
  } catch {
    // Database offline or unseeded — fall back cleanly to local SVG signs directory
  }

  const baseDir = path.join(process.cwd(), 'public', 'images', 'signs')
  const entries: SignEntry[] = []

  let wikiMap: Record<string, string> = {}
  try {
    const rawMap = await fs.readFile(path.join(process.cwd(), 'wiki-mapping.json'), 'utf8')
    wikiMap = JSON.parse(rawMap)
  } catch {
    wikiMap = {}
  }

  for (const [folder, category] of Object.entries(FOLDER_TO_CATEGORY)) {
    const dir = path.join(baseDir, folder)
    try {
      const files = await fs.readdir(dir)
      for (const file of files) {
        if (!file.toLowerCase().endsWith('.svg')) continue
        const mapped = wikiMap[file]
        const fallbackName = file
          .replace(/\.svg$/i, '')
          .replace(/^indian-road-sign-/i, '')
          .replace(/-sign-india$/i, '')
          .replace(/-india$/i, '')
          .replace(/[-_]+/g, ' ')
          .trim()
        const displayName = mapped || (fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1))
        entries.push({
          id: `${folder}/${file}`,
          src: `/images/signs/${folder}/${encodeURIComponent(file)}`,
          name: displayName,
          category,
        })
      }
    } catch {
      // Ignore missing folder
    }
  }

  return <SignsClient signs={entries} />
}
