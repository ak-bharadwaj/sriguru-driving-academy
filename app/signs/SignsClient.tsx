"use client"

import React, { useState, useMemo, useEffect } from 'react'
import { Search, ShieldAlert, TriangleAlert, Info, ArrowLeft, X, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { useLanguageStore } from '@/store/languageStore'
import { getSignExplanation } from '@/lib/data/sign-explanations'

export interface SignEntry {
  id: string
  src: string
  name: string
  category: 'MANDATORY' | 'WARNING' | 'INFORMATORY'
}

interface SignsClientProps {
  signs: SignEntry[]
}

const SIGNS_DICT = {
  EN: {
    back: 'Back to RTO Study Portal',
    title: 'Indian Road Signs Guide',
    subtitle: (count: number) => `Browse ${count} official RTO road signs. Tap any sign to inspect it up close or filter by category.`,
    practiceBtn: 'Practice Sign Quiz',
    searchPlaceholder: 'Search signs (e.g. stop, u-turn, parking)...',
    signsCount: (count: number) => `${count} signs`,
    emptyTitle: 'No matching road signs found',
    emptyHint: 'Try a simpler word like "turn", "parking", or "crossing".',
    closeBtn: 'Close',
    quizBtn: 'Take RTO Quiz',
    categories: {
      ALL: {
        label: 'All Signs',
        hint: 'Showing every official Indian road sign',
        ruleTip: 'Tap any road sign to inspect it up close.'
      },
      MANDATORY: {
        label: 'Mandatory (Rules)',
        hint: 'Red circles — rules you must follow by law',
        ruleTip: 'Mandatory signs carry legal penalties if disobeyed. Always follow them strictly.'
      },
      WARNING: {
        label: 'Warning (Caution)',
        hint: 'Red triangles — hazards ahead, slow down',
        ruleTip: 'Warning signs alert you to road curves, schools, or crossings ahead. Reduce speed early.'
      },
      INFORMATORY: {
        label: 'Informatory (Helpful)',
        hint: 'Blue rectangles — directions, fuel, hospitals',
        ruleTip: 'Informatory signs guide drivers to parking, hospitals, fuel stations, and highways.'
      }
    }
  },
  HI: {
    back: 'RTO स्टडी पोर्टल पर वापस जाएं',
    title: 'भारतीय सड़क संकेत गाइड',
    subtitle: (count: number) => `${count} आधिकारिक RTO सड़क संकेत देखें। किसी भी संकेत पर टैप करें या श्रेणी के अनुसार फ़िल्टर करें।`,
    practiceBtn: 'संकेत क्विज़ खेलें',
    searchPlaceholder: 'संकेत खोजें (जैसे stop, u-turn, parking)...',
    signsCount: (count: number) => `${count} संकेत`,
    emptyTitle: 'कोई मेल खाने वाला संकेत नहीं मिला',
    emptyHint: 'कोई सरल शब्द आज़माएं जैसे "turn", "parking", या "crossing"।',
    closeBtn: 'बंद करें',
    quizBtn: 'RTO टेस्ट दें',
    categories: {
      ALL: {
        label: 'सभी संकेत',
        hint: 'सभी आधिकारिक भारतीय सड़क संकेत दिखाए जा रहे हैं',
        ruleTip: 'बड़ा देखने के लिए किसी भी सड़क संकेत पर टैप करें।'
      },
      MANDATORY: {
        label: 'अनिवार्य (नियम)',
        hint: 'लाल गोले — कानून द्वारा अनिवार्य नियम',
        ruleTip: 'अनिवार्य संकेतों का पालन न करने पर जुर्माना लग सकता है। इनका हमेशा पालन करें।'
      },
      WARNING: {
        label: 'चेतावनी (सावधानी)',
        hint: 'लाल त्रिकोण — आगे खतरा है, गति कम करें',
        ruleTip: 'चेतावनी संकेत आगे मोड़, स्कूल या क्रॉसिंग की सूचना देते हैं। पहले से धीमे हो जाएं।'
      },
      INFORMATORY: {
        label: 'सूचनात्मक (सहायक)',
        hint: 'नीले आयत — पार्किंग, अस्पताल, पेट्रोल पंप',
        ruleTip: 'सूचनात्मक संकेत पार्किंग, अस्पताल, ईंधन स्टेशन और हाईवे का रास्ता दिखाते हैं।'
      }
    }
  },
  TE: {
    back: 'RTO స్టడీ పోర్టల్‌కు తిరిగి వెళ్ళండి',
    title: 'భారతీయ రోడ్ సైన్ల గైడ్',
    subtitle: (count: number) => `${count} అధికారిక RTO రోడ్ సైన్లను చూడండి. వివరంగా చూడటానికి ఏ గుర్తుపైనైనా నొక్కండి.`,
    practiceBtn: 'సైన్ క్విజ్ రాయండి',
    searchPlaceholder: 'సైన్లు వెతకండి (ఉదా: stop, u-turn, parking)...',
    signsCount: (count: number) => `${count} గుర్తులు`,
    emptyTitle: 'సరిపోయే రోడ్ సైన్లు దొరకలేదు',
    emptyHint: '"turn", "parking", లేదా "crossing" వంటి సులభమైన పదంతో వెతకండి.',
    closeBtn: 'మూసివేయండి',
    quizBtn: 'RTO టెస్ట్ రాయండి',
    categories: {
      ALL: {
        label: 'అన్ని గుర్తులు',
        hint: 'అన్ని అధికారిక భారతీయ రోడ్ సైన్లు చూపబడుతున్నాయి',
        ruleTip: 'దగ్గరగా చూడటానికి ఏ రోడ్ సైన్‌పైనైనా నొక్కండి.'
      },
      MANDATORY: {
        label: 'తప్పనిసరి (నియమాలు)',
        hint: 'ఎరుపు వృత్తాలు — చట్టపరంగా పాటించాల్సిన నియమాలు',
        ruleTip: 'తప్పనిసరి గుర్తులను పాటించకపోతే జరిమానా పడుతుంది. ఎల్లప్పుడూ పాటించండి.'
      },
      WARNING: {
        label: 'హెచ్చరిక (జాగ్రత్త)',
        hint: 'ఎరుపు త్రిభుజాలు — ముందు ప్రమాదం, వేగం తగ్గించండి',
        ruleTip: 'హెచ్చరిక గుర్తులు మలుపులు, స్కూల్స్ లేదా క్రాసింగ్‌లను సూచిస్తాయి. ముందే వేగం తగ్గించండి.'
      },
      INFORMATORY: {
        label: 'సమాచారం (సహాయకం)',
        hint: 'నీలం దీర్ఘచతురస్రాలు — పార్కింగ్, ఆసుపత్రి, పెట్రోల్ బంక్',
        ruleTip: 'సమాచార గుర్తులు పార్కింగ్, ఆసుపత్రులు మరియు హైవే మార్గాలను చూపిస్తాయి.'
      }
    }
  }
} as const

export default function SignsClient({ signs }: SignsClientProps) {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof SIGNS_DICT) || 'EN'
  const t = SIGNS_DICT[lang] || SIGNS_DICT.EN

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'ALL' | 'MANDATORY' | 'WARNING' | 'INFORMATORY'>('ALL')
  const [selectedSign, setSelectedSign] = useState<SignEntry | null>(null)

  useEffect(() => {
    if (!selectedSign) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSign(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedSign])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return signs.filter((s) => {
      const matchesFilter = filter === 'ALL' || s.category === filter
      const matchesSearch = !q || s.name.toLowerCase().includes(q)
      return matchesFilter && matchesSearch
    })
  }, [signs, filter, search])

  return (
    <div className="min-h-screen bg-void text-text-1 pt-24 pb-20 px-4 sm:px-6 font-body">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            href="/study"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.back}</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-text-1 tracking-tight">
                {t.title}
              </h1>
              <p className="text-sm sm:text-base text-text-2 mt-2 max-w-2xl">
                {t.subtitle(signs.length)}
              </p>
            </div>
            <Link
              href="/student/rto"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold shadow-sm self-start transition-all duration-200 active:scale-[0.98]"
            >
              <span>{t.practiceBtn}</span>
            </Link>
          </div>
        </div>

        {/* Sticky Frosted Search & Filter Controls */}
        <div className="sticky top-20 z-30 bg-surface/90 backdrop-blur-xl border border-border rounded-2xl p-4 sm:p-5 mb-6 shadow-flagship flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-text-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label={t.searchPlaceholder}
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-void border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['ALL', 'MANDATORY', 'WARNING', 'INFORMATORY'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 active:scale-[0.97] ${
                  filter === cat
                    ? 'bg-primary border-primary text-white shadow-sm'
                    : 'bg-void border-border text-text-2 hover:text-text-1 hover:border-primary/40'
                }`}
              >
                {t.categories[cat].label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tip */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-text-2 mb-6 px-1">
          <span>{t.categories[filter].hint}</span>
          <span className="font-mono tabular-nums font-semibold text-text-1">{t.signsCount(filtered.length)}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-surface border border-border rounded-3xl p-12 text-center shadow-flagship">
            <p className="text-base font-semibold text-text-1">{t.emptyTitle}</p>
            <p className="text-sm text-text-2 mt-1">{t.emptyHint}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((sign) => {
              const cardExp = getSignExplanation(sign.name, sign.category)
              return (
                <button
                  key={sign.id}
                  type="button"
                  onClick={() => setSelectedSign(sign)}
                  className="group bg-surface border border-border hover:border-primary/50 rounded-2xl p-4 flex flex-col items-center text-center justify-between gap-2.5 shadow-flagship hover:shadow-flagship-hover transition-all duration-200 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <div className="w-full flex justify-start">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                        sign.category === 'MANDATORY'
                          ? 'bg-danger/10 text-danger'
                          : sign.category === 'WARNING'
                          ? 'bg-accent/10 text-accent'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {sign.category === 'MANDATORY' && <ShieldAlert className="w-3 h-3" />}
                      {sign.category === 'WARNING' && <TriangleAlert className="w-3 h-3" />}
                      {sign.category === 'INFORMATORY' && <Info className="w-3 h-3" />}
                      {t.categories[sign.category].label.split(' ')[0]}
                    </span>
                  </div>

                  <div className="w-24 h-24 rounded-2xl bg-white p-2.5 flex items-center justify-center border border-slate-200 group-hover:scale-105 transition-transform duration-200">
                    <img
                      src={sign.src}
                      alt={sign.name}
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-20 h-20 object-contain"
                    />
                  </div>

                  <div className="w-full flex flex-col gap-1">
                    <p className="text-xs sm:text-sm font-bold text-text-1 leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                      {sign.name}
                    </p>
                    <p className="text-[11px] text-text-2 leading-snug line-clamp-2">
                      {cardExp.meaning}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Sign Inspector Modal */}
      {selectedSign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sign-modal-title"
          className="fixed inset-0 z-[1200] flex items-center justify-center p-4"
        >
          <div
            onClick={() => setSelectedSign(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-md bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-glass text-center">
            <button
              type="button"
              onClick={() => setSelectedSign(null)}
              aria-label="Close sign details"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-2 border border-border text-text-2 hover:text-text-1 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-5 ${
                selectedSign.category === 'MANDATORY'
                  ? 'bg-danger/10 text-danger'
                  : selectedSign.category === 'WARNING'
                  ? 'bg-accent/10 text-accent'
                  : 'bg-primary/10 text-primary'
              }`}
            >
              {t.categories[selectedSign.category].label}
            </span>

            <div className="w-40 h-40 mx-auto rounded-3xl bg-white p-4 border border-slate-200 flex items-center justify-center mb-5 shadow-sm">
              <img src={selectedSign.src} alt={selectedSign.name} className="w-full h-full object-contain" />
            </div>

            <h2 id="sign-modal-title" className="font-display text-2xl font-bold text-text-1 mb-3">
              {selectedSign.name}
            </h2>

            {(() => {
              const detailExp = getSignExplanation(selectedSign.name, selectedSign.category)
              return (
                <div className="text-left flex flex-col gap-3 mb-6">
                  <div className="p-3.5 rounded-2xl bg-void border border-border">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary block mb-1">
                      What This Sign Means
                    </span>
                    <p className="text-sm text-text-1 leading-relaxed">{detailExp.meaning}</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-accent/10 border border-accent/25">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-accent block mb-1">
                      What You Must Do
                    </span>
                    <p className="text-sm text-text-1 leading-relaxed">{detailExp.action}</p>
                  </div>
                </div>
              )
            })()}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                className="flex-1 py-3 rounded-xl bg-surface-2 hover:bg-border/60 border border-border text-text-1 text-sm font-semibold transition-colors"
              >
                {t.closeBtn}
              </button>
              <Link
                href="/student/rto"
                className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.quizBtn}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
