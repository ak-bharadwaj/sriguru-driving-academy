"use client"

import React from 'react'
import { Trophy, Star, Flame } from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'

export interface LeaderboardEntry {
  id: string
  xp: number
  level: number
  user: {
    name: string
    email: string
  }
}

const LEADERBOARD_DICT = {
  EN: {
    title: 'Student Rankings',
    sub: 'Learn together and track your progress. Earn XP by completing driving lessons and passing RTO mock tests.',
    yourRank: 'Your Current Rank',
    climbHint: 'Keep learning to climb higher!',
    levelLabel: 'Level',
    youBadge: 'You'
  },
  HI: {
    title: 'छात्र रैंकिंग',
    sub: 'एक साथ सीखें और अपनी प्रगति देखें। ड्राइविंग पाठ पूरे करके और RTO टेस्ट पास करके XP कमाएं।',
    yourRank: 'आपकी वर्तमान रैंक',
    climbHint: 'आगे बढ़ने के लिए अभ्यास जारी रखें!',
    levelLabel: 'स्तर',
    youBadge: 'आप'
  },
  TE: {
    title: 'విద్యార్థి ర్యాంకింగ్స్',
    sub: 'కలిసి నేర్చుకోండి మరియు మీ ప్రగతిని ట్రాక్ చేయండి. డ్రైవింగ్ పాఠాలు మరియు RTO మాక్ టెస్టులు పూర్తి చేసి XP సంపాదించండి.',
    yourRank: 'మీ ప్రస్తుత ర్యాంక్',
    climbHint: 'పైకి ఎదగడానికి ప్రాక్టీస్ కొనసాగించండి!',
    levelLabel: 'లెవెల్',
    youBadge: 'మీరు'
  }
} as const

function UserAvatarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

export function LeaderboardClient({
  topStudents,
  myRank,
  myStudent,
  studentEmail
}: {
  topStudents: LeaderboardEntry[]
  myRank: number
  myStudent: { id: string; xp: number; level: number } | null
  studentEmail?: string | null
}) {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof LEADERBOARD_DICT) || 'EN'
  const t = LEADERBOARD_DICT[lang] || LEADERBOARD_DICT.EN

  const top3 = topStudents.slice(0, 3)
  const others = topStudents.slice(3)
  const podium = [top3[1] || null, top3[0] || null, top3[2] || null]

  return (
    <div className="min-h-screen bg-void text-text-1 pt-8 md:pt-12 pb-32 px-4 md:px-6 overflow-x-hidden font-body">
      <div className="max-w-4xl mx-auto flex flex-col gap-10 relative z-10">
        <header className="text-center flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center border border-accent/20 mb-2 shadow-flagship">
            <Trophy className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-text-1">
            {t.title}
          </h1>
          <p className="text-text-2 max-w-md mx-auto text-sm sm:text-base">{t.sub}</p>
        </header>

        {top3.length > 0 && (
          <div className="flex justify-center items-end h-[300px] sm:h-[320px] gap-2 md:gap-6 mt-6">
            {podium.map((stu, idx) => {
              if (!stu) return <div key={idx} className="w-[100px] md:w-[140px]" />
              const isFirst = idx === 1
              const isSecond = idx === 0

              const heightClass = isFirst ? 'h-[190px]' : isSecond ? 'h-[145px]' : 'h-[115px]'
              const colorClass = isFirst
                ? 'bg-gradient-to-t from-amber-500/20 to-amber-400/5 border-amber-500/50'
                : isSecond
                ? 'bg-gradient-to-t from-slate-400/20 to-slate-300/5 border-slate-400/50'
                : 'bg-gradient-to-t from-amber-700/20 to-amber-600/5 border-amber-700/50'
              const textGlow = isFirst
                ? 'text-amber-500'
                : isSecond
                ? 'text-slate-400'
                : 'text-amber-700'

              return (
                <div key={stu.id} className="flex flex-col items-center w-[100px] md:w-[140px] relative">
                  <div className={`flex flex-col items-center mb-4 relative ${isFirst ? '-translate-y-4' : ''}`}>
                    {isFirst && <div className="absolute -top-8 text-amber-500 animate-bounce"><Trophy className="w-6 h-6" /></div>}
                    <div className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-surface border-4 flex items-center justify-center shadow-xl ${isFirst ? 'border-amber-400' : isSecond ? 'border-slate-400' : 'border-amber-700'}`}>
                      <UserAvatarIcon className={`w-7 h-7 sm:w-8 sm:h-8 ${isFirst ? 'text-amber-500' : isSecond ? 'text-slate-400' : 'text-amber-700'}`} />
                    </div>
                    <span className="font-bold text-xs sm:text-sm md:text-base mt-3 text-center line-clamp-1">{stu.user.name}</span>
                    <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-full mt-1">{stu.xp} XP</span>
                  </div>

                  <div className={`w-full ${heightClass} ${colorClass} border-t-4 rounded-t-xl flex justify-center pt-4 relative overflow-hidden`}>
                    <span className={`text-4xl md:text-6xl font-black font-display opacity-45 ${textGlow}`}>
                      {isFirst ? '1' : isSecond ? '2' : '3'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {myRank > 0 && myStudent && (
          <div className="bg-primary/10 border border-primary/30 rounded-2xl p-5 flex items-center justify-between shadow-flagship">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-black text-xl font-display shadow-md">
                {myRank}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-text-1 text-base sm:text-lg tracking-tight">{t.yourRank}</span>
                <span className="text-xs text-primary font-medium tracking-wide">{t.climbHint}</span>
              </div>
            </div>
            <div className="text-right flex flex-col">
              <span className="font-mono text-xl sm:text-2xl font-bold text-text-1 flex items-center justify-end gap-1">
                <Flame className="w-5 h-5 text-accent" /> {myStudent.xp}
              </span>
              <span className="text-xs text-text-2 font-mono">{t.levelLabel} {myStudent.level}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {others.map((stu, i) => {
            const rank = i + 4
            const isMe = stu.user.email === studentEmail
            return (
              <div key={stu.id} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${isMe ? 'bg-primary/10 border-primary shadow-sm' : 'bg-surface border-border/70 hover:border-border'}`}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-void border border-border text-text-3">
                  {rank}
                </div>

                <div className="w-10 h-10 rounded-full bg-surface-2 flex items-center justify-center">
                  <UserAvatarIcon className="w-5 h-5 text-text-3" />
                </div>

                <div className="flex-1 flex flex-col min-w-0">
                  <span className={`font-bold flex items-center gap-2 truncate ${isMe ? 'text-primary' : 'text-text-1'}`}>
                    {stu.user.name} {isMe && <span className="text-[9px] bg-primary text-white px-2 py-0.5 rounded uppercase tracking-widest font-bold">{t.youBadge}</span>}
                  </span>
                  <span className="text-xs text-text-3 font-mono">{t.levelLabel} {stu.level}</span>
                </div>

                <div className="text-right flex flex-col items-end">
                  <span className="font-mono font-bold text-text-1 flex items-center gap-1.5 text-lg">
                    {stu.xp} <Star className="w-4 h-4 text-accent fill-accent/20" />
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
