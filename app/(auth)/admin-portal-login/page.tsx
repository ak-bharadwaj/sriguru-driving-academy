"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Lock, Mail, Loader2, ArrowRight, ArrowLeft, CarFront } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'
import { Capacitor } from '@capacitor/core'
import { GoogleSignIn } from '@capawesome/capacitor-google-sign-in'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { LanguageToggle } from '@/components/shared/LanguageToggle'
import Link from 'next/link'

// ELEGANT SPRING VARIANTS
const fadeUpSpring = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 70, damping: 20 } }
} as const

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
} as const

export default function CentralLoginHub() {
  const router = useRouter()
  const { t } = useTranslation()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const [isAuthenticating, setIsAuthenticating] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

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
        setErrorMsg('Invalid credentials. Please try again.')
        setIsAuthenticating(false)
      } else {
        const session = await getSession()
        const role = (session?.user as { role?: string })?.role

        if (role === 'ADMIN') router.push('/admin/students')
        else router.push('/student/dashboard')
      }
    } catch {
      setErrorMsg('An unexpected error occurred.')
      setIsAuthenticating(false)
    }
  }
  const handleGoogleLogin = async () => {
    setIsAuthenticating(true)
    setErrorMsg('')
    
    // NATIVE CAPACITOR APP FLOW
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
      } catch (e: any) {
        console.error("Native Google sign-in failed", e)
        setErrorMsg('Google native sign-in failed.')
        setIsAuthenticating(false)
      }
      return
    }

    // WEB BROWSER FLOW
    try {
      // signIn with Google will redirect; role-based redirect handled in middleware
      await signIn('google', { callbackUrl: '/student/dashboard' })
    } catch {
      setErrorMsg('Google sign-in failed. Please try again.')
      setIsAuthenticating(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-void relative overflow-hidden font-body px-4 pt-20 pb-12">
      {/* Top Bar with Home Link + Language & Theme Controls */}
      <div className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-4 sm:px-6 h-16 bg-surface/90 backdrop-blur-md border-b border-border">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-2 hover:text-text-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageToggle dropdownDirection="down" />
          <ThemeToggle />
        </div>
      </div>

      {/* Login Card Container */}
      <div className="relative z-10 w-full max-w-[460px] flex flex-col">
        {/* Brand Header */}
        <div className="flex flex-col items-center justify-center mb-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center mb-4 shadow-sm">
            <CarFront className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-text-1 mb-2">
            {t('auth.title1')} <span className="text-primary">{t('auth.title2')}</span>
          </h1>
          <p className="text-sm text-text-2 px-4 leading-relaxed">
            {t('auth.subtitle')}
          </p>
        </div>

        {/* Auth Form Card */}
        <div className="bg-surface border border-border shadow-app rounded-2xl p-6 sm:p-8 relative">
          <div className="mb-6">
            <h2 className="text-xl font-display font-bold text-text-1 mb-1 tracking-tight">
              {t('auth.welcome')}
            </h2>
            <p className="text-text-2 text-sm">
              {t('auth.welcomeSub')}
            </p>
            
            <AnimatePresence>
              {errorMsg && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 p-3.5 bg-danger/10 border border-danger/25 text-danger text-sm rounded-xl font-medium flex items-center gap-2.5"
                >
                  <Lock className="w-4 h-4 shrink-0" />
                  {errorMsg}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isAuthenticating}
            className="w-full flex items-center justify-center gap-3 py-3.5 bg-surface-2 hover:bg-border/50 border border-border rounded-xl font-semibold text-sm text-text-1 transition-colors disabled:opacity-60 mb-4"
          >
            {/* Google Logo SVG */}
            <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            {t('auth.google')}
          </button>

          {/* Divider */}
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
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-void border border-border rounded-xl pl-10 pr-4 py-3 text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary text-sm"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isAuthenticating}
              className="w-full mt-2 py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-60 text-sm"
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
            
            <div className="mt-2 pt-4 border-t border-border text-center flex flex-col items-center justify-center gap-1">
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

        {/* Bottom Support Link */}
        <div className="mt-6 flex items-center justify-center text-center">
          <a href="tel:+919642589121" className="text-xs text-text-2 hover:text-primary font-semibold transition-colors">
            {t('auth.support')}
          </a>
        </div>
      </div>
    </div>
  )
}
