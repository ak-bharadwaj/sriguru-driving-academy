"use client"

import React from 'react'
import Link from 'next/link'
import { Bell, ArrowLeft, Trophy, CalendarClock, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'

export interface NotificationItem {
  id: string
  title: string
  titleHI?: string
  titleTE?: string
  message: string
  messageHI?: string
  messageTE?: string
  type: string
  isRead: boolean
  createdAt: string
}

const NOTIF_DICT = {
  EN: {
    title: 'Notifications',
    sub: 'Stay updated on your learning journey.'
  },
  HI: {
    title: 'सूचनाएं',
    sub: 'अपनी ड्राइविंग कक्षाओं, बैज और परीक्षा अपडेट यहाँ देखें।'
  },
  TE: {
    title: 'నోటిఫికేషన్లు',
    sub: 'మీ డ్రైవింగ్ క్లాసులు, బ్యాడ్జ్‌లు మరియు పరీక్ష వివరాలు ఇక్కడ చూడండి.'
  }
} as const

export function NotificationsClient({
  notifications,
  backHref = '/student/dashboard'
}: {
  notifications: NotificationItem[]
  backHref?: string
}) {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof NOTIF_DICT) || 'EN'
  const t = NOTIF_DICT[lang] || NOTIF_DICT.EN

  return (
    <div className="min-h-screen bg-void font-body text-text-1 pb-28 relative overflow-x-hidden pt-8 md:pt-12">
      <div className="max-w-2xl mx-auto px-6 relative z-10 mb-8">
        <div className="flex justify-between items-center mb-6">
          <Link href={backHref} className="w-10 h-10 flex items-center justify-center bg-surface hover:bg-surface-2 border border-border rounded-xl transition-all" aria-label="Back">
            <ArrowLeft className="w-5 h-5 text-text-1" />
          </Link>
          <div className="w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center border border-primary/30 shadow-sm">
            <Bell className="w-6 h-6 text-primary" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold font-display text-text-1 tracking-tight">{t.title}</h1>
        <p className="text-text-2 text-sm mt-1">{t.sub}</p>
      </div>

      <div className="max-w-2xl mx-auto px-6 relative z-10 flex flex-col gap-4">
        {notifications.map((notif) => {
          let Icon = Bell
          let iconColor = 'text-primary'
          let bgColor = 'bg-primary/10 border-primary/20'

          if (notif.type === 'SCHEDULE') {
            Icon = CalendarClock
            iconColor = 'text-emerald-500'
            bgColor = 'bg-emerald-500/10 border-emerald-500/20'
          } else if (notif.type === 'GAMIFICATION') {
            Icon = Trophy
            iconColor = 'text-amber-500'
            bgColor = 'bg-amber-500/10 border-amber-500/20'
          } else if (notif.type === 'ACADEMIC') {
            Icon = ShieldCheck
            iconColor = 'text-accent'
            bgColor = 'bg-accent/10 border-accent/20'
          } else if (notif.type === 'SYSTEM') {
            Icon = CheckCircle2
            iconColor = 'text-text-3'
            bgColor = 'bg-surface border-border'
          }

          const displayTitle =
            lang === 'HI' && notif.titleHI
              ? notif.titleHI
              : lang === 'TE' && notif.titleTE
              ? notif.titleTE
              : notif.title

          const displayMessage =
            lang === 'HI' && notif.messageHI
              ? notif.messageHI
              : lang === 'TE' && notif.messageTE
              ? notif.messageTE
              : notif.message

          return (
            <div
              key={notif.id}
              className={`relative p-5 rounded-2xl border flex gap-4 transition-all hover:bg-surface-2 ${
                notif.isRead ? 'bg-void border-border opacity-85' : 'bg-surface border-border shadow-flagship'
              }`}
            >
              {!notif.isRead && (
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-1 h-8 bg-primary rounded-r-full" />
              )}

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${bgColor}`}>
                <Icon className={`w-6 h-6 ${iconColor}`} />
              </div>

              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start gap-2">
                  <h3 className={`font-bold text-sm md:text-base ${notif.isRead ? 'text-text-2' : 'text-text-1'}`}>
                    {displayTitle}
                  </h3>
                  <span className="text-[10px] text-text-3 font-mono shrink-0 pt-1">
                    {new Date(notif.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className={`text-xs md:text-sm mt-1 leading-relaxed ${notif.isRead ? 'text-text-3' : 'text-text-2'}`}>
                  {displayMessage}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
