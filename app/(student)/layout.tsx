"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, BookOpen, Award, BarChart2, User, Car } from 'lucide-react'

import { XPToast } from '@/components/shared/XPToast'
import { LevelUpOverlay } from '@/components/shared/LevelUpOverlay'
import { BadgeReveal } from '@/components/shared/BadgeReveal'
import { StreakReminder } from '@/components/shared/StreakReminder'
import { useLanguageStore } from '@/store/languageStore'
import { LanguageToggle } from '@/components/shared/LanguageToggle'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { GuidedTour } from '@/components/shared/GuidedTour'

import { useNotifications } from '@/hooks/useNotifications'
import { useXPStore } from '@/lib/stores/xp-store'

type NavTab = {
  id: string
  label: string
  labelHI: string
  labelTE: string
  path: string
  icon: React.ComponentType<{ className?: string }>
  isCenter?: boolean
}

const STUDENT_NAV: NavTab[] = [
  { id: 'nav-home',     label: 'Home',     labelHI: 'होम',      labelTE: 'హోమ్',      path: '/student/dashboard',   icon: Home },
  { id: 'nav-learn',    label: 'Practice', labelHI: 'अभ्यास',   labelTE: 'ప్రాక్టీస్', path: '/student/learn',       icon: BookOpen },
  { id: 'nav-rto',      label: 'RTO Test', labelHI: 'RTO टेस्ट', labelTE: 'RTO టెస్ట్', path: '/student/rto',         icon: Award, isCenter: true },
  { id: 'nav-analysis', label: 'Ranks',    labelHI: 'रैंक',     labelTE: 'ర్యాంక్',    path: '/student/leaderboard', icon: BarChart2 },
  { id: 'nav-profile',  label: 'Profile',  labelHI: 'प्रोफ़ाइल', labelTE: 'ప్రొఫైల్',  path: '/student/profile',     icon: User },
]

const HIDDEN_NAV_PATHS = ['/student/onboarding']

export default function StudentPortalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { language } = useLanguageStore()
  const lang = language.toUpperCase()
  const { addToast } = useXPStore()

  useNotifications()

  const hideNav = HIDDEN_NAV_PATHS.includes(pathname)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)

    const lastResetStr = localStorage.getItem('last_weekly_reset_time')
    const now = new Date()

    const shouldReset = () => {
      if (!lastResetStr) {
        localStorage.setItem('last_weekly_reset_time', Date.now().toString())
        return false
      }
      const lastResetTime = parseInt(lastResetStr, 10)
      if (isNaN(lastResetTime)) {
        localStorage.setItem('last_weekly_reset_time', Date.now().toString())
        return false
      }
      const last = new Date(lastResetTime)
      if (now.getTime() - last.getTime() >= 7 * 24 * 60 * 60 * 1000) return true
      const getStartOfWeek = (d: Date) => {
        const date = new Date(d)
        const day = date.getDay()
        const diff = date.getDate() - day + (day === 0 ? -6 : 1)
        date.setDate(diff)
        date.setHours(0, 0, 0, 0)
        return date.getTime()
      }
      return getStartOfWeek(now) !== getStartOfWeek(last)
    }

    if (shouldReset()) {
      localStorage.removeItem('completed_skills')
      localStorage.removeItem('completed_signs')
      localStorage.setItem('last_weekly_reset_time', Date.now().toString())
      setTimeout(() => {
        addToast({
          title: 'Weekly Refresh',
          description: 'Practice cards and road signs are refreshed for this week.',
          type: 'xp'
        })
      }, 1000)
    }
  }, [addToast])

  const getLabel = (tab: NavTab) => {
    if (!mounted) return tab.label
    if (lang === 'HI') return tab.labelHI
    if (lang === 'TE') return tab.labelTE
    return tab.label
  }

  const isTabActive = (tab: NavTab) => pathname === tab.path || pathname.startsWith(tab.path + '/')

  return (
    <div className="w-full min-h-screen flex flex-col bg-void relative font-body text-text-1 transition-colors duration-200">
      {/* Desktop Top Navigation (replaces awkward mobile bottom bar on large screens) */}
      {!hideNav && (
        <header className="hidden md:block sticky top-0 z-[400] bg-surface/95 backdrop-blur-md border-b border-border">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
            <Link href="/student/dashboard" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center">
                <Car className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-base text-text-1">Sri Guru Student</span>
            </Link>

            <nav aria-label="Student desktop navigation" className="flex items-center gap-1">
              {STUDENT_NAV.map((tab) => {
                const active = isTabActive(tab)
                const Icon = tab.icon
                const label = getLabel(tab)
                return (
                  <Link
                    key={tab.path}
                    href={tab.path}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3.5 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                      active
                        ? 'bg-primary text-white'
                        : 'text-text-2 hover:text-text-1 hover:bg-surface-2'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <LanguageToggle dropdownDirection="down" />
              <ThemeToggle />
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <div className={`flex-1 ${hideNav ? '' : 'pb-24 md:pb-10'}`}>
        {children}
      </div>

      {/* Mobile Bottom Navigation Bar */}
      {!hideNav && (
        <div
          className="md:hidden fixed bottom-0 inset-x-0 z-[400] bg-surface border-t border-border pb-safe"
        >
          <nav
            aria-label="Student mobile navigation"
            className="flex items-center justify-around px-2 h-[72px] max-w-lg mx-auto relative"
          >
            {STUDENT_NAV.map((tab) => {
              const active = isTabActive(tab)
              const Icon = tab.icon
              const label = getLabel(tab)

              if (tab.isCenter) {
                return (
                  <Link
                    key={tab.path}
                    id={tab.id}
                    href={tab.path}
                    aria-label={label}
                    aria-current={active ? 'page' : undefined}
                    className="relative -top-5 flex flex-col items-center justify-center gap-1 min-w-[56px]"
                  >
                    <div
                      className={`w-13 h-13 w-14 h-14 rounded-full flex items-center justify-center shadow-md border-4 border-void transition-transform active:scale-95 ${
                        active ? 'bg-accent text-white' : 'bg-primary text-white'
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <span className={`text-[11px] font-bold leading-none ${active ? 'text-accent' : 'text-text-2'}`}>
                      {label}
                    </span>
                  </Link>
                )
              }

              return (
                <Link
                  key={tab.path}
                  id={tab.id}
                  href={tab.path}
                  aria-label={label}
                  aria-current={active ? 'page' : undefined}
                  className="flex flex-col items-center justify-center min-w-[56px] h-full gap-1 pt-1 relative"
                >
                  {active && (
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[3px] rounded-full bg-primary" />
                  )}
                  <Icon className={`w-5 h-5 ${active ? 'text-primary stroke-[2.4]' : 'text-text-3 stroke-2'}`} />
                  <span className={`text-[11px] font-semibold leading-none ${active ? 'text-primary' : 'text-text-2'}`}>
                    {label}
                  </span>
                </Link>
              )
            })}
          </nav>
        </div>
      )}

      <XPToast />
      <LevelUpOverlay />
      <BadgeReveal />
      <StreakReminder />
      <GuidedTour />
    </div>
  )
}
