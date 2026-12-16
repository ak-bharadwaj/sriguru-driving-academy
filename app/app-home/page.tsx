"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Car } from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'

export default function AppHome() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const lang = language?.toUpperCase() || 'EN'

  useEffect(() => {
    router.replace('/student/dashboard')
  }, [router])

  const openingText =
    lang === 'HI'
      ? 'आपका छात्र पोर्टल खुल रहा है...'
      : lang === 'TE'
      ? 'మీ విద్యార్థి పోర్టల్ తెరుచుకుంటోంది...'
      : 'Opening your student portal...'

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center text-text-1 px-4">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-sm">
          <Car className="w-8 h-8" />
        </div>

        <h1 className="text-xl font-bold font-display tracking-tight text-text-1">
          Sri Guru Driving School
        </h1>

        <div className="flex items-center gap-2 text-text-2 text-sm">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span>{openingText}</span>
        </div>
      </div>
    </div>
  )
}
