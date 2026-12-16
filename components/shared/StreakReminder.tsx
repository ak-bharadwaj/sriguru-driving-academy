"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, X, ArrowRight } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useXPStore } from '@/lib/stores/xp-store'
import { useLanguageStore } from '@/store/languageStore'

const STREAK_DICT = {
  EN: {
    eyebrow: 'Streak Reminder',
    msg: (days: number, hrs: number) => `${days}-day streak ends in ${hrs}h — complete a lesson!`,
    btn: 'Learn',
    dismiss: 'Dismiss streak reminder',
  },
  HI: {
    eyebrow: 'स्ट्रीक रिमाइंडर',
    msg: (days: number, hrs: number) => `${days}-दिन की स्ट्रीक ${hrs} घंटे में समाप्त होगी — एक पाठ पूरा करें!`,
    btn: 'सीखें',
    dismiss: 'रिमाइंडर बंद करें',
  },
  TE: {
    eyebrow: 'స్ట్రీక్ రిమైండర్',
    msg: (days: number, hrs: number) => `${days}-రోజుల స్ట్రీక్ ${hrs} గంటల్లో ముగుస్తుంది — ఒక పాఠం పూర్తి చేయండి!`,
    btn: 'నేర్చుకో',
    dismiss: 'రిమైండర్ మూసివేయండి',
  },
} as const

export const StreakReminder: React.FC = () => {
  const { status } = useSession()
  const { streakDays } = useXPStore()
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof STREAK_DICT) || 'EN'
  const t = STREAK_DICT[lang] || STREAK_DICT.EN

  const [showBanner, setShowBanner] = useState(false)
  const [hoursLeft, setHoursLeft] = useState(4)

  useEffect(() => {
    if (status !== 'authenticated') return
    const lastActivityStr = localStorage.getItem('streak_last_activity')
    const now = Date.now()

    if (!lastActivityStr) {
      const twentyOneHoursAgo = now - 21 * 60 * 60 * 1000
      localStorage.setItem('streak_last_activity', twentyOneHoursAgo.toString())
      setHoursLeft(3)
      setShowBanner(true)
    } else {
      const lastActivity = parseInt(lastActivityStr)
      const diffMs = now - lastActivity
      const diffHours = diffMs / (1000 * 60 * 60)

      if (diffHours > 20 && diffHours < 24) {
        setHoursLeft(Math.max(1, Math.round(24 - diffHours)))
        setShowBanner(true)
      }
    }
  }, [status])

  const handleDismiss = () => {
    setShowBanner(false)
    localStorage.setItem('streak_last_activity', Date.now().toString())
  }

  return (
    <AnimatePresence>
      {status === 'authenticated' && showBanner && streakDays > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="fixed bottom-24 md:bottom-6 left-4 right-4 md:right-auto md:left-6 z-[450] max-w-md bg-surface/95 backdrop-blur-xl border border-accent/40 text-text-1 p-3.5 rounded-2xl shadow-glass flex items-center justify-between gap-3 font-body"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-accent leading-none">{t.eyebrow}</span>
              <h4 className="text-xs font-semibold mt-1 text-text-1 leading-snug">
                {t.msg(streakDays, hoursLeft)}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => window.location.href = '/student/learn'}
              className="px-3 py-1.5 min-h-[36px] bg-primary hover:bg-primary/90 text-white font-semibold text-xs rounded-xl flex items-center gap-1 transition-colors"
            >
              <span>{t.btn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              aria-label={t.dismiss}
              onClick={handleDismiss}
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center hover:bg-surface-2 rounded-lg text-text-3 hover:text-text-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
