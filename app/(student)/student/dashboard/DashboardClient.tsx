"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BookOpen,
  FileText,
  Award,
  Calendar,
  TrendingUp,
  Bell,
  X,
  Layers,
  Key,
  Clock,
  ArrowRight,
  Gauge,
  Megaphone
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useXPStore } from '@/lib/stores/xp-store'
import { useLanguageStore } from '@/store/languageStore'
import { useNotifications } from '@/hooks/useNotifications'
import toast from 'react-hot-toast'

const DASHBOARD_DICT = {
  EN: {
    welcomeBack: "Welcome back,",
    courseProgress: "Course Readiness",
    totalCompletion: "Driving Skills & Milestones",
    done: "Complete",
    level: "Level",
    streak: "Streak",
    cards: "Skills",
    attend: "Attend",
    interactivePractice: "Interactive Practice",
    simTitle: "Driving Simulators",
    simDesc: "Practice clutch, steering & parallel parking",
    flashTitle: "Road Sign Flashcards",
    flashDesc: "Flip & master official Indian road signs",
    rtoExamTitle: "RTO Mock Exam",
    rtoExamDesc: "15-question timed or relaxed practice test",
    learningHub: "More Tools & Schedule",
    theoryMods: "Theory Q&A & Drills",
    theoryDesc: "Step-by-step road rules and safety guides.",
    rtoHub: "Signboards Grid",
    rtoDesc: "Browse road signs by category.",
    schedule: "Daily Plan & Attendance",
    schedDesc: "View your class timings and test dates.",
    achievements: "Earned Badges",
    achDesc: "Check your milestones and awards.",
    nextSessionTitle: "Upcoming Lesson",
    noSessions: "No upcoming session scheduled yet",
    bookLesson: "Book or manage batch",
    feedbackTitle: "Congratulations!",
    feedbackDesc: "You have completed your driving course. We'd love to hear about your experience.",
    rateExp: "Rate your experience",
    comments: "Any comments? (Optional)",
    placeholder: "How was your instructor?",
    submitBtn: "Submit & Claim Badge",
    skipBtn: "Skip for now",
    submitting: "Submitting...",
    instructor: "Instructor",
    attendanceVerification: "Class Attendance Code",
    attendanceOtpDesc: "Share this 6-digit code with your instructor during your driving lesson.",
    generateOtp: "Get Attendance Code",
    generating: "Generating...",
    otpExpires: "Expires in"
  },
  HI: {
    welcomeBack: "वापसी पर स्वागत है,",
    courseProgress: "कोर्स प्रगति",
    totalCompletion: "ड्राइविंग कौशल और मील के पत्थर",
    done: "पूर्ण",
    level: "स्तर",
    streak: "स्ट्रीक",
    cards: "कौशल",
    attend: "उपस्थिति",
    interactivePractice: "इंटरएक्टिव अभ्यास",
    simTitle: "ड्राइविंग सिमुलेटर",
    simDesc: "क्लच, स्टीयरिंग और पैरेलल पार्किंग का अभ्यास करें",
    flashTitle: "सड़क संकेत फ्लैशकार्ड",
    flashDesc: "आधिकारिक भारतीय सड़क संकेत सीखें",
    rtoExamTitle: "RTO मॉक परीक्षा",
    rtoExamDesc: "15 प्रश्नों का टाइम्ड या बिना टाइमर टेस्ट",
    learningHub: "अन्य टूल और समय-सारणी",
    theoryMods: "थ्योरी प्रश्न और अभ्यास",
    theoryDesc: "चरण-दर-चरण सड़क नियम और सुरक्षा गाइड।",
    rtoHub: "साइनबोर्ड ग्रिड",
    rtoDesc: "श्रेणी के अनुसार सड़क संकेत देखें।",
    schedule: "दैनिक योजना और उपस्थिति",
    schedDesc: "अपनी क्लास का समय और टेस्ट तारीख देखें।",
    achievements: "उपलब्धियां और बैज",
    achDesc: "अपने अर्जित बैज और प्रगति देखें।",
    nextSessionTitle: "आगामी क्लास",
    noSessions: "अभी कोई आगामी सत्र तय नहीं है",
    bookLesson: "बैच बुक या प्रबंधित करें",
    feedbackTitle: "बधाई हो!",
    feedbackDesc: "आपने अपना ड्राइविंग कोर्स पूरा कर लिया है। कृपया अपना अनुभव साझा करें।",
    rateExp: "अपने अनुभव को रेट करें",
    comments: "कोई टिप्पणी? (वैकल्पिक)",
    placeholder: "आपके प्रशिक्षक कैसे थे?",
    submitBtn: "सबमिट करें और बैज प्राप्त करें",
    skipBtn: "अभी के लिए छोड़ें",
    submitting: "सबमिट किया जा रहा है...",
    instructor: "प्रशिक्षक",
    attendanceVerification: "क्लास उपस्थिति कोड",
    attendanceOtpDesc: "अपनी क्लास के दौरान यह 6-अंकीय कोड अपने प्रशिक्षक को दिखाएं।",
    generateOtp: "उपस्थिति कोड बनाएं",
    generating: "जनरेट किया जा रहा है...",
    otpExpires: "समाप्ति समय"
  },
  TE: {
    welcomeBack: "తిరిగి స్వాగతం,",
    courseProgress: "కోర్సు పురోగతి",
    totalCompletion: "డ్రైవింగ్ నైపుణ్యాలు & మైలురాళ్ళు",
    done: "పూర్తి",
    level: "స్థాయి",
    streak: "స్ట్రీక్",
    cards: "నైపుణ్యాలు",
    attend: "హాజరు",
    interactivePractice: "ఇంటరాక్టివ్ ప్రాక్టీస్",
    simTitle: "డ్రైవింగ్ సిమ్యులేటర్లు",
    simDesc: "క్లచ్, స్టీరింగ్ & పార్కింగ్ ప్రాక్టీస్ చేయండి",
    flashTitle: "రోడ్ సైన్ ఫ్లాష్‌కార్డులు",
    flashDesc: "భారతీయ ట్రాఫిక్ గుర్తులను సులభంగా నేర్చుకోండి",
    rtoExamTitle: "RTO మాక్ పరీక్ష",
    rtoExamDesc: "15 ప్రశ్నల టైమ్డ్ లేదా రిలాక్స్డ్ టెస్ట్",
    learningHub: "మరిన్ని టూల్స్ & షెడ్యూల్",
    theoryMods: "థియరీ ప్రశ్నలు & పాఠాలు",
    theoryDesc: "దశల వారీ రోడ్ నియమాలు మరియు భద్రతా సూచనలు.",
    rtoHub: "సైన్‌బోర్డ్స్ గ్రిడ్",
    rtoDesc: "వర్గం ప్రకారం రోడ్ సైన్లు చూడండి.",
    schedule: "రోజువారీ ప్లాన్ & హాజరు",
    schedDesc: "మీ క్లాస్ సమయాలు మరియు పరీక్ష తేదీలు చూడండి.",
    achievements: "బ్యాడ్జ్‌లు & విజయాలు",
    achDesc: "మీరు సాధించిన బ్యాడ్జ్‌లను చూడండి.",
    nextSessionTitle: "తదుపరి క్లాస్",
    noSessions: "ఇంకా ఏ సెషన్ షెడ్యూల్ కాలేదు",
    bookLesson: "బ్యాచ్ బుక్ చేయండి",
    feedbackTitle: "అభినందనలు!",
    feedbackDesc: "మీరు మీ డ్రైవింగ్ కోర్సును పూర్తి చేసారు. మీ అనుభవాన్ని పంచుకోండి.",
    rateExp: "మీ అనుభవాన్ని రేట్ చేయండి",
    comments: "వ్యాఖ్యలు? (ఐచ్ఛికం)",
    placeholder: "మీ బోధకుడు ఎలా నేర్పించారు?",
    submitBtn: "సమర్పించండి & బ్యాడ్జ్ పొందండి",
    skipBtn: "ఇప్పుడే వదిలేయండి",
    submitting: "సమర్పిస్తోంది...",
    instructor: "బోధకుడు",
    attendanceVerification: "క్లాస్ హాజరు కోడ్",
    attendanceOtpDesc: "డ్రైవింగ్ క్లాస్ సమయంలో ఈ 6-అంకెల కోడ్‌ను మీ బోధకుడికి చెప్పండి.",
    generateOtp: "హాజరు కోడ్ పొందండి",
    generating: "జనరేట్ అవుతోంది...",
    otpExpires: "గడువు"
  },
}

interface RoadmapPhaseData {
  phase: string
  total: number
  completed: number
  percent: number
}

interface StudentDashboardProps {
  initialDbData: {
    isMock?: boolean
    student: {
      id: string
      name: string
      email: string
      avatarUrl: string | null
      xp: number
      level: number
      streakDays: number
      instructorName: string
      status: string
      hasProvidedFeedback: boolean
    }
    nextSession: {
      id: string
      scheduledAt: string
      lessonType: string
      instructorName: string
    } | null
    pendingBooking?: {
      id: string
      status: string
      trainingType: string
      slot: {
        dayOfWeek: string
        time: string
      } | null
    } | null
    drivingTests: {
      id: string
      testDate: string
      type: string
      testCenter: string
    }[]
    roadmapProgress: RoadmapPhaseData[]
    quickStats: {
      totalAttended: number
      attendanceRate: number
      quizAccuracy: number
      cardsCompleted: number
    }
    recentBadges: {
      id: string
      name: string
      description: string
      icon: string
      earnedAt: string
    }[]
    announcements: {
      id: string
      title: string
      message: string
      createdAt: string
    }[]
  }
}

export default function DashboardClient({ initialDbData }: StudentDashboardProps) {
  const [dbData] = useState(initialDbData)
  const { language } = useLanguageStore()
  const activeLang = language.toUpperCase() as keyof typeof DASHBOARD_DICT
  const t = DASHBOARD_DICT[activeLang] || DASHBOARD_DICT.EN

  const { unreadCount } = useNotifications()

  const [dismissedAnnouncements, setDismissedAnnouncements] = useState<string[]>([])
  const [currentDate, setCurrentDate] = useState('')
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [otpCode, setOtpCode] = useState<string | null>(null)
  const [generatingOtp, setGeneratingOtp] = useState(false)
  const [otpCountdown, setOtpCountdown] = useState<number>(0)

  const [feedbackRating, setFeedbackRating] = useState(0)
  const [feedbackComment, setFeedbackComment] = useState('')
  const [submittingFeedback, setSubmittingFeedback] = useState(false)
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)

  const { setPendingBadgeReveal } = useXPStore()

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }))
    const saved = localStorage.getItem('student_dismissed_announcements')
    if (saved) {
      try {
        setDismissedAnnouncements(JSON.parse(saved))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  useEffect(() => {
    if (otpCountdown <= 0) return
    const interval = setInterval(() => {
      setOtpCountdown((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [otpCountdown])

  const handleGenerateOtp = async () => {
    if (dbData.isMock) {
      setOtpCode('582910')
      setOtpCountdown(900)
      return
    }

    setGeneratingOtp(true)
    try {
      const res = await fetch('/api/student/attendance-otp', { method: 'POST' })
      const data = await res.json()
      if (res.ok) {
        setOtpCode(data.otp)
        const secondsRemaining = Math.max(0, Math.floor((new Date(data.expiresAt).getTime() - Date.now()) / 1000))
        setOtpCountdown(secondsRemaining)
      } else {
        toast.error(data.error || 'Failed to generate code')
      }
    } catch (e) {
      console.error(e)
      toast.error('An error occurred while generating code.')
    } finally {
      setGeneratingOtp(false)
    }
  }

  const formatCountdown = (sec: number) => {
    const mins = Math.floor(sec / 60)
    const secs = sec % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const dismissAnnouncement = (id: string) => {
    const updated = [...dismissedAnnouncements, id]
    setDismissedAnnouncements(updated)
    localStorage.setItem('student_dismissed_announcements', JSON.stringify(updated))
  }

  const activeAnnouncements = dbData.announcements.filter(
    (a) => !dismissedAnnouncements.includes(a.id)
  )

  const student = dbData.student
  const nextSession = dbData.nextSession

  const totalCards = dbData.roadmapProgress.reduce((acc, curr) => acc + curr.total, 0)
  const completedCards = dbData.roadmapProgress.reduce((acc, curr) => acc + curr.completed, 0)
  const overallPercent = totalCards > 0 ? Math.round((completedCards / totalCards) * 100) : 0
  const radius = 50
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (overallPercent / 100) * circumference

  useEffect(() => {
    if ((overallPercent === 100 || student.status === 'COMPLETED') && !student.hasProvidedFeedback && !feedbackSubmitted) {
      setShowFeedbackModal(true)
    }
  }, [overallPercent, student.status, student.hasProvidedFeedback, feedbackSubmitted])

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (feedbackRating === 0) return
    setSubmittingFeedback(true)
    try {
      const res = await fetch('/api/student/course-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: feedbackRating, comment: feedbackComment })
      })
      if (res.ok) {
        setFeedbackSubmitted(true)
        setShowFeedbackModal(false)
        const data = await res.json()
        if (data.badgeAwarded) {
          setPendingBadgeReveal({
            id: data.badgeAwarded.id,
            name: data.badgeAwarded.name,
            description: data.badgeAwarded.description,
            icon: data.badgeAwarded.icon,
            unlockedAt: new Date().toISOString(),
            customImage: data.badgeAwarded.customImage
          })
        }
      }
    } catch (err) {
      console.error(err)
    }
    setSubmittingFeedback(false)
  }

  return (
    <div className="min-h-screen bg-void text-text-1 font-body relative pb-28 md:pb-12 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex flex-col gap-6">
        {/* Top Cockpit Header Bar */}
        <header className="bg-surface border border-border rounded-3xl p-5 sm:p-6 shadow-flagship flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-border bg-primary/10 shrink-0">
              {student.avatarUrl ? (
                <Image src={student.avatarUrl} alt={student.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-primary text-xl font-bold font-display">
                  {student.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-text-2">{t.welcomeBack}</p>
              <h1 className="text-xl sm:text-2xl font-bold font-display text-text-1 truncate">
                {student.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-text-3">
                <span>{currentDate}</span>
                <span>•</span>
                <span className="font-medium text-text-2">{t.instructor}: {student.instructorName}</span>
              </div>
            </div>
          </div>

          <Link
            href="/student/notifications"
            aria-label="Notifications"
            className="relative h-10 w-10 bg-surface-2 hover:bg-border/60 border border-border rounded-full flex items-center justify-center transition-colors shrink-0"
          >
            <Bell className="w-4 h-4 text-text-1" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger rounded-full border-2 border-surface text-[10px] font-bold flex items-center justify-center text-white">
                {unreadCount}
              </span>
            )}
          </Link>
        </header>

        {/* Announcements */}
        {activeAnnouncements.length > 0 && (
          <div className="space-y-2.5">
            {activeAnnouncements.slice(0, 2).map((ann) => (
              <div
                key={ann.id}
                className="bg-primary/10 border border-primary/25 rounded-2xl px-4 py-3.5 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <Megaphone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-text-1">{ann.title}</div>
                    <p className="text-xs sm:text-sm text-text-2 mt-0.5">{ann.message}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dismissAnnouncement(ann.id)}
                  aria-label="Dismiss announcement"
                  className="p-1 text-text-3 hover:text-text-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Top Row: Course Readiness Ring + Next Session & Attendance OTP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Course Readiness Card */}
          <div className="lg:col-span-7 bg-surface border border-border rounded-3xl p-6 sm:p-7 shadow-flagship flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold font-display text-text-1">{t.courseProgress}</h2>
                <p className="text-xs sm:text-sm text-text-2 mt-0.5">{t.totalCompletion}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-bold tabular-nums">
                {student.xp} XP
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 my-5">
              <div className="relative flex items-center justify-center shrink-0">
                <svg width="132" height="132" viewBox="0 0 120 120" className="transform -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="rgb(var(--color-border))"
                    strokeWidth="9"
                    fill="none"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="url(#flagshipGradient)"
                    strokeWidth="9"
                    fill="none"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: circumference,
                      strokeDashoffset: strokeDashoffset,
                      transition: 'stroke-dashoffset 0.7s ease-out'
                    }}
                  />
                  <defs>
                    <linearGradient id="flagshipGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgb(var(--color-primary))" />
                      <stop offset="100%" stopColor="rgb(var(--color-success))" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-display font-bold tabular-nums text-text-1">{overallPercent}%</span>
                  <span className="text-[11px] text-text-3 font-semibold">{t.done}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full">
                <div className="bg-void border border-border rounded-2xl p-3.5">
                  <span className="text-xs text-text-3 font-medium block">{t.level}</span>
                  <span className="text-lg font-bold font-mono tabular-nums text-text-1">{student.level}</span>
                </div>
                <div className="bg-void border border-border rounded-2xl p-3.5">
                  <span className="text-xs text-text-3 font-medium block">{t.streak}</span>
                  <span className="text-lg font-bold font-mono tabular-nums text-accent">{student.streakDays}d</span>
                </div>
                <div className="bg-void border border-border rounded-2xl p-3.5">
                  <span className="text-xs text-text-3 font-medium block">{t.cards}</span>
                  <span className="text-lg font-bold font-mono tabular-nums text-text-1">{completedCards}</span>
                </div>
                <div className="bg-void border border-border rounded-2xl p-3.5">
                  <span className="text-xs text-text-3 font-medium block">{t.attend}</span>
                  <span className="text-lg font-bold font-mono tabular-nums text-success">{dbData.quickStats.attendanceRate}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Next Session + Attendance OTP */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-surface border border-border rounded-3xl p-5 sm:p-6 shadow-flagship flex-1 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">{t.nextSessionTitle}</span>
                <Calendar className="w-4 h-4 text-primary" />
              </div>

              {nextSession ? (
                <div>
                  <div className="font-display text-lg font-bold text-text-1">
                    {nextSession.lessonType}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-2 mt-1">
                    <Clock className="w-4 h-4 text-text-3" />
                    <span>{new Date(nextSession.scheduledAt).toLocaleString()}</span>
                  </div>
                  <div className="text-xs text-text-3 mt-1">
                    {t.instructor}: {nextSession.instructorName}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-sm font-medium text-text-2">{t.noSessions}</div>
                  <Link href="/student/schedule" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline mt-2">
                    <span>{t.bookLesson}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>

            <div className="bg-surface border border-border rounded-3xl p-5 sm:p-6 shadow-flagship flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold font-display text-text-1">{t.attendanceVerification}</span>
                <Key className="w-4 h-4 text-accent" />
              </div>
              <p className="text-xs text-text-2 leading-relaxed">{t.attendanceOtpDesc}</p>

              {otpCode && otpCountdown > 0 ? (
                <div className="bg-void border border-primary/30 rounded-2xl p-3.5 flex items-center justify-between">
                  <span className="font-mono tabular-nums text-2xl font-bold tracking-widest text-primary">
                    {otpCode}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-text-2">
                    {t.otpExpires}: {formatCountdown(otpCountdown)}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleGenerateOtp}
                  disabled={generatingOtp}
                  className="w-full py-2.5 px-4 rounded-xl bg-surface-2 hover:bg-border/60 border border-border text-text-1 text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  {generatingOtp ? t.generating : t.generateOtp}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Practice Bento Grid */}
        <section>
          <h2 className="text-lg sm:text-xl font-bold font-display text-text-1 mb-4 px-1">{t.interactivePractice}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/student/rto"
              className="group bg-surface border border-border hover:border-primary/50 rounded-3xl p-6 shadow-flagship hover:shadow-flagship-hover transition-all duration-200 ease-spring hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-text-1 group-hover:text-primary transition-colors">
                  {t.rtoExamTitle}
                </h3>
                <p className="text-sm text-text-2 mt-1 leading-relaxed">{t.rtoExamDesc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <span>Start</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              href="/student/flashcards"
              className="group bg-surface border border-border hover:border-primary/50 rounded-3xl p-6 shadow-flagship hover:shadow-flagship-hover transition-all duration-200 ease-spring hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-text-1 group-hover:text-primary transition-colors">
                  {t.flashTitle}
                </h3>
                <p className="text-sm text-text-2 mt-1 leading-relaxed">{t.flashDesc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <span>Flip Cards</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              href="/student/learn"
              className="group bg-surface border border-border hover:border-primary/50 rounded-3xl p-6 shadow-flagship hover:shadow-flagship-hover transition-all duration-200 ease-spring hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-success/10 text-success flex items-center justify-center">
                <Gauge className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-text-1 group-hover:text-primary transition-colors">
                  {t.simTitle}
                </h3>
                <p className="text-sm text-text-2 mt-1 leading-relaxed">{t.simDesc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <span>Open Sims</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </section>

        {/* Secondary Tools */}
        <section>
          <h2 className="text-base sm:text-lg font-bold font-display text-text-1 mb-3 px-1">{t.learningHub}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: t.theoryMods, desc: t.theoryDesc, icon: BookOpen, path: '/student/learn' },
              { name: t.rtoHub, desc: t.rtoDesc, icon: FileText, path: '/student/rto' },
              { name: t.schedule, desc: t.schedDesc, icon: Calendar, path: '/student/schedule' },
              { name: t.achievements, desc: t.achDesc, icon: Award, path: '/student/badges' }
            ].map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className="group bg-surface border border-border hover:border-primary/40 rounded-2xl p-4 sm:p-5 shadow-flagship flex items-center gap-4 transition-all duration-200 active:scale-[0.99]"
                >
                  <div className="w-11 h-11 rounded-xl bg-surface-2 text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-text-1 group-hover:text-primary transition-colors truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-text-2 mt-0.5 line-clamp-1">{item.desc}</p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-text-3 group-hover:text-primary rotate-45 shrink-0" />
                </Link>
              )
            })}
          </div>
        </section>
      </div>

      {/* Course Completion Feedback Modal */}
      <AnimatePresence>
        {showFeedbackModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-surface border border-border rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-glass relative overflow-hidden"
            >
              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-success/20">
                  <Award className="w-7 h-7 text-success" />
                </div>
                <h2 className="text-2xl font-bold font-display text-text-1">{t.feedbackTitle}</h2>
                <p className="text-sm text-text-2 mt-2">{t.feedbackDesc}</p>
              </div>

              <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-text-3">{t.rateExp}</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFeedbackRating(star)}
                        className="p-2 transition-transform hover:scale-110"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="30"
                          height="30"
                          viewBox="0 0 24 24"
                          fill={feedbackRating >= star ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`w-8 h-8 ${feedbackRating >= star ? "text-amber-400 fill-amber-400" : "text-text-3 opacity-50"}`}
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-text-2">{t.comments}</label>
                  <textarea
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    className="w-full h-24 bg-void border border-border rounded-xl p-3.5 text-sm text-text-1 focus:border-primary outline-none resize-none"
                    placeholder={t.placeholder}
                  />
                </div>

                <button
                  type="submit"
                  disabled={feedbackRating === 0 || submittingFeedback}
                  className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {submittingFeedback ? t.submitting : t.submitBtn}
                </button>

                <button
                  type="button"
                  onClick={() => setShowFeedbackModal(false)}
                  className="w-full py-2 text-xs font-semibold text-text-3 hover:text-text-1 transition-colors"
                >
                  {t.skipBtn}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
