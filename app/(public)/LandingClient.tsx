"use client"

import React, { useState, useEffect } from 'react'
import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Star,
  ShieldCheck,
  Clock,
  Car,
  Award,
  Check,
  Download,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  CheckCircle2,
  XCircle,
  HelpCircle
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Course, BrandingState } from '@/lib/data/academyStore'
import { useTranslation } from '@/hooks/useTranslation'
import { useLanguageStore } from '@/store/languageStore'

interface LandingClientProps {
  courses: Course[]
  branding?: BrandingState
  gallery?: { id: string; imageKey: string; caption: string | null }[]
}

const GUIDE_DICT = {
  EN: {
    howTitle: 'How to use this site & app in 3 simple steps',
    howSub: 'Whether you want driving lessons in Nandyal or just free RTO exam practice, start here.',
    steps: [
      {
        num: 'Step 1',
        title: 'Book a Batch (2 mins)',
        desc: 'Pick Just Driving (₹3,500) or Driving + License (₹5,000), choose 7–30 days, and pick morning, afternoon, or evening.',
        cta: 'Book Now',
        href: '/booking'
      },
      {
        num: 'Step 2',
        title: 'Practice Free RTO Tests',
        desc: 'No login needed to explore. Study 240+ Indian road signs and practice real RTO questions in English, Hindi, or Telugu.',
        cta: 'Open Study Portal',
        href: '/study'
      },
      {
        num: 'Step 3',
        title: 'Use the Android App',
        desc: 'Students can install our lightweight Android app to practice parking simulations, flashcards, and check class timings.',
        cta: 'Download App',
        href: '#download-app'
      }
    ],
    planTag1: 'Driving Only',
    planTitle1: 'Just Driving Classes',
    planPrice1: '₹3,500',
    planDesc1: 'Practical on-road training in dual-control cars: clutch balance, gear shifting, city traffic, parking, and RTO track practice.',
    planTag2: 'Most Popular',
    planTitle2: 'Driving + Full License Help',
    planPrice2: '₹5,000',
    planDesc2: 'Everything in Driving Classes plus Learner License (LLR), Permanent License (DL) application help, paperwork, and test support.',
    durationsTitle: 'Choose a duration that fits your schedule',
    durations: [
      { days: '7 Days', pace: '22 km / day', total: '154 km total', note: 'Quick refresher' },
      { days: '10 Days', pace: '15 km / day', total: '150 km total', note: 'Confidence builder' },
      { days: '15 Days', pace: '10 km / day', total: '150 km total', note: 'Recommended for beginners' },
      { days: '30 Days', pace: '5 km / day', total: '150 km total', note: 'Relaxed pace' }
    ],
    quizCorrect: 'Correct! Well done.',
    quizWrong: 'Not quite — check the highlighted right answer.',
    quizNext: 'Next Question',
    quizSeeScore: 'See Result',
    quizFullLink: 'Open Full RTO Practice Portal',
    apkStepsTitle: 'How to install the Android app (3 quick steps)',
    apkSteps: [
      'Tap "Download Android APK (3.9 MB)" below.',
      'Open the downloaded file and tap "Allow from this source" if Android asks.',
      'Tap Install, open Sri Guru Driving School, and sign in with Google or your email.'
    ],
    apkBtn: 'Download Android APK (3.9 MB)',
    apkSub: 'Android 8.0+ • Safe signed release • Free for students',
    contactTitle: 'Visit or Message Us in Nandyal',
    contactSub: 'Not sure which batch to pick? Call us or send a message and our office will guide you clearly.',
    onlyNandyal: 'School Location: Nandyal, Andhra Pradesh only'
  },
  HI: {
    howTitle: 'इस वेबसाइट और ऐप को 3 आसान चरणों में उपयोग करें',
    howSub: 'चाहे आपको नंद्याल में ड्राइविंग सीखनी हो या मुफ्त RTO परीक्षा अभ्यास करना हो, यहाँ से शुरू करें।',
    steps: [
      {
        num: 'चरण 1',
        title: 'अपना बैच बुक करें (2 मिनट)',
        desc: 'सिर्फ ड्राइविंग (₹3,500) या ड्राइविंग + लाइसेंस (₹5,000) चुनें, 7–30 दिन और सुबह/दोपहर/शाम का समय चुनें।',
        cta: 'अभी बुक करें',
        href: '/booking'
      },
      {
        num: 'चरण 2',
        title: 'मुफ्त RTO टेस्ट अभ्यास करें',
        desc: 'असली RTO प्रश्न और सड़क संकेत अंग्रेजी, हिंदी या तेलुगु में बिना किसी परेशानी के सीखें।',
        cta: 'स्टडी पोर्टल खोलें',
        href: '/study'
      },
      {
        num: 'चरण 3',
        title: 'एंड्रॉइड ऐप इंस्टॉल करें',
        desc: 'पार्किंग सिमुलेशन, फ्लैशकार्ड और अपनी क्लास का समय देखने के लिए हमारा हल्का एंड्रॉइड ऐप उपयोग करें।',
        cta: 'ऐप डाउनलोड करें',
        href: '#download-app'
      }
    ],
    planTag1: 'सिर्फ ड्राइविंग',
    planTitle1: 'सिर्फ ड्राइविंग क्लास',
    planPrice1: '₹3,500',
    planDesc1: 'डुअल-कंट्रोल कारों में प्रैक्टिकल ट्रेनिंग: क्लच, गियर, शहर का ट्रैफिक, पार्किंग और RTO ट्रैक अभ्यास।',
    planTag2: 'सबसे लोकप्रिय',
    planTitle2: 'ड्राइविंग + पूरा लाइसेंस सहयोग',
    planPrice2: '₹5,000',
    planDesc2: 'ड्राइविंग ट्रेनिंग के साथ LLR और DL आवेदन, कागजी मदद और RTO टेस्ट सपोर्ट शामिल।',
    durationsTitle: 'अपनी सुविधा के अनुसार दिन चुनें',
    durations: [
      { days: '7 दिन', pace: '22 किमी / दिन', total: 'कुल 154 किमी', note: 'तेज़ रिफ्रेशर' },
      { days: '10 दिन', pace: '15 किमी / दिन', total: 'कुल 150 किमी', note: 'आत्मविश्वास बढ़ाने हेतु' },
      { days: '15 दिन', pace: '10 किमी / दिन', total: 'कुल 150 किमी', note: 'नए सीखने वालों के लिए उत्तम' },
      { days: '30 दिन', pace: '5 किमी / दिन', total: 'कुल 150 किमी', note: 'आराम से सीखने हेतु' }
    ],
    quizCorrect: 'बिल्कुल सही!',
    quizWrong: 'यह गलत है — हरे रंग में सही उत्तर देखें।',
    quizNext: 'अगला प्रश्न',
    quizSeeScore: 'परिणाम देखें',
    quizFullLink: 'पूरा RTO अभ्यास पोर्टल खोलें',
    apkStepsTitle: 'एंड्रॉइड ऐप कैसे इंस्टॉल करें (3 आसान कदम)',
    apkSteps: [
      'नीचे "Android APK डाउनलोड करें (3.9 MB)" बटन दबाएं।',
      'डाउनलोड हुई फ़ाइल खोलें और अनुमति मांगने पर "Allow" चुनें।',
      'Install दबाएं और अपने Google या ईमेल खाते से लॉग इन करें।'
    ],
    apkBtn: 'Android APK डाउनलोड करें (3.9 MB)',
    apkSub: 'Android 8.0+ • सुरक्षित ऐप • छात्रों के लिए मुफ्त',
    contactTitle: 'नंद्याल में संपर्क करें या मिलें',
    contactSub: 'समझ नहीं आ रहा कौन सा बैच चुनें? हमें कॉल या संदेश करें, हमारी टीम मदद करेगी।',
    onlyNandyal: 'स्कूल स्थान: केवल नंद्याल, आंध्र प्रदेश'
  },
  TE: {
    howTitle: 'ఈ వెబ్‌సైట్ & యాప్‌ను 3 సులభ దశల్లో ఉపయోగించండి',
    howSub: 'నంద్యాలలో డ్రైవింగ్ నేర్చుకోవాలన్నా లేదా ఉచిత RTO పరీక్ష ప్రాక్టీస్ చేయాలన్నా ఇక్కడ ప్రారంభించండి.',
    steps: [
      {
        num: 'దశ 1',
        title: 'బ్యాచ్ బుక్ చేయండి (2 నిమిషాలు)',
        desc: 'కేవలం డ్రైవింగ్ (₹3,500) లేదా డ్రైవింగ్ + లైసెన్స్ (₹5,000), 7–30 రోజులు మరియు మీకు అనుకూలమైన సమయం ఎంచుకోండి.',
        cta: 'ఇప్పుడే బుక్ చేయండి',
        href: '/booking'
      },
      {
        num: 'దశ 2',
        title: 'ఉచిత RTO టెస్ట్ ప్రాక్టీస్',
        desc: 'తెలుగు, హిందీ లేదా ఇంగ్లీష్‌లో ట్రాఫిక్ గుర్తులు మరియు నిజమైన RTO ప్రశ్నలను ప్రాక్టీస్ చేయండి.',
        cta: 'స్టడీ పోర్టల్ తెరవండి',
        href: '/study'
      },
      {
        num: 'దశ 3',
        title: 'ఆండ్రాయిడ్ యాప్ వాడండి',
        desc: 'పార్కింగ్ సిమ్యులేషన్లు, ఫ్లాష్‌కార్డులు మరియు మీ క్లాస్ సమయాలు చూడటానికి మా ఆండ్రాయిడ్ యాప్ డౌన్‌లోడ్ చేసుకోండి.',
        cta: 'యాప్ డౌన్‌లోడ్',
        href: '#download-app'
      }
    ],
    planTag1: 'డ్రైవింగ్ మాత్రమే',
    planTitle1: 'కేవలం డ్రైవింగ్ క్లాసులు',
    planPrice1: '₹3,500',
    planDesc1: 'డ్యూయల్-కంట్రోల్ కార్లలో రోడ్ శిక్షణ: క్లచ్ బ్యాలెన్స్, గేర్లు, సిటీ ట్రాఫిక్, పార్కింగ్ మరియు RTO ట్రాక్ ప్రాక్టీస్.',
    planTag2: 'ఎక్కువ మంది ఎంచుకునేది',
    planTitle2: 'డ్రైవింగ్ + పూర్తి లైసెన్స్ సహాయం',
    planPrice2: '₹5,000',
    planDesc2: 'డ్రైవింగ్ క్లాసులతో పాటు LLR మరియు DL దరఖాస్తు సహాయం, డాక్యుమెంటేషన్ మరియు టెస్ట్ సపోర్ట్.',
    durationsTitle: 'మీ సమయానికి తగిన రోజులు ఎంచుకోండి',
    durations: [
      { days: '7 రోజులు', pace: 'రోజుకు 22 కి.మీ', total: 'మొత్తం 154 కి.మీ', note: 'త్వరిత రిఫ్రెషర్' },
      { days: '10 రోజులు', pace: 'రోజుకు 15 కి.మీ', total: 'మొత్తం 150 కి.మీ', note: 'ధైర్యం కోసం' },
      { days: '15 రోజులు', pace: 'రోజుకు 10 కి.మీ', total: 'మొత్తం 150 కి.మీ', note: 'కొత్తవారికి ఉత్తమం' },
      { days: '30 రోజులు', pace: 'రోజుకు 5 కి.మీ', total: 'మొత్తం 150 కి.మీ', note: 'నిదానంగా నేర్చుకోవడానికి' }
    ],
    quizCorrect: 'సరైన సమాధానం!',
    quizWrong: 'తప్పు — ఆకుపచ్చ రంగులో ఉన్న సరైన సమాధానం చూడండి.',
    quizNext: 'తదుపరి ప్రశ్న',
    quizSeeScore: 'ఫలితం చూడండి',
    quizFullLink: 'పూర్తి RTO ప్రాక్టీస్ పోర్టల్ తెరవండి',
    apkStepsTitle: 'ఆండ్రాయిడ్ యాప్ ఎలా ఇన్‌స్టాల్ చేయాలి (3 సులభ దశలు)',
    apkSteps: [
      'కింద ఉన్న "Android APK డౌన్‌లోడ్ (3.9 MB)" బటన్ నొక్కండి.',
      'డౌన్‌లోడ్ అయిన ఫైల్ తెరిచి, అనుమతి అడిగితే "Allow" నొక్కండి.',
      'Install నొక్కి, Google లేదా మీ ఇమెయిల్‌తో సైన్ ఇన్ అవ్వండి.'
    ],
    apkBtn: 'Android APK డౌన్‌లోడ్ (3.9 MB)',
    apkSub: 'Android 8.0+ • సురక్షిత యాప్ • విద్యార్థులకు ఉచితం',
    contactTitle: 'నంద్యాలలో మమ్మల్ని కలవండి లేదా మెసేజ్ చేయండి',
    contactSub: 'ఏ బ్యాచ్ ఎంచుకోవాలో తెలియకపోతే కాల్ చేయండి లేదా మెసేజ్ పంపండి.',
    onlyNandyal: 'స్కూల్ చిరునామా: నంద్యాల, ఆంధ్రప్రదేశ్ మాత్రమే'
  }
} as const

export default function LandingClient({ courses, branding, gallery = [] }: LandingClientProps) {
  const { t } = useTranslation()
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as 'EN' | 'HI' | 'TE') || 'EN'
  const g = GUIDE_DICT[lang] || GUIDE_DICT.EN

  const [activeFaq, setActiveFaq] = useState<number | null>(0)
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0)
  const defaultGallery = [
    {
      id: 'd1',
      imageKey: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop',
      caption: 'Dual-Control Training Fleet'
    },
    {
      id: 'd2',
      imageKey: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1000&auto=format&fit=crop',
      caption: '1-on-1 Calm Road Coaching'
    },
    {
      id: 'd3',
      imageKey: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop',
      caption: 'RTO Track & Parking Practice'
    }
  ]
  const galleryItems = gallery.length > 0 ? gallery : defaultGallery

  useEffect(() => {
    if (galleryItems.length <= 1) return
    const interval = setInterval(() => {
      setCurrentGalleryIndex((prev) => (prev + 1) % galleryItems.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [galleryItems.length])

  const nextSlide = () => setCurrentGalleryIndex((prev) => (prev + 1) % galleryItems.length)
  const prevSlide = () => setCurrentGalleryIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    try {
      const res = await fetch('/api/public/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      })
      if (res.ok) {
        setSubmitStatus('success')
        setContactForm({ name: '', phone: '', email: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const FAQ_DATA = [
    { q: t('faq.1.q'), a: t('faq.1.a') },
    { q: t('faq.2.q'), a: t('faq.2.a') },
    { q: t('faq.3.q'), a: t('faq.3.a') },
    { q: t('faq.4.q'), a: t('faq.4.a') },
    { q: t('faq.5.q'), a: t('faq.5.a') }
  ]

  const TESTIMONIALS = [
    { name: 'K. Venkata Rao', role: 'Nandyal Student', rating: 5, quote: t('test.1.q') },
    { name: 'G. Rajesh Reddy', role: 'Nandyal Student', rating: 5, quote: t('test.2.q') },
    { name: 'M. Lakshmi Pavani', role: 'Nandyal Student', rating: 5, quote: t('test.3.q') }
  ]

  const QUIZ_QUESTIONS = [
    { q: t('quiz.1.q'), options: [t('quiz.1.o1'), t('quiz.1.o2'), t('quiz.1.o3'), t('quiz.1.o4')], answer: 1 },
    { q: t('quiz.2.q'), options: [t('quiz.2.o1'), t('quiz.2.o2'), t('quiz.2.o3'), t('quiz.2.o4')], answer: 2 },
    { q: t('quiz.3.q'), options: [t('quiz.3.o1'), t('quiz.3.o2'), t('quiz.3.o3'), t('quiz.3.o4')], answer: 2 }
  ]

  const [quizStep, setQuizStep] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [showQuizResult, setShowQuizResult] = useState(false)

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return
    setSelectedOption(idx)
    if (idx === QUIZ_QUESTIONS[quizStep].answer) {
      setQuizScore((prev) => prev + 1)
    }
  }

  const handleNextQuestion = () => {
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep((prev) => prev + 1)
      setSelectedOption(null)
    } else {
      setShowQuizResult(true)
    }
  }

  const resetQuiz = () => {
    setQuizStep(0)
    setSelectedOption(null)
    setQuizScore(0)
    setShowQuizResult(false)
  }

  const academyName = branding?.academyName || 'Sri Guru Driving School'
  const logoUrl = branding?.logoUrl

  return (
    <div className="w-full min-h-screen bg-void text-text-1 font-body">
      {/* 1. ASYMMETRIC EDITORIAL HERO */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 px-4 sm:px-6 border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold mb-5">
              <MapPin className="w-4 h-4 shrink-0" />
              {t('landing.badge')}
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-1 leading-[1.08] mb-5">
              {t('landing.title.1')}{' '}
              <span className="text-primary">{t('landing.title.2')}</span>
            </h1>

            <p className="text-base sm:text-lg text-text-2 leading-relaxed max-w-2xl mb-8">
              {t('landing.desc')}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-8">
              <Link
                href="/booking"
                className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>{t('landing.book')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/study"
                className="px-6 py-3.5 rounded-xl bg-surface-2 hover:bg-border/50 border border-border text-text-1 font-semibold text-base flex items-center justify-center gap-2 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-primary" />
                <span>{lang === 'EN' ? 'Try Free RTO Mock Test' : lang === 'HI' ? 'मुफ्त RTO मॉक टेस्ट दें' : 'ఉచిత RTO మాక్ టెస్ట్ రాయండి'}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-2 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-success" />
                {t('landing.f1.title')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                {t('landing.f3.desc')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-accent" />
                {t('landing.f4.title')}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-border bg-surface-2 aspect-[4/3] shadow-sm">
              <Image
                src="/academy-hero.png"
                alt="Sri Guru Driving School dual-control training vehicle in Nandyal"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1">
                  {g.onlyNandyal}
                </p>
                <p className="text-sm sm:text-base font-semibold leading-snug">
                  Shop No. 27282-P2, Near Anu Hospital, Kadapa Road, Nandyal
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLEAR 3-STEP HOW-TO GUIDE FOR EVERYDAY USERS */}
      <section className="py-14 md:py-20 px-4 sm:px-6 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-1 tracking-tight mb-2">
              {g.howTitle}
            </h2>
            <p className="text-base text-text-2">{g.howSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {g.steps.map((step) => (
              <div
                key={step.num}
                className="bg-surface border border-border rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold mb-3">
                    {step.num}
                  </span>
                  <h3 className="font-display text-xl font-bold text-text-1 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{step.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRANSPARENT COURSES, FEES & DURATIONS */}
      <section id="courses" className="py-14 md:py-20 px-4 sm:px-6 border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-1 tracking-tight mb-3">
              {t('landing.curriculum.title')}
            </h2>
            <p className="text-base sm:text-lg text-text-2">
              {t('landing.curriculum.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {/* Plan 1 */}
            <div className="bg-void border border-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-surface-2 border border-border text-text-2 text-xs font-semibold">
                    {g.planTag1}
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-text-1">
                    {g.planPrice1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">
                  {g.planTitle1}
                </h3>
                <p className="text-sm sm:text-base text-text-2 leading-relaxed mb-5">
                  {g.planDesc1}
                </p>
                <ul className="space-y-2.5 text-sm text-text-1 font-medium">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>{t('landing.course.f1')}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>{t('landing.course.f2')}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>{t('landing.course.f3')}</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/booking"
                className="w-full py-3.5 px-5 rounded-xl bg-surface hover:bg-surface-2 border border-border text-text-1 font-semibold text-sm text-center transition-colors"
              >
                {t('general.selectProgram')}
              </Link>
            </div>

            {/* Plan 2 */}
            <div className="bg-void border-2 border-primary rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                    {g.planTag2}
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-primary">
                    {g.planPrice2}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">
                  {g.planTitle2}
                </h3>
                <p className="text-sm sm:text-base text-text-2 leading-relaxed mb-5">
                  {g.planDesc2}
                </p>
                <ul className="space-y-2.5 text-sm text-text-1 font-medium">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>{t('landing.course.f1')}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>{t('landing.f4.desc')}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>{t('landing.course.f2')} + {t('landing.course.f3')}</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/booking"
                className="w-full py-3.5 px-5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm text-center transition-colors"
              >
                {t('general.selectProgram')}
              </Link>
            </div>
          </div>

          {/* Clear Duration Grid */}
          <div className="bg-void border border-border rounded-2xl p-5 sm:p-6">
            <h3 className="font-display text-lg font-bold text-text-1 mb-4">
              {g.durationsTitle}
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {g.durations.map((d) => (
                <div key={d.days} className="bg-surface border border-border rounded-xl p-4">
                  <div className="font-display text-xl font-bold text-text-1">{d.days}</div>
                  <div className="font-mono text-sm font-semibold text-primary mt-1">{d.pace}</div>
                  <div className="text-xs text-text-3 mt-1">{d.total} • {d.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY FAMILIES TRUST US */}
      <section className="py-14 md:py-20 px-4 sm:px-6 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-1 tracking-tight mb-3">
              {t('landing.features.title')}
            </h2>
            <p className="text-base sm:text-lg text-text-2">
              {t('landing.features.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f1.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f1.desc')}</p>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f2.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f2.desc')}</p>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f3.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f3.desc')}</p>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f4.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f4.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE FREE RTO PRACTICE CHECK */}
      <section id="quick-test" className="py-14 md:py-20 px-4 sm:px-6 border-b border-border bg-surface">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-1 tracking-tight mb-2">
              {t('landing.quiz.title')}
            </h2>
            <p className="text-base text-text-2">{t('landing.quiz.desc')}</p>
          </div>

          <div className="bg-void border border-border rounded-2xl p-6 sm:p-8">
            {!showQuizResult ? (
              <div>
                <div className="flex items-center justify-between text-xs font-mono font-semibold text-text-3 mb-4">
                  <span>Question {quizStep + 1} of {QUIZ_QUESTIONS.length}</span>
                  <span>Score: {quizScore}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-text-1 mb-6">
                  {QUIZ_QUESTIONS[quizStep].q}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => {
                    const isAnswered = selectedOption !== null
                    const isCorrectOpt = idx === QUIZ_QUESTIONS[quizStep].answer
                    const isPicked = idx === selectedOption

                    let btnStyle = 'bg-surface border-border text-text-1 hover:border-primary'
                    if (isAnswered) {
                      if (isCorrectOpt) {
                        btnStyle = 'bg-success/10 border-success text-success font-semibold'
                      } else if (isPicked) {
                        btnStyle = 'bg-danger/10 border-danger text-danger font-semibold'
                      } else {
                        btnStyle = 'bg-surface border-border text-text-3 opacity-70'
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`px-4 py-3.5 rounded-xl border text-left text-sm sm:text-base transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrectOpt && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        {isAnswered && isPicked && !isCorrectOpt && <XCircle className="w-4 h-4 shrink-0" />}
                      </button>
                    )
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-border">
                    <p className={`text-sm font-semibold ${selectedOption === QUIZ_QUESTIONS[quizStep].answer ? 'text-success' : 'text-danger'}`}>
                      {selectedOption === QUIZ_QUESTIONS[quizStep].answer ? g.quizCorrect : g.quizWrong}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                    >
                      <span>{quizStep < QUIZ_QUESTIONS.length - 1 ? g.quizNext : g.quizSeeScore}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {quizScore}/{QUIZ_QUESTIONS.length}
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">
                  {quizScore === QUIZ_QUESTIONS.length
                    ? 'Great job! You got all 3 right.'
                    : 'Good practice! Review the full RTO test anytime.'}
                </h3>
                <p className="text-sm text-text-2 mb-6">
                  Ready for more? Try our full 15-question RTO mock test and road sign flashcards.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-surface border border-border text-text-1 text-sm font-semibold hover:bg-surface-2"
                  >
                    Try Again
                  </button>
                  <Link
                    href="/study"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold"
                  >
                    {g.quizFullLink}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. ANDROID APP DOWNLOAD + CLEAR 3-STEP INSTALL GUIDE */}
      <section id="download-app" className="py-14 md:py-20 px-4 sm:px-6 border-b border-border">
        <div className="max-w-5xl mx-auto bg-surface border border-border rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold mb-4">
              <Smartphone className="w-4 h-4" />
              Android Mobile App
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-1 mb-3">
              {t('landing.app.title')}
            </h2>
            <p className="text-sm sm:text-base text-text-2 leading-relaxed mb-6">
              {t('landing.app.desc')}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="/downloads/sriguru-rto-app.apk"
                download
                className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{g.apkBtn}</span>
              </a>
              <span className="text-xs text-text-3 font-medium">{g.apkSub}</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-void border border-border rounded-xl p-5">
            <h3 className="font-display text-sm font-bold text-text-1 mb-3">
              {g.apkStepsTitle}
            </h3>
            <ol className="space-y-3">
              {g.apkSteps.map((stepText, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-text-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{stepText}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 7. SCHOOL GALLERY */}
      <section id="gallery" className="py-14 md:py-20 px-4 sm:px-6 border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-1 tracking-tight mb-2">
                {t('landing.gallery.title')}
              </h2>
              <p className="text-base text-text-2">{t('landing.gallery.desc')}</p>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              <span>{t('landing.gallery.link')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative max-w-4xl mx-auto h-[300px] sm:h-[420px] rounded-2xl overflow-hidden border border-border bg-surface-2">
            <Image
              src={galleryItems[currentGalleryIndex].imageKey}
              alt={galleryItems[currentGalleryIndex].caption || 'Sri Guru Driving School photo'}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 block mb-1">
                  {t('landing.gallery.badge')}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  {galleryItems[currentGalleryIndex].caption}
                </h3>
              </div>
              <span className="text-xs font-mono bg-black/60 px-3 py-1 rounded-full">
                {currentGalleryIndex + 1} / {galleryItems.length}
              </span>
            </div>

            {galleryItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 8. REVIEWS & COMMON QUESTIONS */}
      <section className="py-14 md:py-20 px-4 sm:px-6 border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-1 mb-6">
              {t('landing.reviews.title')}
            </h2>
            <div className="space-y-4">
              {TESTIMONIALS.map((item, idx) => (
                <div key={idx} className="bg-surface border border-border rounded-2xl p-6">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-text-1 leading-relaxed mb-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-text-1">{item.name}</div>
                      <div className="text-xs text-text-3">{item.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="faq">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-1 mb-6 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-primary" />
              <span>{t('landing.faq.title')}</span>
            </h2>
            <div className="space-y-3">
              {FAQ_DATA.map((faq, idx) => {
                const isOpen = activeFaq === idx
                return (
                  <div key={idx} className="bg-surface border border-border rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
                    >
                      <span className="font-semibold text-sm sm:text-base text-text-1">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-text-3 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-text-2 leading-relaxed border-t border-border/60 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT & LOCATION */}
      <section id="contact" className="py-14 md:py-20 px-4 sm:px-6 bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl font-bold text-text-1 mb-3">
                {g.contactTitle}
              </h2>
              <p className="text-base text-text-2 mb-8">
                {g.contactSub}
              </p>

              <div className="space-y-5">
                <a href="tel:+919642589121" className="flex items-start gap-3.5 group">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-text-3 uppercase">Phone / WhatsApp</div>
                    <div className="text-base font-bold text-text-1 group-hover:text-primary">+91 96425 89121</div>
                  </div>
                </a>

                <a href="mailto:gurudrivingschool264@gmail.com" className="flex items-start gap-3.5 group">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-text-3 uppercase">Email</div>
                    <div className="text-base font-bold text-text-1 group-hover:text-primary break-all">gurudrivingschool264@gmail.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-success/10 text-success flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-text-3 uppercase">Address (Nandyal Only)</div>
                    <div className="text-sm sm:text-base font-medium text-text-1">
                      Shop No. 27282-P2, Near Anu Hospital, Bommalasatram, Kadapa Road, Nandyal, Andhra Pradesh
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-void border border-border rounded-2xl p-6 sm:p-8">
            {submitStatus === 'success' ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-4">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">Message Received</h3>
                <p className="text-sm text-text-2 mb-6">Our Nandyal office will call you shortly.</p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-text-1 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-text-1 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-text-1 mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      required
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="e.g. 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-text-1 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-text-1 mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="name@gmail.com"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-text-1 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-text-1 mb-1.5">
                    How can we help? *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Ask about batch timings, car training, or license help..."
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-text-1 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                {submitStatus === 'error' && (
                  <p className="text-sm font-semibold text-danger">
                    Could not send your message. Please call +91 96425 89121 or try again.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="border-t border-border bg-void py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <div className="relative w-10 h-10">
                <Image src={logoUrl} alt={`${academyName} logo`} fill className="object-contain rounded" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                <Car className="w-5 h-5" />
              </div>
            )}
            <div>
              <div className="font-display font-bold text-base text-text-1">{academyName}</div>
              <div className="text-xs text-text-3">Nandyal, Andhra Pradesh</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium text-text-2">
            <Link href="/#courses" className="hover:text-text-1">Courses</Link>
            <Link href="/study" className="hover:text-text-1">Free RTO Practice</Link>
            <Link href="/booking" className="hover:text-text-1">Book Lesson</Link>
            <Link href="/admin-portal-login" className="hover:text-text-1">Student Login</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
