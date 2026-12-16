"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  CarFront,
  MapPin,
  Target,
  ShieldCheck,
  Zap,
  ChevronRight,
  ChevronLeft,
  CheckCircle2
} from 'lucide-react'
import { useXPStore } from '@/lib/stores/xp-store'
import { useLanguageStore } from '@/store/languageStore'

const ONBOARDING_DICT = {
  EN: {
    steps: [
      {
        id: 'experience',
        title: 'What is your current driving experience?',
        subtitle: 'This helps us calibrate your lesson and simulation difficulty.',
        options: [
          { id: 'novice', label: 'Complete Novice', desc: 'Never been behind the wheel.', icon: CarFront },
          { id: 'beginner', label: 'Beginner', desc: 'A few hours of practice.', icon: MapPin },
          { id: 'refresher', label: 'Needs Refresher', desc: 'Know how to drive, but out of practice.', icon: Target }
        ]
      },
      {
        id: 'goals',
        title: 'What is your primary training goal?',
        subtitle: 'We will personalize your roadmap to focus on this.',
        options: [
          { id: 'license', label: 'RTO License Clearance', desc: 'Focus strictly on passing the exams.', icon: ShieldCheck },
          { id: 'defensive', label: 'Defensive Driving Mastery', desc: 'Learn to handle busy traffic safely.', icon: ShieldCheck },
          { id: 'fast', label: 'Fast-Track', desc: 'Get on the road as quickly as safely possible.', icon: Zap }
        ]
      }
    ],
    back: 'Back',
    continueBtn: 'Continue',
    finishBtn: 'Save & Start Learning',
    creatingTitle: 'Creating Your Study Plan',
    creatingSub: 'Saving your learning preferences...',
    toastOkTitle: 'Profile Calibrated',
    toastOkDesc: 'Welcome to the Academy. +50 XP granted.',
    toastErrTitle: 'Error',
    toastErrDesc: 'Connection failed. Please try again.'
  },
  HI: {
    steps: [
      {
        id: 'experience',
        title: 'आपका वर्तमान ड्राइविंग अनुभव क्या है?',
        subtitle: 'इससे हमें आपके अभ्यास और सिमुलेशन का स्तर चुनने में मदद मिलती है।',
        options: [
          { id: 'novice', label: 'बिल्कुल नया', desc: 'पहले कभी गाड़ी नहीं चलाई।', icon: CarFront },
          { id: 'beginner', label: 'शुरुआती', desc: 'कुछ घंटे अभ्यास किया है।', icon: MapPin },
          { id: 'refresher', label: 'रिफ्रेशर चाहिए', desc: 'गाड़ी चलानी आती है, पर अभ्यास कम है।', icon: Target }
        ]
      },
      {
        id: 'goals',
        title: 'आपका मुख्य लक्ष्य क्या है?',
        subtitle: 'हम आपका अध्ययन रोडमैप इसी के अनुसार तैयार करेंगे।',
        options: [
          { id: 'license', label: 'RTO लाइसेंस परीक्षा पास करना', desc: 'RTO टेस्ट में सफलता पर पूरा ध्यान।', icon: ShieldCheck },
          { id: 'defensive', label: 'सुरक्षित शहर ड्राइविंग', desc: 'ट्रैफिक और कठिन मोड़ों को संभालना सीखें।', icon: ShieldCheck },
          { id: 'fast', label: 'फास्ट-ट्रैक कोर्स', desc: 'सुरक्षित रूप से जल्दी सड़क पर आत्मविश्वास पाएं।', icon: Zap }
        ]
      }
    ],
    back: 'पीछे',
    continueBtn: 'आगे बढ़ें',
    finishBtn: 'सहेजें और शुरू करें',
    creatingTitle: 'आपकी स्टडी योजना बन रही है',
    creatingSub: 'आपकी प्राथमिकताएं सेव हो रही हैं...',
    toastOkTitle: 'प्रोफ़ाइल सेट हुई',
    toastOkDesc: 'स्वागत है! +50 XP मिले।',
    toastErrTitle: 'त्रुटि',
    toastErrDesc: 'कनेक्शन विफल। कृपया पुनः प्रयास करें।'
  },
  TE: {
    steps: [
      {
        id: 'experience',
        title: 'మీ ప్రస్తుత డ్రైవింగ్ అనుభవం ఎంత?',
        subtitle: 'దీని ఆధారంగా మీ పాఠాలు మరియు సిమ్యులేషన్ స్థాయిని సిద్ధం చేస్తాము.',
        options: [
          { id: 'novice', label: 'పూర్తిగా కొత్తవారు', desc: 'ఇప్పటివరకు కారు నడపలేదు.', icon: CarFront },
          { id: 'beginner', label: 'ప్రారంభకుడు', desc: 'కొన్ని గంటలు మాత్రమే నడిపాను.', icon: MapPin },
          { id: 'refresher', label: 'రిఫ్రెషర్ అవసరం', desc: 'డ్రైవింగ్ తెలుసు కానీ ప్రాక్టీస్ తగ్గింది.', icon: Target }
        ]
      },
      {
        id: 'goals',
        title: 'మీ ప్రధాన లక్ష్యం ఏమిటి?',
        subtitle: 'మీ స్టడీ రోడ్‌మ్యాప్‌ను దీనికి అనుగుణంగా సిద్ధం చేస్తాము.',
        options: [
          { id: 'license', label: 'RTO లైసెన్స్ పరీక్ష పాస్ కావడం', desc: 'పరీక్షలో సులభంగా పాస్ కావడంపై దృష్టి.', icon: ShieldCheck },
          { id: 'defensive', label: 'సురక్షితమైన రోడ్ డ్రైవింగ్', desc: 'ట్రాఫిక్ మరియు కష్టమైన పరిస్థితులను నేర్చుకోండి.', icon: ShieldCheck },
          { id: 'fast', label: 'ఫాస్ట్-ట్రాక్ ట్రైనింగ్', desc: 'తక్కువ సమయంలో సురక్షితంగా రోడ్డుపై నడపండి.', icon: Zap }
        ]
      }
    ],
    back: 'వెనుకకు',
    continueBtn: 'కొనసాగండి',
    finishBtn: 'సేవ్ చేసి ప్రారంభించండి',
    creatingTitle: 'మీ స్టడీ ప్లాన్ సిద్ధమవుతోంది',
    creatingSub: 'మీ వివరాలను సేవ్ చేస్తున్నాము...',
    toastOkTitle: 'ప్రొఫైల్ సిద్ధమైంది',
    toastOkDesc: 'అకాడమీకి స్వాగతం! +50 XP లభించింది.',
    toastErrTitle: 'లోపం',
    toastErrDesc: 'కనెక్షన్ విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.'
  }
}

export default function OnboardingFlow() {
  const router = useRouter()
  const { addToast, addXP } = useXPStore()
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof ONBOARDING_DICT) || 'EN'
  const t = ONBOARDING_DICT[lang] || ONBOARDING_DICT.EN

  const [currentStep, setCurrentStep] = useState(0)
  const [selections, setSelections] = useState<Record<string, string>>({})
  const [isCompleting, setIsCompleting] = useState(false)

  const handleSelect = (stepId: string, optionId: string) => {
    setSelections(prev => ({ ...prev, [stepId]: optionId }))
  }

  const handleNext = () => {
    if (currentStep < t.steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      finishOnboarding()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const finishOnboarding = async () => {
    setIsCompleting(true)

    try {
      const response = await fetch('/api/student/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experience: selections['experience'],
          goals: selections['goals']
        })
      })

      if (!response.ok) {
        throw new Error('Failed to complete onboarding')
      }

      addXP(50)
      addToast({
        title: t.toastOkTitle,
        description: t.toastOkDesc,
        type: 'xp'
      })
      router.push('/student/dashboard')
    } catch (err) {
      console.error(err)
      setIsCompleting(false)
      addToast({
        title: t.toastErrTitle,
        description: t.toastErrDesc,
        type: 'error'
      })
    }
  }

  const step = t.steps[currentStep]
  const canProceed = selections[step?.id] !== undefined

  return (
    <div className="min-h-screen bg-void text-text-1 flex flex-col items-center justify-center p-6 relative overflow-hidden font-body">
      <div className="absolute top-12 w-full max-w-2xl px-6 flex items-center justify-between z-10">
        <div className="flex gap-2">
          {t.steps.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-500 ease-spring ${
                idx <= currentStep ? 'bg-primary w-12 shadow-[0_0_8px_rgba(37,99,235,0.6)]' : 'bg-surface border border-border w-8'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isCompleting ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full max-w-2xl z-10 mt-12"
          >
            <div className="mb-10 text-center">
              <h1 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight text-text-1">
                {step.title}
              </h1>
              <p className="text-text-2 text-lg">{step.subtitle}</p>
            </div>

            <div className="grid gap-4">
              {step.options.map((opt) => {
                const isSelected = selections[step.id] === opt.id
                const Icon = opt.icon
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelect(step.id, opt.id)}
                    className={`relative p-6 rounded-2xl flex items-center gap-6 text-left transition-all duration-300 overflow-hidden group outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isSelected
                        ? 'bg-primary/10 border-primary shadow-[0_0_24px_rgba(37,99,235,0.15)]'
                        : 'bg-surface border-border hover:border-primary/50 hover:bg-surface-2'
                    } border`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="active-bar"
                        className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"
                      />
                    )}

                    <div className={`p-4 rounded-xl transition-colors ${isSelected ? 'bg-primary/20 text-primary' : 'bg-void text-text-3 group-hover:text-primary/70'}`}>
                      <Icon className="w-8 h-8" />
                    </div>

                    <div>
                      <h3 className={`text-xl font-display font-semibold mb-1 ${isSelected ? 'text-primary' : 'text-text-1'}`}>
                        {opt.label}
                      </h3>
                      <p className="text-sm text-text-2">{opt.desc}</p>
                    </div>

                    {isSelected && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-auto text-primary">
                        <CheckCircle2 className="w-6 h-6" />
                      </motion.div>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="mt-12 flex justify-between items-center">
              <button
                onClick={handleBack}
                disabled={currentStep === 0}
                className="px-6 py-3 min-h-[44px] rounded-full text-text-2 hover:text-text-1 transition-colors disabled:opacity-0 flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                {t.back}
              </button>

              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={`px-8 py-3 min-h-[44px] rounded-full font-semibold flex items-center gap-2 transition-all ${
                  canProceed
                    ? 'bg-primary text-white shadow-flagship hover:bg-primary/90 active:scale-95'
                    : 'bg-surface border border-border text-text-3 cursor-not-allowed'
                }`}
              >
                {currentStep === t.steps.length - 1 ? t.finishBtn : t.continueBtn}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="completing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center z-10"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              className="w-16 h-16 border-4 border-surface border-t-primary rounded-full mb-8"
            />
            <h2 className="text-3xl font-display font-bold text-text-1 mb-2">{t.creatingTitle}</h2>
            <p className="text-text-2 font-mono text-sm">{t.creatingSub}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
