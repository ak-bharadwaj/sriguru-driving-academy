"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  BookOpen,
  Award,
  Sparkles,
  Flame,
  FileCheck,
  Check,
  Smartphone,
  Download,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  Info,
  Car
} from 'lucide-react'
import { signIn } from 'next-auth/react'
import { Capacitor } from '@capacitor/core'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { LanguageToggle } from '@/components/shared/LanguageToggle'

interface Question {
  q: string
  options: string[]
  ans: number
  exp: string
}

const SAMPLE_QUESTIONS: Question[] = [
  {
    q: "What does a circular sign with a red border and the number '50' inside mean?",
    options: [
      "Recommended speed is 50 km/h",
      "Strict maximum speed limit of 50 km/h (Mandatory)",
      "Minimum speed limit of 50 km/h",
      "Speed limit for heavy vehicles only"
    ],
    ans: 1,
    exp: "Red circular borders indicate mandatory instructions. The number 50 represents the legal maximum speed limit you must not exceed."
  },
  {
    q: "You are approaching a zebra crossing and pedestrians are waiting to cross. What should you do?",
    options: [
      "Sound your horn to warn them and pass quickly",
      "Slow down slightly but maintain your path",
      "Stop the vehicle, wait for pedestrians to cross, then proceed safely",
      "Flash your headlights to tell them to cross"
    ],
    ans: 2,
    exp: "Zebra crossings give absolute right-of-way to pedestrians. You must bring your vehicle to a complete stop and allow them to cross."
  },
  {
    q: "What is the shape of a warning or cautionary traffic sign in India?",
    options: [
      "Octagonal",
      "Circular",
      "Rectangular",
      "Equilateral Triangular"
    ],
    ans: 3,
    exp: "All warning/cautionary signs are equilateral triangles pointing upwards, designed to alert drivers of road conditions ahead."
  }
]

export default function RTOExamLanding() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0) // 0: intro, 1: quiz, 2: results
  const [qIndex, setQIndex] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)

  const handleStartQuiz = () => {
    setCurrentStep(1)
    setQIndex(0)
    setSelectedOpt(null)
    setIsAnswered(false)
    setScore(0)
  }

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return
    setSelectedOpt(index)
  }

  const handleSubmitAnswer = () => {
    if (selectedOpt === null || isAnswered) return
    const correct = selectedOpt === SAMPLE_QUESTIONS[qIndex].ans
    if (correct) setScore(prev => prev + 1)
    setIsAnswered(true)
  }

  const handleNextQuestion = () => {
    if (qIndex < SAMPLE_QUESTIONS.length - 1) {
      setQIndex(prev => prev + 1)
      setSelectedOpt(null)
      setIsAnswered(false)
    } else {
      setCurrentStep(2)
    }
  }

  const activeQuestion = SAMPLE_QUESTIONS[qIndex]

  return (
    <div className="min-h-screen bg-void text-text-1 relative overflow-x-hidden font-body pb-24 transition-colors duration-200">
      {/* Clean Flagship Header */}
      <header className="w-full bg-surface/90 backdrop-blur-xl border-b border-border py-3.5 px-4 sm:px-6 sticky top-0 z-50 shadow-flagship">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-text-1 truncate">
                Sri Guru RTO Prep
              </span>
              <span className="text-[11px] text-text-3 hidden sm:block leading-none">
                Free Learner License Study Portal
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="https://srigurudrivingschool.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-2 border border-border text-xs font-semibold text-text-2 hover:text-text-1 hover:border-primary/40 transition-colors"
            >
              <span>Driving School</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <LanguageToggle dropdownDirection="down" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => router.push('/login')}
              className="px-3.5 sm:px-4 h-10 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-xs sm:text-sm transition-colors shadow-sm whitespace-nowrap"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* Practical Driving Notice Banner */}
      <div className="max-w-4xl mx-auto px-4 pt-6">
        <a
          href="https://srigurudrivingschool.in"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full p-3.5 sm:p-4 bg-accent/10 border border-accent/30 rounded-2xl flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-accent hover:border-accent/60 transition-colors group"
        >
          <span>Want hands-on car driving classes in Nandyal? Visit Sri Guru Driving Academy</span>
          <ChevronRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>

      {/* Hero Title Area */}
      <div className="max-w-5xl mx-auto px-4 pt-8 sm:pt-12 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/30 text-xs font-mono text-success uppercase tracking-wider font-bold mb-5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>100% Free RTO Learning License Practice</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-text-1 max-w-4xl mx-auto leading-tight">
          Pass Your RTO Learner Test on the{' '}
          <span className="text-primary">First Attempt</span>
        </h1>

        <p className="text-text-2 text-sm sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
          Clear traffic sign lessons, interactive driving practice guides, and timed mock exams designed in simple language for every learner.
        </p>

        {/* Direct Quick Access Bar */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => router.push('/rto')}
            className="px-5 py-3 min-h-[44px] rounded-xl bg-surface border border-border hover:border-primary/50 text-text-1 text-sm font-semibold shadow-flagship transition-colors inline-flex items-center gap-2"
          >
            <Award className="w-4 h-4 text-primary" />
            <span>Open Full RTO Mock Exam</span>
          </button>
          <button
            type="button"
            onClick={() => router.push('/learn')}
            className="px-5 py-3 min-h-[44px] rounded-xl bg-surface border border-border hover:border-primary/50 text-text-1 text-sm font-semibold shadow-flagship transition-colors inline-flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-accent" />
            <span>Driving Simulators &amp; Guides</span>
          </button>
        </div>
      </div>

      {/* Interactive Demo Exam Card */}
      <div className="max-w-3xl mx-auto px-4 mt-10 relative z-10">
        <div className="bg-surface border border-border shadow-flagship rounded-3xl overflow-hidden">
          <AnimatePresence mode="wait">
            {/* Step 0: Intro */}
            {currentStep === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="p-6 sm:p-10 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto mb-5">
                  <FileCheck className="w-7 h-7" />
                </div>
                <h2 className="text-xl sm:text-2xl font-display font-bold text-text-1 mb-2.5">
                  Try a Quick 3-Question Practice Check
                </h2>
                <p className="text-text-2 text-sm max-w-md mx-auto mb-7">
                  See how real RTO questions work right now. No account or signup needed.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <button
                    type="button"
                    onClick={handleStartQuiz}
                    className="w-full sm:w-auto px-7 py-3.5 min-h-[44px] bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors shadow-flagship flex items-center justify-center gap-2"
                  >
                    <span>Start 3-Question Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push('/login')}
                    className="w-full sm:w-auto px-7 py-3.5 min-h-[44px] bg-surface-2 hover:bg-border/40 text-text-1 border border-border rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Student Sign In / Portal</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 1: Active Quiz */}
            {currentStep === 1 && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="p-6 sm:p-9"
              >
                <div className="flex justify-between items-center mb-4 text-xs font-mono text-text-3">
                  <span>QUESTION {qIndex + 1} OF {SAMPLE_QUESTIONS.length}</span>
                  <span>{Math.round(((qIndex + 1) / SAMPLE_QUESTIONS.length) * 100)}% COMPLETE</span>
                </div>
                <div className="w-full h-2 bg-surface-2 rounded-full mb-7 overflow-hidden border border-border">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${((qIndex + 1) / SAMPLE_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-text-1 mb-5 leading-snug">
                  {activeQuestion.q}
                </h3>

                <div className="flex flex-col gap-3">
                  {activeQuestion.options.map((opt, idx) => {
                    let btnStyle = 'bg-surface-2 border-border hover:border-primary/50 text-text-1'
                    let badge = null

                    if (selectedOpt === idx) {
                      btnStyle = 'bg-primary/10 border-primary text-primary font-semibold'
                    }

                    if (isAnswered) {
                      if (idx === activeQuestion.ans) {
                        btnStyle = 'bg-success/10 border-success text-success font-semibold'
                        badge = <CheckCircle2 className="w-5 h-5 shrink-0 text-success" />
                      } else if (selectedOpt === idx) {
                        btnStyle = 'bg-danger/10 border-danger text-danger font-semibold'
                        badge = <XCircle className="w-5 h-5 shrink-0 text-danger" />
                      } else {
                        btnStyle = 'bg-surface-2/60 opacity-50 border-border cursor-default text-text-3'
                      }
                    }

                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        disabled={isAnswered}
                        className={`w-full p-4 min-h-[48px] rounded-2xl border text-left text-sm font-medium transition-all duration-200 flex items-center justify-between gap-4 ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {badge}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-7 pt-5 border-t border-border">
                  {!isAnswered ? (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleSubmitAnswer}
                        disabled={selectedOpt === null}
                        className="px-6 py-3 min-h-[44px] bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm"
                      >
                        Check Answer
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <div className="p-4 bg-surface-2 rounded-2xl border border-border text-sm leading-relaxed">
                        <p className="text-xs font-mono font-bold text-primary mb-1 uppercase tracking-wider">Explanation</p>
                        <p className="text-text-1">{activeQuestion.exp}</p>
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="px-6 py-3 min-h-[44px] bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm flex items-center gap-2"
                        >
                          <span>{qIndex === SAMPLE_QUESTIONS.length - 1 ? 'Finish & See Results' : 'Next Question'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 2: Results & CTA */}
            {currentStep === 2 && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="p-7 sm:p-10 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-success/10 border border-success/20 text-success flex items-center justify-center mx-auto mb-5">
                  <Award className="w-8 h-8" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-text-1 mb-2">
                  Demo Score: {score} / {SAMPLE_QUESTIONS.length}
                </h2>
                <p className="text-text-2 text-sm max-w-md mx-auto mb-7">
                  {score === SAMPLE_QUESTIONS.length
                    ? "Great score! Sign in or open the full RTO practice test to unlock all questions."
                    : "Good effort! Review traffic signs and take unlimited mock exams to prepare for your test."}
                </p>

                <div className="p-5 bg-surface-2 border border-border rounded-2xl mb-7 text-left">
                  <h3 className="font-bold text-text-1 mb-3 text-xs font-mono uppercase tracking-widest">Included Free Inside the Portal:</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-text-2">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success shrink-0" />
                      <span>Complete RTO Question Bank</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success shrink-0" />
                      <span>Timed Mock RTO Exams</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success shrink-0" />
                      <span>Interactive Driving Practice</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success shrink-0" />
                      <span>English, Hindi &amp; Telugu Support</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3 max-w-md mx-auto">
                  <button
                    type="button"
                    onClick={() => {
                      if (Capacitor.isNativePlatform()) {
                        router.push('/login')
                      } else {
                        signIn('google', { callbackUrl: '/dashboard' })
                      }
                    }}
                    className="w-full py-3.5 min-h-[48px] bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors shadow-flagship flex items-center justify-center gap-2"
                  >
                    <span>Continue with Google</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push('/login')}
                    className="w-full py-3.5 min-h-[48px] bg-surface-2 hover:bg-border/40 text-text-1 border border-border rounded-xl font-semibold text-sm transition-colors"
                  >
                    Sign In with Student Email
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Key App Capabilities */}
      <div className="max-w-5xl mx-auto px-4 mt-16">
        <p className="text-center text-xs font-mono uppercase tracking-widest text-primary font-bold mb-6">
          Built For Easy Exam Preparation
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 bg-surface border border-border rounded-2xl shadow-flagship">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold font-display text-text-1 mb-1.5">Step-by-Step Driving Lessons</h3>
            <p className="text-text-2 text-sm leading-relaxed">
              Clear illustrated cards covering clutch control, gear shifting, traffic rules, and road safety checks.
            </p>
          </div>
          <div className="p-6 bg-surface border border-border rounded-2xl shadow-flagship">
            <div className="w-10 h-10 rounded-xl bg-success/10 border border-success/20 text-success flex items-center justify-center mb-4">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold font-display text-text-1 mb-1.5">Timed RTO Mock Exams</h3>
            <p className="text-text-2 text-sm leading-relaxed">
              Practice tests patterned after real Indian RTO exam rules so you walk in confident and prepared.
            </p>
          </div>
          <div className="p-6 bg-surface border border-border rounded-2xl shadow-flagship">
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center mb-4">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold font-display text-text-1 mb-1.5">Interactive Parking Practice</h3>
            <p className="text-text-2 text-sm leading-relaxed">
              Visual parking, hill hold, mirror checking, and rain braking guides you can try right on your screen.
            </p>
          </div>
        </div>
      </div>

      {/* Android App Download Section */}
      <div className="max-w-4xl mx-auto px-4 mt-16">
        <div className="bg-surface border border-border rounded-3xl p-6 sm:p-9 shadow-flagship">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex-1 flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-success/10 border border-success/30 text-xs font-mono text-success uppercase tracking-wider font-bold rounded-full self-start">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Official Android App</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-text-1">Practice Anywhere on Android</h2>
              <p className="text-text-2 text-sm leading-relaxed max-w-xl">
                Download the official Sri Guru RTO Study Android app for quick mock tests and traffic sign revision from your phone.
              </p>
            </div>

            <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
              <a
                href="/downloads/app-release.apk"
                download
                className="w-full md:w-auto px-7 py-4 min-h-[48px] bg-success hover:bg-success/90 text-white rounded-xl text-center font-semibold text-sm shadow-flagship transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Android APK</span>
              </a>
              <span className="text-xs text-center font-mono text-text-3">v1.0.0 Signed Release</span>
            </div>
          </div>

          <div className="mt-7 pt-6 border-t border-border flex flex-col gap-3">
            <div className="flex gap-3 items-start p-4 bg-success/5 border border-success/20 rounded-2xl">
              <ShieldCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-success uppercase tracking-wider font-mono">Safe &amp; Ad-Free</h3>
                <p className="text-xs text-text-2 leading-relaxed">
                  Zero third-party ads and no unnecessary phone permissions (no contacts, camera, or location access required).
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start p-4 bg-surface-2 border border-border rounded-2xl">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-text-1 uppercase tracking-wider font-mono">How to Install the APK on Android</h3>
                <ol className="text-xs text-text-2 list-decimal list-inside pl-1 mt-1 flex flex-col gap-1">
                  <li>Tap the downloaded APK file in your notifications or Downloads folder.</li>
                  <li>If prompted by Android Play Protect, tap <strong className="text-text-1">&ldquo;More details&rdquo;</strong>.</li>
                  <li>Tap <strong className="text-success">&ldquo;Install anyway&rdquo;</strong> to finish setup.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
