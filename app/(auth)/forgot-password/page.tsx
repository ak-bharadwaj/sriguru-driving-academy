"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { LanguageToggle } from '@/components/shared/LanguageToggle'

const FORGOT_DICT = {
  EN: {
    backSignIn: 'Back to Sign In',
    title: 'Recover Password',
    subtitle: 'Enter your registered email address to request password recovery.',
    emailLabel: 'Account Email',
    emailMissing: 'Please provide your registered email address',
    failError: 'Failed to trigger password recovery',
    connError: 'Connection failure during password reset operation',
    tokenTitle: 'Recovery Token Generated',
    tokenDesc: 'A reset token has been generated. Contact Sri Guru Driving School office if you need assistance signing in.',
    submitLoading: 'Processing Recovery...',
    submitBtn: 'Request Password Reset',
    privacy: 'Privacy Policy'
  },
  HI: {
    backSignIn: 'लॉग इन पर वापस जाएं',
    title: 'पासवर्ड रिकवर करें',
    subtitle: 'पासवर्ड रीसेट करने के लिए अपना पंजीकृत ईमेल पता दर्ज करें।',
    emailLabel: 'खाता ईमेल',
    emailMissing: 'कृपया अपना पंजीकृत ईमेल पता दर्ज करें',
    failError: 'पासवर्ड रीसेट अनुरोध विफल रहा',
    connError: 'सर्वर से कनेक्ट करने में समस्या आई',
    tokenTitle: 'रिकवरी टोकन तैयार है',
    tokenDesc: 'रीसेट टोकन तैयार हो गया है। सहायता के लिए नंद्याल कार्यालय (+91 96425 89121) पर संपर्क करें।',
    submitLoading: 'प्रक्रिया जारी है...',
    submitBtn: 'पासवर्ड रीसेट अनुरोध भेजें',
    privacy: 'गोपनीयता नीति'
  },
  TE: {
    backSignIn: 'సైన్ ఇన్‌కు తిరిగి వెళ్ళండి',
    title: 'పాస్‌వర్డ్ రికవరీ',
    subtitle: 'పాస్‌వర్డ్ రీసెట్ కోసం మీ నమోదిత ఇమెయిల్ చిరునామాను నమోదు చేయండి.',
    emailLabel: 'ఖాతా ఇమెయిల్',
    emailMissing: 'దయచేసి మీ నమోదిత ఇమెయిల్‌ను నమోదు చేయండి',
    failError: 'పాస్‌వర్డ్ రికవరీ అభ్యర్థన విఫలమైంది',
    connError: 'కనెక్షన్ లోపం జరిగింది',
    tokenTitle: 'రికవరీ టోకెన్ సిద్ధమైంది',
    tokenDesc: 'రీసెట్ టోకెన్ రూపొందించబడింది. సహాయం కోసం శ్రీ గురు కార్యాలయాన్ని (+91 96425 89121) సంప్రదించండి.',
    submitLoading: 'ప్రాసెస్ అవుతోంది...',
    submitBtn: 'పాస్‌వర్డ్ రీసెట్ అభ్యర్థించండి',
    privacy: 'గోప్యతా విధానం'
  }
} as const

export default function ForgotPasswordRequest() {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof FORGOT_DICT) || 'EN'
  const t = FORGOT_DICT[lang] || FORGOT_DICT.EN

  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [resetToken, setResetToken] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResetToken(null)

    if (!email.trim()) {
      setError(t.emailMissing)
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() })
      })

      const data = await res.json()
      if (res.ok) {
        setResetToken(data.resetToken)
      } else {
        setError(data.error || t.failError)
      }
    } catch {
      setError(t.connError)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-void text-text-1 font-body flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-surface border border-border p-8 rounded-3xl shadow-flagship text-left">
        <div className="flex items-center justify-between gap-3 mb-6">
          <Link
            href="/admin-portal-login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-2 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.backSignIn}
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle dropdownDirection="down" />
            <ThemeToggle />
          </div>
        </div>

        <header className="mb-6">
          <h1 className="text-2xl font-extrabold text-text-1 font-display tracking-tight">
            {t.title}
          </h1>
          <p className="text-xs sm:text-sm text-text-2 mt-1 leading-relaxed">
            {t.subtitle}
          </p>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="forgot-email" className="text-xs font-semibold text-text-2">{t.emailLabel}</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-3" />
              <input
                id="forgot-email"
                type="email"
                required
                placeholder="student@sriguru.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-void border border-border focus:border-primary pl-10 pr-4 py-3 rounded-xl text-sm text-text-1 placeholder-text-3 transition-all outline-none"
              />
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-danger/10 border border-danger/25 text-danger px-3.5 py-2.5 rounded-xl flex items-start gap-2 text-xs font-semibold"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {resetToken && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-success/10 border border-success/20 p-4 rounded-2xl flex flex-col gap-2 text-xs"
              >
                <div className="flex items-center gap-1.5 text-success font-bold uppercase">
                  <CheckCircle className="w-4 h-4" />
                  <span>{t.tokenTitle}</span>
                </div>
                <p className="text-text-2 leading-relaxed">{t.tokenDesc}</p>
                <div className="bg-void border border-border p-3 rounded-xl text-center text-accent font-mono font-bold tracking-wider select-all">
                  {resetToken}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl shadow-sm transition-colors disabled:opacity-60"
          >
            {loading ? t.submitLoading : t.submitBtn}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-border text-center">
          <Link href="/privacy" className="text-xs text-text-3 hover:text-primary font-medium">
            {t.privacy}
          </Link>
        </div>
      </div>
    </div>
  )
}
