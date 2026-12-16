"use client"

import React, { useState, useMemo } from 'react'
import Image from 'next/image'
import { RotateCcw, Search, ChevronLeft, ChevronRight } from 'lucide-react'

import * as RoadSigns from '@/lib/icons/road-signs'
import { ROAD_SIGNS_DATA } from '@/lib/data/rto-data'
import { getSignExplanation } from '@/lib/data/sign-explanations'
import { useLanguageStore } from '@/store/languageStore'

const PAGE_DICT = {
  EN: {
    card: 'Card',
    clickFlip: 'Tap to Flip',
    concept: 'Meaning',
    safety: 'Safety Guidelines',
    rule: 'RULE',
    info: 'GUIDE',
    title: 'Road Sign Flashcards',
    desc: (count: number) => `Explore ${count} interactive flashcards. Tap any card to flip and review the rule.`,
    searchPlaceholder: 'Search signs (e.g. speed, stop, parking)...',
    all: 'All',
    categoriesMap: { All: 'All', Signs: 'Signs', Laws: 'Laws', Parking: 'Parking', Emergencies: 'Emergencies' }
  },
  HI: {
    card: 'कार्ड',
    clickFlip: 'पलटने के लिए टैप करें',
    concept: 'अर्थ',
    safety: 'सुरक्षा दिशानिर्देश',
    rule: 'नियम',
    info: 'गाइड',
    title: 'सड़क संकेत फ्लैशकार्ड',
    desc: (count: number) => `${count} इंटरएक्टिव फ्लैशकार्ड देखें। नियम पढ़ने के लिए कार्ड पर टैप करें।`,
    searchPlaceholder: 'संकेत खोजें...',
    all: 'सभी',
    categoriesMap: { All: 'सभी', Signs: 'संकेत', Laws: 'नियम', Parking: 'पार्किंग', Emergencies: 'आपातकाल' }
  },
  TE: {
    card: 'కార్డు',
    clickFlip: 'తిప్పడానికి నొక్కండి',
    concept: 'అర్థం',
    safety: 'భద్రతా సూచనలు',
    rule: 'నియమం',
    info: 'గైడ్',
    title: 'రోడ్ సైన్ ఫ్లాష్‌కార్డులు',
    desc: (count: number) => `${count} ఇంటరాక్టివ్ ఫ్లాష్‌కార్డులు చూడండి. నియమం చూడటానికి కార్డుపై నొక్కండి.`,
    searchPlaceholder: 'సంకేతాలు వెతకండి...',
    all: 'అన్నీ',
    categoriesMap: { All: 'అన్నీ', Signs: 'గుర్తులు', Laws: 'నియమాలు', Parking: 'పార్కింగ్', Emergencies: 'అత్యవసరం' }
  }
}

const translateName = (name: string, lang: string) => {
  const upperLang = lang.toUpperCase()
  if (upperLang === 'EN') return name
  let translated = name
  const dict: Record<string, [string, string]> = {
    'Prohibited': ['निषिद्ध', 'నిషేధించబడింది'],
    'No Entry': ['प्रवेश निषेध', 'ప్రవేశం లేదు'],
    'Compulsory': ['अनिवार्य', 'తప్పనిసరి'],
    'Ahead': ['आगे', 'ముందుకు'],
    'Turn Left': ['बाएं मुड़ें', 'ఎడమవైపు మలుపు'],
    'Turn Right': ['दाएं मुड़ें', 'కుడివైపు మలుపు'],
    'Keep Left': ['बाएं रहें', 'ఎడమవైపు ఉండండి'],
    'Keep Right': ['दाएं रहें', 'కుడివైపు ఉండండి'],
    'Speed Limit': ['गति सीमा', 'వేగ పరిమితి'],
    'Parking': ['पार्किंग', 'పార్కింగ్'],
    'Stop': ['रुकिए', 'ఆగు'],
    'Give Way': ['रास्ता दें', 'దారి ఇవ్వండి'],
    'Pedestrians': ['पैदल यात्री', 'పాదచారులు'],
    'Buses': ['बसें', 'బస్సులు'],
    'Cycles': ['साइकिल', 'సైకిళ్ళు'],
    'Trucks': ['ट्रक', 'ట్రక్కులు']
  }

  Object.entries(dict).forEach(([eng, [hi, te]]) => {
    const replacement = upperLang === 'HI' ? hi : te
    translated = translated.replace(new RegExp(eng, 'gi'), replacement)
  })

  return translated
}

const ITEMS_PER_PAGE = 24

export default function VerifyFlashcardsPage() {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(0)

  const { language } = useLanguageStore()
  const activeLang = language.toUpperCase() as keyof typeof PAGE_DICT
  const t = PAGE_DICT[activeLang] || PAGE_DICT.EN

  const categories = useMemo(() => {
    const set = new Set(ROAD_SIGNS_DATA.map((s) => s.category))
    return ['All', ...Array.from(set)]
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return ROAD_SIGNS_DATA.filter((s) => {
      const catMatch = category === 'All' || s.category === category
      const qMatch = !q || s.name.toLowerCase().includes(q) || s.meaning.toLowerCase().includes(q)
      return catMatch && qMatch
    })
  }, [search, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const safePage = Math.min(page, totalPages - 1)
  const paginated = filtered.slice(safePage * ITEMS_PER_PAGE, (safePage + 1) * ITEMS_PER_PAGE)

  const toggleFlip = (key: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <div className="min-h-screen bg-void text-text-1 pt-8 md:pt-10 pb-28 px-4 sm:px-6 font-body">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Interactive Study Deck</span>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-text-1 tracking-tight mt-1">{t.title}</h1>
            <p className="text-sm text-text-2 mt-1">{t.desc(ROAD_SIGNS_DATA.length)}</p>
          </div>
          <span className="text-xs font-mono tabular-nums font-semibold text-text-2 bg-surface border border-border px-3.5 py-1.5 rounded-full self-start">
            {filtered.length} cards
          </span>
        </header>

        {/* Search & Category Controls */}
        <div className="bg-surface border border-border rounded-2xl p-4 mb-8 shadow-flagship flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-text-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label={t.searchPlaceholder}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(0)
              }}
              placeholder={t.searchPlaceholder}
              className="w-full bg-void border border-border rounded-xl pl-10 pr-4 py-2.5 min-h-[44px] text-sm text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat)
                  setPage(0)
                }}
                className={`px-4 py-2 min-h-[40px] rounded-xl text-xs font-semibold border transition-colors ${
                  category === cat
                    ? 'bg-primary border-primary text-white'
                    : 'bg-void border-border text-text-2 hover:text-text-1'
                }`}
              >
                {t.categoriesMap[cat as keyof typeof t.categoriesMap] || cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of 3D Flip Flashcards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginated.map((activeSign, idx) => {
            const cardKey = `${activeSign.name}-${safePage}-${idx}`
            const isFlipped = !!flippedCards[cardKey]
            const exp = getSignExplanation(activeSign.name, activeSign.category, activeSign.meaning, activeSign.rule)
            const stepsToShow = activeSign.steps && activeSign.steps.length > 0 ? activeSign.steps : exp.steps

            return (
              <div key={cardKey} className="relative h-[340px] w-full select-none" style={{ perspective: '1000px' }}>
                <button
                  type="button"
                  onClick={() => toggleFlip(cardKey)}
                  aria-pressed={isFlipped}
                  className="w-full h-full cursor-pointer relative transition-transform duration-500 ease-spring text-left"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* FRONT */}
                  <div
                    className="absolute inset-0 bg-surface border border-border hover:border-primary/40 rounded-3xl p-6 flex flex-col items-center justify-between shadow-flagship transition-colors"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="flex justify-between w-full text-xs font-mono text-text-3">
                      <span>{t.card} {safePage * ITEMS_PER_PAGE + idx + 1}</span>
                      <span className="uppercase text-primary font-bold">{translateName(activeSign.category, language)}</span>
                    </div>

                    <div className="w-[120px] h-[120px] rounded-2xl bg-white border border-slate-200 p-2.5 flex items-center justify-center relative">
                      {(() => {
                        const SVGComponent = activeSign.signKey ? RoadSigns[activeSign.signKey as keyof typeof RoadSigns] : null
                        if (activeSign.imagePath) {
                          return <Image src={activeSign.imagePath} alt={activeSign.name} width={100} height={100} className="object-contain" />
                        } else if (SVGComponent) {
                          return React.createElement(SVGComponent as React.ComponentType<{ size: number }>, { size: 96 })
                        }
                        return (
                          <span className="text-slate-900 font-bold text-xs text-center px-2">{activeSign.name}</span>
                        )
                      })()}
                    </div>

                    <div className="text-center w-full">
                      <span className="text-[11px] text-text-3 font-medium flex items-center justify-center gap-1">
                        <RotateCcw className="w-3 h-3" /> {t.clickFlip}
                      </span>
                      <h2 className="text-base font-bold text-text-1 font-display tracking-tight mt-1 line-clamp-2">
                        {translateName(activeSign.name, language)}
                      </h2>
                    </div>
                  </div>

                  {/* BACK */}
                  <div
                    className="absolute inset-0 bg-surface border-2 border-primary/40 rounded-3xl p-6 flex flex-col justify-between shadow-flagship"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div className="flex justify-between w-full text-xs font-mono text-text-3 border-b border-border pb-2.5">
                      <span>{translateName(activeSign.category, language)} {t.rule}</span>
                      <span className="text-primary font-bold">{t.info}</span>
                    </div>

                    <div className="flex-1 flex flex-col gap-3 justify-center mt-2 overflow-y-auto scrollbar-none pr-1">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-3">{t.concept}</span>
                        <p className="text-sm text-text-1 mt-1 leading-relaxed">{exp.meaning}</p>
                      </div>
                      <div className="border-t border-border pt-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">{t.safety}</span>
                        <div className="mt-1.5 flex flex-col gap-1.5">
                          {stepsToShow.slice(0, 2).map((step, sIdx) => (
                            <div key={sIdx} className="flex gap-2 items-start text-xs text-text-2 leading-snug">
                              <span className="shrink-0 text-accent font-bold">{sIdx + 1}.</span>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            )
          })}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="px-4 py-2.5 rounded-xl bg-surface border border-border text-sm font-semibold text-text-1 disabled:opacity-40 inline-flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>
            <span className="text-xs font-mono tabular-nums text-text-2 px-3">
              Page {safePage + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="px-4 py-2.5 rounded-xl bg-surface border border-border text-sm font-semibold text-text-1 disabled:opacity-40 inline-flex items-center gap-1.5"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
