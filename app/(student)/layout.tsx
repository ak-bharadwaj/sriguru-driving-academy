"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Home, BookOpen, Award, BarChart2, User, Car, LogIn } from 'lucide-react'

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
  const { status } = useSession()
  const isAuthenticated = status === 'authenticated'
  const { language } = useLanguageStore()
  const lang = language.toUpperCase()
  const { addToast } = useXPStore()

  useNotifications(isAuthenticated)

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
        const currentLang = useLanguageStore.getState().language.toUpperCase()
        addToast({
          title:
            currentLang === 'HI'
              ? 'साप्ताहिक रीफ़्रेश'
              : currentLang === 'TE'
              ? 'వారపు రీఫ్రెష్'
              : 'Weekly Refresh',
          description:
            currentLang === 'HI'
              ? 'इस सप्ताह के अभ्यास कार्ड और सड़क संकेत अपडेट हो गए हैं।'
              : currentLang === 'TE'
              ? 'ఈ వారం ప్రాక్టీస్ కార్డులు మరియు రోడ్ సైన్లు రీఫ్రెష్ అయ్యాయి.'
              : 'Practice cards and road signs are refreshed for this week.',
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

  const visibleTabs: NavTab[] = isAuthenticated
    ? STUDENT_NAV
    : [
        { id: 'nav-home', label: 'Home', labelHI: 'होम', labelTE: 'హోమ్', path: '/', icon: Home },
        { id: 'nav-learn', label: 'Practice', labelHI: 'अभ्यास', labelTE: 'ప్రాక్టీస్', path: '/student/learn', icon: BookOpen },
        { id: 'nav-rto', label: 'RTO Test', labelHI: 'RTO टेस्ट', labelTE: 'RTO టెస్ట్', path: '/student/rto', icon: Award, isCenter: true },
        { id: 'nav-flash', label: 'Cards', labelHI: 'कार्ड', labelTE: 'కార్డ్స్', path: '/student/flashcards', icon: BarChart2 },
        { id: 'nav-signin', label: 'Sign In', labelHI: 'लॉग इन', labelTE: 'లాగిన్', path: '/admin-portal-login', icon: LogIn },
      ]

  const signInLabel = lang === 'HI' ? 'लॉग इन' : lang === 'TE' ? 'లాగిన్' : 'Sign In'

  return (
    <div className="w-full min-h-screen flex flex-col bg-void relative font-body text-text-1 transition-colors duration-200">
      {/* Mobile Frosted Glass Top Utility Bar */}
      {!hideNav && (
        <header className="md:hidden sticky top-0 z-[400] bg-surface/85 backdrop-blur-xl border-b border-border/80 shadow-flagship">
          <div className="px-3.5 h-14 flex items-center justify-between gap-2">
            <Link href={isAuthenticated ? '/student/dashboard' : '/'} className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center shadow-sm shrink-0">
                <Car className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-sm text-text-1 truncate">
                {isAuthenticated
                  ? lang === 'HI'
                    ? 'श्री गुरु छात्र'
                    : lang === 'TE'
                    ? 'శ్రీ గురు విద్యార్థి'
                    : 'Sri Guru Student'
                  : lang === 'HI'
                  ? 'श्री गुरु अभ्यास'
                  : lang === 'TE'
                  ? 'శ్రీ గురు ప్రాక్టీస్'
                  : 'Sri Guru Practice'}
              </span>
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              <LanguageToggle dropdownDirection="down" />
              <ThemeToggle />
              {!isAuthenticated && (
                <Link
                  href="/admin-portal-login"
                  className="px-3 py-2 min-h-[40px] rounded-full bg-primary text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>{signInLabel}</span>
                </Link>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Desktop Frosted Glass Top Navigation */}
      {!hideNav && (
        <header className="hidden md:block sticky top-0 z-[400] bg-surface/85 backdrop-blur-xl border-b border-border/80 shadow-flagship">
          <div className="max-w-6xl mx-auto px-3 lg:px-6 h-16 flex items-center justify-between gap-2 lg:gap-4">
            <Link href={isAuthenticated ? '/student/dashboard' : '/'} className="flex items-center gap-2 lg:gap-2.5 shrink-0 group">
              <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105 shrink-0">
                <Car className="w-4 h-4 lg:w-5 lg:h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm lg:text-base leading-tight text-text-1 whitespace-nowrap">
                  {isAuthenticated ? 'Sri Guru Student' : 'Sri Guru Practice'}
                </span>
                <span className="text-[11px] font-medium text-text-3 leading-none hidden lg:block">
                  {isAuthenticated ? 'Nandyal Portal' : 'Free RTO & Simulators'}
                </span>
              </div>
            </Link>

            <nav aria-label="Student desktop navigation" className="flex items-center gap-1 bg-void/70 border border-border p-1 rounded-2xl">
              {visibleTabs.map((tab) => {
                const active = tab.path === '/' ? pathname === '/' : isTabActive(tab)
                const Icon = tab.icon
                const label = getLabel(tab)
                return (
                  <Link
                    key={tab.path}
                    href={tab.path}
                    aria-current={active ? 'page' : undefined}
                    className={`px-2.5 lg:px-3.5 py-2 rounded-xl text-xs lg:text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 lg:gap-2 transition-all duration-200 active:scale-[0.98] ${
                      active
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-text-2 hover:text-text-1 hover:bg-surface'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{label}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
              <LanguageToggle dropdownDirection="down" />
              <ThemeToggle />
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <div className={`flex-1 ${hideNav ? '' : 'pb-24 md:pb-12'}`}>
        {children}
      </div>

      {/* Mobile Translucent Glass Bottom Navigation Bar */}
      {!hideNav && (
        <div
          className="md:hidden fixed bottom-0 inset-x-0 z-[400] bg-surface/90 backdrop-blur-xl border-t border-border/80 pb-safe shadow-glass"
        >
          <nav
            aria-label="Student mobile navigation"
            className="flex items-center justify-around px-2 h-[72px] max-w-lg mx-auto relative"
          >
            {visibleTabs.map((tab) => {
              const active = tab.path === '/' ? pathname === '/' : isTabActive(tab)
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
                    className="relative -top-5 flex flex-col items-center justify-center gap-1 min-w-[60px]"
                  >
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-void transition-transform duration-200 ease-spring active:scale-95 ${
                        active ? 'bg-accent text-white' : 'bg-primary text-white'
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <span className={`text-[11px] font-bold leading-none whitespace-nowrap ${active ? 'text-accent' : 'text-text-2'}`}>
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
                  className="flex flex-col items-center justify-center min-w-[56px] h-full gap-1 pt-1 relative active:scale-95 transition-transform"
                >
                  {active && (
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[3px] rounded-full bg-primary" />
                  )}
                  <Icon className={`w-5 h-5 ${active ? 'text-primary stroke-[2.4]' : 'text-text-3 stroke-2'}`} />
                  <span className={`text-[11px] font-semibold leading-none whitespace-nowrap ${active ? 'text-primary' : 'text-text-2'}`}>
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
