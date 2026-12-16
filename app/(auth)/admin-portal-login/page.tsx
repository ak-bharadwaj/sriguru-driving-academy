"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Lock, Mail, Loader2, ArrowRight, ArrowLeft, CarFront, Eye, EyeOff, ShieldCheck, MapPin } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'
import { Capacitor } from '@capacitor/core'
import { GoogleSignIn } from '@capawesome/capacitor-google-sign-in'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { LanguageToggle } from '@/components/shared/LanguageToggle'
import Link from 'next/link'
import Image from 'next/image'

export default function CentralLoginHub() {
  const router = useRouter()
  const { t, currentLanguage } = useTranslation()
  const lang = (currentLanguage?.toUpperCase() || 'EN') as 'EN' | 'HI' | 'TE'

  const [isAuthenticating, setIsAuthenticating] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsAuthenticating(true)
    setErrorMsg('')

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password
      })

      if (res?.error) {
        setErrorMsg(
          lang === 'HI'
            ? 'अमान्य ईमेल या पासवर्ड। कृपया जांच कर पुनः प्रयास करें।'
            : lang === 'TE'
            ? 'తప్పు ఇమెయిల్ లేదా పాస్‌వర్డ్. దయచేసి మళ్లీ ప్రయత్నించండి.'
            : 'Invalid email or password. Please check and try again.'
        )
        setIsAuthenticating(false)
      } else {
        const session = await getSession()
        const role = (session?.user as { role?: string })?.role

        if (role === 'ADMIN') router.push('/admin/students')
        else router.push('/student/dashboard')
      }
    } catch {
      setErrorMsg('An unexpected error occurred. Please try again.')
      setIsAuthenticating(false)
    }
  }

  const handleGoogleLogin = async () => {
    setIsAuthenticating(true)
    setErrorMsg('')

    if (Capacitor.isNativePlatform()) {
      try {
        const result = await GoogleSignIn.signIn()
        if (result.email) {
          const res = await signIn('credentials', {
            redirect: false,
            email: result.email,
            name: result.displayName || '',
            avatarUrl: result.imageUrl || '',
            isGoogleNative: 'true',
            idToken: (result as { idToken?: string }).idToken || ''
          })

          if (res?.error) {
            setErrorMsg('Authentication failed on server.')
            setIsAuthenticating(false)
          } else {
            const session = await getSession()
            const role = (session?.user as { role?: string })?.role
            if (role === 'ADMIN') router.push('/admin/students')
            else router.push('/student/dashboard')
          }
        } else {
          setErrorMsg('No email associated with this Google account.')
          setIsAuthenticating(false)
        }
      } catch (e: unknown) {
        console.error("Native Google sign-in failed", e)
        setErrorMsg('Google native sign-in failed.')
        setIsAuthenticating(false)
      }
      return
    }

    try {
      await signIn('google', { callbackUrl: '/student/dashboard' })
    } catch {
      setErrorMsg('Google sign-in failed. Please try again.')
      setIsAuthenticating(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-void text-text-1 font-body flex flex-col">
      {/* Frosted Top Utility Bar */}
      <header className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-4 sm:px-6 h-16 bg-surface/85 backdrop-blur-xl border-b border-border">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-2 hover:text-text-1 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'HI' ? 'होम' : lang === 'TE' ? 'హోమ్' : 'Home'}</span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageToggle dropdownDirection="down" />
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 pt-24 pb-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Flagship Visual Panel (Desktop) */}
          <div className="hidden lg:flex lg:col-span-6 relative rounded-3xl overflow-hidden border border-border bg-[#090B10] shadow-flagship flex-col justify-between p-8 text-white">
            <Image
              src="/images/cockpit-training.jpg"
              alt="Sri Guru Driving School training cockpit"
              fill
              priority
              sizes="50vw"
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10]/95 via-[#090B10]/50 to-[#090B10]/40" />

            <div className="relative z-10 flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
                <CarFront className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-base">Sri Guru Driving School</div>
                <div className="text-xs text-slate-300">Student & Staff Portal</div>
              </div>
            </div>

            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-amber-300">
                <MapPin className="w-3.5 h-3.5" />
                Nandyal • RTO Certified
              </span>
              <h2 className="font-display text-3xl font-bold leading-tight">
                {lang === 'HI'
                  ? 'क्लास शेड्यूल देखें, RTO टेस्ट अभ्यास करें और सड़क संकेत सीखें।'
                  : lang === 'TE'
                  ? 'మీ క్లాస్ షెడ్యూల్ చూడండి, RTO మాక్ టెస్టులు మరియు రోడ్ సైన్లు నేర్చుకోండి.'
                  : 'Track lessons, practice RTO mock tests, and master road signs.'}
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'HI'
                    ? 'अपने Google खाते या पंजीकृत छात्र ईमेल से साइन इन करें।'
                    : lang === 'TE'
                    ? 'మీ Google ఖాతా లేదా నమోదిత విద్యార్థి ఇమెయిల్‌తో సైన్ ఇన్ అవ్వండి.'
                    : 'Sign in with your Google account or registered student email.'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Auth Form Card */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="bg-surface border border-border shadow-flagship rounded-3xl p-6 sm:p-8">
              <div className="mb-6">
                <div className="lg:hidden w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center mb-4">
                  <CarFront className="w-6 h-6" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-text-1">
                  {t('auth.title1')} <span className="text-primary">{t('auth.title2')}</span>
                </h1>
                <p className="text-sm text-text-2 mt-1.5 leading-relaxed">
                  {t('auth.welcomeSub')}
                </p>

                <AnimatePresence>
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      role="alert"
                      className="mt-4 p-3.5 bg-danger/10 border border-danger/25 text-danger text-sm rounded-xl font-medium flex items-center gap-2.5"
                    >
                      <Lock className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isAuthenticating}
                className="w-full flex items-center justify-center gap-3 py-3.5 bg-void hover:bg-surface-2 border border-border rounded-xl font-semibold text-sm text-text-1 transition-all duration-200 active:scale-[0.98] disabled:opacity-60 mb-4"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>{t('auth.google')}</span>
              </button>

              <div className="relative flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs font-medium text-text-3">{t('auth.orEmail')}</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="login-email" className="text-xs font-semibold text-text-2">{t('auth.email')}</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-3">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="login-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@gmail.com"
                      className="w-full bg-void border border-border rounded-xl pl-10 pr-4 py-3 text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="login-password" className="text-xs font-semibold text-text-2">{t('auth.pass')}</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-3">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      placeholder="••••••••"
                      className="w-full bg-void border border-border rounded-xl pl-10 pr-11 py-3 text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-0 min-w-[44px] flex items-center justify-center text-text-3 hover:text-text-1"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full mt-2 py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl shadow-sm transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-60 text-sm"
                >
                  {isAuthenticating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t('auth.authBtn')}</span>
                    </>
                  ) : (
                    <>
                      <span>{t('auth.loginBtn')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="mt-2 pt-4 border-t border-border text-center flex flex-col items-center justify-center gap-2">
                  <Link href="/forgot-password" className="text-xs text-text-2 hover:text-primary font-medium transition-colors">
                    {lang === 'HI' ? 'पासवर्ड भूल गए?' : lang === 'TE' ? 'పాస్‌వర్డ్ మర్చిపోయారా?' : 'Forgot password?'}
                  </Link>
                  <span className="text-xs text-text-2">{t('auth.signupPrompt')}</span>
                  <button
                    type="button"
                    onClick={() => router.push('/booking')}
                    className="text-sm text-primary font-semibold hover:underline"
                  >
                    {t('auth.signupBtn')}
                  </button>
                </div>
              </form>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-center">
              <a href="tel:+919642589121" className="text-xs text-text-2 hover:text-primary font-semibold transition-colors">
                {t('auth.support')}
              </a>
              <span className="text-text-3 text-xs">•</span>
              <Link href="/privacy" className="text-xs text-text-2 hover:text-primary font-semibold transition-colors">
                {lang === 'HI' ? 'गोपनीयता नीति' : lang === 'TE' ? 'గోప్యతా విధానం' : 'Privacy Policy'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
