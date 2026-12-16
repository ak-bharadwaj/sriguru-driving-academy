"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldAlert, ArrowLeft, KeyRound } from 'lucide-react'
import Link from 'next/link'
import { useLanguageStore } from '@/store/languageStore'

const UNAUTH_DICT = {
  EN: {
    status: 'Access Restricted • 403',
    title: 'Permission Required',
    desc: 'Your current account role does not have access to this page. Please sign in with the right student or staff account.',
    switchTitle: 'Sign In With Another Account',
    switchSub: 'Use student or admin credentials',
    homeBtn: 'Return to Home Page',
    privacy: 'Privacy Policy'
  },
  HI: {
    status: 'प्रवेश प्रतिबंधित • 403',
    title: 'अनुमति आवश्यक है',
    desc: 'आपके वर्तमान खाते को यह पृष्ठ देखने की अनुमति नहीं है। कृपया सही छात्र या स्टाफ खाते से लॉग इन करें।',
    switchTitle: 'दूसरे खाते से साइन इन करें',
    switchSub: 'छात्र या एडमिन लॉग इन का उपयोग करें',
    homeBtn: 'होम पेज पर लौटें',
    privacy: 'गोपनीयता नीति'
  },
  TE: {
    status: 'అనుమతి పరిమితం • 403',
    title: 'అనుమతి అవసరం',
    desc: 'మీ ప్రస్తుత ఖాతాకు ఈ పేజీ చూసే అనుమతి లేదు. దయచేసి సరైన విద్యార్థి లేదా స్టాఫ్ ఖాతాతో సైన్ ఇన్ అవ్వండి.',
    switchTitle: 'వేరే ఖాతాతో సైన్ ఇన్ అవ్వండి',
    switchSub: 'విద్యార్థి లేదా అడ్మిన్ ఖాతా వాడండి',
    homeBtn: 'హోమ్ పేజీకి వెళ్ళండి',
    privacy: 'గోప్యతా విధానం'
  }
} as const

export default function UnauthorizedAccess() {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof UNAUTH_DICT) || 'EN'
  const t = UNAUTH_DICT[lang] || UNAUTH_DICT.EN

  return (
    <div className="min-h-screen bg-void text-text-1 font-body flex flex-col items-center justify-center p-6 pt-24">
      <div className="max-w-md w-full text-center flex flex-col items-center gap-6 bg-surface border border-border rounded-3xl p-8 shadow-flagship">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-16 h-16 rounded-2xl bg-danger/10 border border-danger/30 flex items-center justify-center text-danger"
        >
          <ShieldAlert className="w-8 h-8" />
        </motion.div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-danger font-bold">
            {t.status}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-1 font-display tracking-tight">
            {t.title}
          </h1>
          <p className="text-sm text-text-2 leading-relaxed mt-1">
            {t.desc}
          </p>
        </div>

        <div className="w-full flex flex-col gap-3 mt-2">
          <Link
            href="/admin-portal-login"
            className="w-full p-4 bg-void border border-border hover:border-primary/40 rounded-2xl flex items-center justify-between transition-all group text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <KeyRound className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-text-1 group-hover:text-primary transition-colors">
                  {t.switchTitle}
                </span>
                <span className="text-xs text-text-3">
                  {t.switchSub}
                </span>
              </div>
            </div>
            <span className="text-text-3 group-hover:translate-x-1 transition-transform">&rarr;</span>
          </Link>

          <Link
            href="/"
            className="w-full py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.homeBtn}
          </Link>
        </div>

        <Link href="/privacy" className="text-xs text-text-3 hover:text-primary font-medium transition-colors pt-2">
          {t.privacy}
        </Link>
      </div>
    </div>
  )
}
