"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check,
  X as XIcon,
  Clock,
  BookOpen,
  RotateCcw,
  ArrowRight,
  Play
} from 'lucide-react'

// Import icons
import * as RoadSigns from '@/lib/icons/road-signs'

// Import SignCard component
import { SignCard } from '@/components/student/SignCard'

// Import Zustand stores
import { useXPStore } from '@/lib/stores/xp-store'

import { QuizQuestionItem, ROAD_SIGNS_DATA, QUIZ_QUESTIONS } from '@/lib/data/rto-data'
import { getSignExplanation } from '@/lib/data/sign-explanations'
import { useLanguageStore } from '@/store/languageStore'

const PAGE_DICT = {
  EN: {
    dashboardTitle: 'RTO Theoretical Dashboard',
    learningCenter: 'RTO Learning Center',
    learningDesc: 'Master mandatory signs, signal states and regional laws to unlock full safety checkpoints.',
    signboardsGrid: 'Signboards Grid',
    flashcards: '3D Flashcards',
    mockExam: 'RTO Mock Exam',
    noSigns: 'No signs found',
    noSignsDesc: 'No signs are available for this category yet.',
    conceptFlashcards: 'Concept Flashcards',
    reviewRules: 'Review Active Road Rules',
    flashcardHint: 'Tap to flip, swipe left (forgot) or right (mastered).',
    forget: 'FORGET',
    mastered: 'MASTERED',
    conceptCard: 'Concept Card',
    zebraLoop: 'Zebra Loop',
    clickToFlip: 'Click to Flip',
    rtoRules: 'RTO Driving Rules',
    xpLog: '+5 XP Log',
    conceptMeaning: 'Concept Meaning',
    safetySteps: 'Student Safety Steps',
    swipeHint: 'Swipe Left (Forgot) | Swipe Right (Mastered)',
    flip: 'Flip',
    question: 'Question',
    of: 'of',
    remaining: 's remaining',
    concept: 'Concept',
    regulationCode: 'Traffic Regulation Code',
    spiderDashboard: 'Spider Accuracy Dashboard',
    assessmentLog: 'Mock RTO Assessment Log',
    totalAccuracy: 'Total Accuracy',
    correctSigns: 'Correct Signs',
    dashboardInsight: 'RTO Dashboard Insight',
    insightDesc: 'Your response matrices suggest high mastery on standard Signs and Rules, with minor road sign gaps flagged under "Laws" topics. Reviewing concept flashcards is suggested.',
    retakeExam: 'Retake Exam',
    studyMaterials: 'Study Materials',
    notTested: 'Not Tested',
    howWorks: 'How This Test Works',
    examIntro: 'Practice 15 real-style questions (8 Road Signs + 7 Traffic Rules). You need 9 correct answers to pass.',
    timedTitle: 'Exam Mode (30s timer)',
    timedDesc: 'Simulates the real RTO computer test.',
    relaxedTitle: 'Relaxed Mode (No timer)',
    relaxedDesc: 'Take your time reading each question.',
    startTimed: 'Start Timed Exam',
    startRelaxed: 'Start Practice Test',
    noTimer: 'No Timer',
    quitBtn: 'Quit',
    signIdLabel: 'Road Sign Identification',
    resultSummary: 'Result Summary',
    passedTitle: 'PASSED — Great Job!',
    failedTitle: 'Keep Practicing — Almost There',
    passedDesc: 'You met the RTO pass mark (9/15 or more).',
    failedDesc: 'You need at least 9 correct answers out of 15 to pass.',
    topicBreakdown: 'Topic Breakdown',
    reviewAnswers: 'Review Your Answers',
    yourAnswer: 'Your answer:',
    correctAnswer: 'Correct answer:',
    timedOut: 'Timed out',
    categories: {
      'Signs': 'Signs',
      'Signals': 'Signals',
      'Rules': 'Rules',
      'Parking': 'Parking',
      'Emergencies': 'Emergencies',
      'Laws': 'Laws'
    }
  },
  HI: {
    dashboardTitle: 'आरटीओ सैद्धांतिक डैशबोर्ड',
    learningCenter: 'आरटीओ लर्निंग सेंटर',
    learningDesc: 'पूर्ण सुरक्षा चौकियों को अनलॉक करने के लिए अनिवार्य संकेत, सिग्नल स्थिति और क्षेत्रीय कानूनों में महारत हासिल करें।',
    signboardsGrid: 'साइनबोर्ड ग्रिड',
    flashcards: '3D फ्लैशकार्ड',
    mockExam: 'आरटीओ मॉक परीक्षा',
    noSigns: 'कोई संकेत नहीं मिला',
    noSignsDesc: 'इस श्रेणी के लिए अभी तक कोई संकेत उपलब्ध नहीं हैं।',
    conceptFlashcards: 'अवधारणा फ्लैशकार्ड',
    reviewRules: 'सक्रिय सड़क नियमों की समीक्षा करें',
    flashcardHint: 'पलटने के लिए टैप करें, पॉइंटर वेलोसिटी के साथ लेफ्ट (भूल गए) या राइट (महारत हासिल) स्वाइप करें।',
    forget: 'भूल गए',
    mastered: 'महारत हासिल',
    conceptCard: 'अवधारणा कार्ड',
    zebraLoop: 'ज़ेबरा लूप',
    clickToFlip: 'पलटने के लिए क्लिक करें',
    rtoRules: 'आरटीओ ड्राइविंग नियम',
    xpLog: '+5 XP लॉग',
    conceptMeaning: 'अवधारणा का अर्थ',
    safetySteps: 'छात्र सुरक्षा कदम',
    swipeHint: 'बाएं स्वाइप करें (भूल गए) | दाएं स्वाइप करें (महारत हासिल)',
    flip: 'पलटें',
    question: 'प्रश्न',
    of: 'का',
    remaining: 'सेकंड शेष',
    concept: 'अवधारणा',
    regulationCode: 'यातायात विनियमन कोड',
    spiderDashboard: 'स्पाइडर सटीकता डैशबोर्ड',
    assessmentLog: 'मॉक आरटीओ मूल्यांकन लॉग',
    totalAccuracy: 'कुल सटीकता',
    correctSigns: 'सही संकेत',
    dashboardInsight: 'आरटीओ डैशबोर्ड इनसाइट',
    insightDesc: 'आपकी प्रतिक्रिया मैट्रिक मानक संकेतों और नियमों पर उच्च महारत का सुझाव देती है, जिसमें "कानून" विषयों के तहत मामूली सड़क संकेत अंतराल चिह्नित हैं। अवधारणा फ्लैशकार्ड की समीक्षा करने का सुझाव दिया गया है।',
    retakeExam: 'फिर से परीक्षा दें',
    studyMaterials: 'अध्ययन सामग्री',
    notTested: 'परीक्षित नहीं',
    howWorks: 'परीक्षा नियम',
    examIntro: '15 असली जैसे प्रश्नों का अभ्यास करें (8 सड़क संकेत + 7 नियम)। पास होने के लिए 9 सही उत्तर चाहिए।',
    timedTitle: 'परीक्षा मोड (30 सेकंड टाइमर)',
    timedDesc: 'असली RTO कंप्यूटर परीक्षा जैसा अनुभव।',
    relaxedTitle: 'बिना टाइमर अभ्यास',
    relaxedDesc: 'आराम से प्रश्न पढ़कर उत्तर दें।',
    startTimed: 'टाइम्ड परीक्षा शुरू करें',
    startRelaxed: 'अभ्यास टेस्ट शुरू करें',
    noTimer: 'कोई टाइमर नहीं',
    quitBtn: 'बाहर निकलें',
    signIdLabel: 'सड़क संकेत पहचान',
    resultSummary: 'परिणाम सारांश',
    passedTitle: 'उत्तीर्ण — बहुत बढ़िया!',
    failedTitle: 'अभ्यास जारी रखें',
    passedDesc: 'आपने RTO पास मार्क (9/15 या अधिक) हासिल कर लिए।',
    failedDesc: 'पास होने के लिए 15 में से कम से कम 9 सही उत्तर चाहिए।',
    topicBreakdown: 'विषयवार विश्लेषण',
    reviewAnswers: 'अपने उत्तरों की समीक्षा करें',
    yourAnswer: 'आपका उत्तर:',
    correctAnswer: 'सही उत्तर:',
    timedOut: 'समय समाप्त',
    categories: {
      'Signs': 'संकेत',
      'Signals': 'सिग्नल',
      'Rules': 'नियम',
      'Parking': 'पार्किंग',
      'Emergencies': 'आपात स्थिति',
      'Laws': 'कानून'
    }
  },
  TE: {
    dashboardTitle: 'RTO సైద్ధాంతిక డాష్‌బోర్డ్',
    learningCenter: 'RTO లెర్నింగ్ సెంటర్',
    learningDesc: 'పూర్తి భద్రతా తనిఖీ కేంద్రాలను అన్‌లాక్ చేయడానికి తప్పనిసరి సంకేతాలు, సిగ్నల్ స్థితులు మరియు ప్రాంతీయ చట్టాలపై పట్టు సాధించండి.',
    signboardsGrid: 'సైన్‌బోర్డ్స్ గ్రిడ్',
    flashcards: '3D ఫ్లాష్‌కార్డ్‌లు',
    mockExam: 'RTO మాక్ పరీక్ష',
    noSigns: 'ఎలాంటి సంకేతాలు కనుగొనబడలేదు',
    noSignsDesc: 'ఈ వర్గానికి ఇంకా ఎలాంటి సంకేతాలు అందుబాటులో లేవు.',
    conceptFlashcards: 'కాన్సెప్ట్ ఫ్లాష్‌కార్డ్‌లు',
    reviewRules: 'యాక్టివ్ రోడ్ రూల్స్‌ను సమీక్షించండి',
    flashcardHint: 'ఫ్లిప్ చేయడానికి నొక్కండి, పాయింటర్ వేగంతో ఎడమ (మర్చిపో) లేదా కుడి (మాస్టర్) స్వైప్ చేయండి.',
    forget: 'మర్చిపో',
    mastered: 'మాస్టర్డ్',
    conceptCard: 'కాన్సెప్ట్ కార్డ్',
    zebraLoop: 'జీబ్రా లూప్',
    clickToFlip: 'ఫ్లిప్ చేయడానికి క్లిక్ చేయండి',
    rtoRules: 'RTO డ్రైవింగ్ రూల్స్',
    xpLog: '+5 XP లాగ్',
    conceptMeaning: 'కాన్సెప్ట్ అర్థం',
    safetySteps: 'విద్యార్థి భద్రతా దశలు',
    swipeHint: 'ఎడమకు స్వైప్ చేయండి (మర్చిపోయాను) | కుడికి స్వైప్ చేయండి (మాస్టర్డ్)',
    flip: 'ఫ్లిప్',
    question: 'ప్రశ్న',
    of: '/',
    remaining: 'సెకన్లు మిగిలి ఉన్నాయి',
    concept: 'కాన్సెప్ట్',
    regulationCode: 'ట్రాఫిక్ రెగ్యులేషన్ కోడ్',
    spiderDashboard: 'స్పైడర్ అక్యూరసీ డాష్‌బోర్డ్',
    assessmentLog: 'మాక్ RTO అసెస్‌మెంట్ లాగ్',
    totalAccuracy: 'మొత్తం ఖచ్చితత్వం',
    correctSigns: 'సరైన సంకేతాలు',
    dashboardInsight: 'RTO డాష్‌బోర్డ్ ఇన్‌సైట్',
    insightDesc: 'మీ ప్రతిస్పందన మ్యాట్రిక్‌లు ప్రామాణిక సంకేతాలు మరియు నిబంధనలపై అధిక పట్టును సూచిస్తున్నాయి, "చట్టాలు" అంశాల క్రింద చిన్న రోడ్ సైన్ అంతరాలు గుర్తించబడ్డాయి. కాన్సెప్ట్ ఫ్లాష్‌కార్డ్‌లను సమీక్షించడం సూచించబడింది.',
    retakeExam: 'మళ్లీ పరీక్ష రాయండి',
    studyMaterials: 'స్టడీ మెటీరియల్స్',
    notTested: 'పరీక్షించలేదు',
    howWorks: 'పరీక్ష నియమాలు',
    examIntro: '15 అసలు పరీక్షలాంటి ప్రశ్నలు ప్రాక్టీస్ చేయండి (8 రోడ్ సైన్లు + 7 నియమాలు). పాస్ కావడానికి 9 సరైన సమాధానాలు కావాలి.',
    timedTitle: 'పరీక్ష మోడ్ (30 సెకన్ల టైమర్)',
    timedDesc: 'నిజమైన RTO కంప్యూటర్ పరీక్షలా ఉంటుంది.',
    relaxedTitle: 'రిలాక్స్డ్ మోడ్ (టైమర్ లేదు)',
    relaxedDesc: 'సమయం తీసుకుని నెమ్మదిగా చదివి సమాధానం ఇవ్వండి.',
    startTimed: 'టైమ్డ్ పరీక్ష ప్రారంభించండి',
    startRelaxed: 'ప్రాక్టీస్ టెస్ట్ ప్రారంభించండి',
    noTimer: 'టైమర్ లేదు',
    quitBtn: 'బయటకు వెళ్ళు',
    signIdLabel: 'రోడ్ సైన్ గుర్తింపు',
    resultSummary: 'ఫలితాల సారాంశం',
    passedTitle: 'పాస్ అయ్యారు — అభినందనలు!',
    failedTitle: 'ప్రాక్టీస్ కొనసాగించండి',
    passedDesc: 'మీరు RTO పాస్ మార్కు (9/15 లేదా అంతకంటే ఎక్కువ) సాధించారు.',
    failedDesc: 'పాస్ కావడానికి 15 లో కనీసం 9 సరైన సమాధానాలు అవసరం.',
    topicBreakdown: 'అంశాల వారీగా ఫలితం',
    reviewAnswers: 'మీ సమాధానాలను సమీక్షించండి',
    yourAnswer: 'మీ సమాధానం:',
    correctAnswer: 'సరైన సమాధానం:',
    timedOut: 'సమయం ముగిసింది',
    categories: {
      'Signs': 'సంకేతాలు',
      'Signals': 'సిగ్నల్స్',
      'Rules': 'నిబంధనలు',
      'Parking': 'పార్కింగ్',
      'Emergencies': 'అత్యవసరాలు',
      'Laws': 'చట్టాలు'
    }
  }
}


const CATEGORIES = ['Signs', 'Signals', 'Rules', 'Parking', 'Emergencies', 'Laws']

export default function RTOLearningCenter() {
  const { language } = useLanguageStore()
  const activeLang = language.toUpperCase() as keyof typeof PAGE_DICT
  const t = PAGE_DICT[activeLang] || PAGE_DICT.EN
  const [activeCategory, setActiveCategory] = useState('Signs')
  const [activeMode, setActiveMode] = useState<'learn' | 'quiz' | 'flashcard'>('learn')

  const { addToast, addXP } = useXPStore()

  // ----------------------------------------------------
  // FLASHCARD MODE STATES & GESTURES
  // ----------------------------------------------------
  const [currentFlashIdx, setCurrentFlashIdx] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [swipeOffset, setSwipeOffset] = useState(0)

  const handleFlashcardSwipe = (direction: 'left' | 'right') => {
    setIsFlipped(false)
    // Slide out animation
    setSwipeOffset(direction === 'left' ? -400 : 400)
    
    // Award minor XP for reviewing right (know)
    if (direction === 'right') {
      addXP(5)
      addToast({
        title: 'Concept Reviewed!',
        description: 'Awarded +5 XP for learning mastery.',
        type: 'xp'
      })
    }

    setTimeout(() => {
      // Go to next card
      setCurrentFlashIdx((prev) => (prev + 1) % ROAD_SIGNS_DATA.length)
      setSwipeOffset(0)
    }, 300)
  }

  // ----------------------------------------------------
  // QUIZ MODE STATE & timerRef (requestAnimationFrame)
  // ----------------------------------------------------
  const [quizIdx, setQuizIdx] = useState(0)
  const [activeQuestions, setActiveQuestions] = useState<(QuizQuestionItem & { signImage?: string; signName?: string })[]>([])
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [quizFinished, setQuizFinished] = useState(false)
  const [quizScore, setQuizScore] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({})
  const [quizStarted, setQuizStarted] = useState(false)
  const [isTimedExam, setIsTimedExam] = useState(true)
  
  // Topic accuracy tracker for raw SVG radar chart
  const [topicScores, setTopicScores] = useState<Record<string, { correct: number; total: number }>>({
    'Signs': { correct: 0, total: 0 },
    'Signals': { correct: 0, total: 0 },
    'Rules': { correct: 0, total: 0 },
    'Parking': { correct: 0, total: 0 },
    'Laws': { correct: 0, total: 0 }
  })

  // requestAnimationFrame Timer Hook
  const [timeLeft, setTimeLeft] = useState(30) // 30 seconds per question
  const timerRafRef = useRef<number | null>(null)
  const timerStartRef = useRef<number>(0)

  const stopQuestionTimer = useCallback(() => {
    if (timerRafRef.current) {
      cancelAnimationFrame(timerRafRef.current)
      timerRafRef.current = null
    }
  }, [])

  const handleNextQuestionRef = useRef<() => void>(() => {})

  const handleQuizAnswer = useCallback((optionIdx: number) => {
    stopQuestionTimer()
    if (isAnswered) return

    setSelectedOpt(optionIdx)
    setIsAnswered(true)

    setUserAnswers(prev => ({ ...prev, [quizIdx]: optionIdx }))
    
    // Auto-advance after 500ms since we don't show answers immediately
    setTimeout(() => {
      handleNextQuestionRef.current()
    }, 500)
  }, [isAnswered, quizIdx, stopQuestionTimer])

  const startQuestionTimer = useCallback(() => {
    // Clear any active raf timer
    if (timerRafRef.current) cancelAnimationFrame(timerRafRef.current)
    
    timerStartRef.current = performance.now()
    const update = (now: number) => {
      const elapsed = (now - timerStartRef.current) / 1000
      const remaining = Math.max(30 - Math.floor(elapsed), 0)
      setTimeLeft(remaining)
      
      if (remaining > 0) {
        timerRafRef.current = requestAnimationFrame(update)
      } else {
        // Timeout -> wrong answer
        handleQuizAnswer(-1)
      }
    }
    timerRafRef.current = requestAnimationFrame(update)
  }, [handleQuizAnswer])

  useEffect(() => {
    if (activeMode === 'quiz' && quizStarted && isTimedExam && !quizFinished && !isAnswered && activeQuestions.length > 0) {
      setTimeLeft(30)
      startQuestionTimer()
    }
    return () => stopQuestionTimer()
  }, [activeMode, quizStarted, isTimedExam, quizIdx, isAnswered, quizFinished, startQuestionTimer, stopQuestionTimer, activeQuestions.length])

  const handleNextQuestion = useCallback(() => {
    setIsAnswered(false)
    setSelectedOpt(null)
    if (quizIdx < activeQuestions.length - 1) {
      setQuizIdx((prev) => prev + 1)
    } else {
      // Calculate final score
      let score = 0;
      const newTopicScores = {
        'Signs': { correct: 0, total: 0 },
        'Signals': { correct: 0, total: 0 },
        'Rules': { correct: 0, total: 0 },
        'Parking': { correct: 0, total: 0 },
        'Laws': { correct: 0, total: 0 }
      }
      
      activeQuestions.forEach((q, idx) => {
        const uAns = userAnswers[idx];
        const isCorrect = uAns === q.correctIndex;
        if (isCorrect) score++;
        
        const topicKey = q.topic as keyof typeof newTopicScores;
        const curr = newTopicScores[topicKey] || { correct: 0, total: 0 };
        newTopicScores[topicKey] = {
          correct: curr.correct + (isCorrect ? 1 : 0),
          total: curr.total + 1
        };
      });
      
      setQuizScore(score);
      setTopicScores(newTopicScores);
      setQuizFinished(true);
      
      // Award XP at the end
      if (score > 0) {
        addXP(score * 10)
        addToast({
          title: 'Exam Completed',
          description: `You scored ${score}/${activeQuestions.length}. Earned +${score * 10} XP!`,
          type: 'xp'
        })
      }
    }
  }, [quizIdx, activeQuestions, userAnswers, addXP, addToast])

  useEffect(() => {
    handleNextQuestionRef.current = handleNextQuestion
  }, [handleNextQuestion])

  const resetQuizSession = () => {
    // Build mixed exam: 7 theory questions + 8 sign-identify questions (Total 15 questions)
    const shuffledTheory = [...QUIZ_QUESTIONS].sort(() => 0.5 - Math.random()).slice(0, 7)
    
    // Generate sign-identify questions from ROAD_SIGNS_DATA
    const signsWithImages = ROAD_SIGNS_DATA.filter(s => s.imagePath || s.signKey)
    const shuffledSigns = [...signsWithImages].sort(() => 0.5 - Math.random()).slice(0, 8)
    
    const signQuestions: (QuizQuestionItem & { signImage?: string; signName?: string })[] = shuffledSigns.map((sign, i) => {
      // Pick 3 wrong answers from other signs
      const others = signsWithImages.filter(s => s.name !== sign.name)
        .sort(() => 0.5 - Math.random()).slice(0, 3).map(s => s.name)
      const options = [...others, sign.name].sort(() => 0.5 - Math.random())
      const correctIndex = options.indexOf(sign.name)
      return {
        id: `sign-q-${i}`,
        question: 'What does this road sign mean?',
        options,
        correctIndex,
        explanation: sign.meaning,
        topic: sign.category || 'Signs',
        signImage: sign.imagePath,
        signName: sign.name,
        signKey: sign.signKey
      } as QuizQuestionItem & { signImage?: string; signName?: string }
    })
    
  // Interleave theory and sign questions perfectly 1 to 1
  type ActiveQuizQuestion = QuizQuestionItem & { signImage?: string; signName?: string }
    const mixed: ActiveQuizQuestion[] = []
    for(let i = 0; i < 8; i++) {
      if (shuffledTheory[i]) mixed.push({ ...shuffledTheory[i], signImage: undefined, signName: undefined })
      if (signQuestions[i]) mixed.push(signQuestions[i])
    }

    
    setActiveQuestions(mixed)
    setQuizIdx(0)
    setSelectedOpt(null)
    setIsAnswered(false)
    setQuizFinished(false)
    setQuizScore(0)
    setUserAnswers({})
    setTopicScores({
      'Signs': { correct: 0, total: 0 },
      'Signals': { correct: 0, total: 0 },
      'Rules': { correct: 0, total: 0 },
      'Parking': { correct: 0, total: 0 },
      'Laws': { correct: 0, total: 0 }
    })
  }

  const renderTopicProgressbars = () => {
    const keys = Object.keys(topicScores)

    return (
      <div className="flex flex-col gap-4 w-full px-2 py-4">
        {keys.map((key) => {
          const stats = topicScores[key]
          const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
          
          let colorClass = "bg-primary"
          if (accuracy < 50 && stats.total > 0) colorClass = "bg-rose-500"
          else if (accuracy < 80 && stats.total > 0) colorClass = "bg-amber-500"
          else if (stats.total > 0) colorClass = "bg-emerald-500"
          else colorClass = "bg-text-3 opacity-30"

          return (
              <div key={key} className="flex flex-col gap-2 w-full">
                <div className="flex justify-between items-center text-xs sm:text-sm font-semibold">
                  <span className="text-text-2">{t.categories[key as keyof typeof t.categories] || key}</span>
                  <span className={`font-mono tabular-nums ${stats.total > 0 ? "text-text-1" : "text-text-3"}`}>
                    {stats.total > 0 ? `${accuracy}%` : t.notTested}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-surface-2 border border-border rounded-full overflow-hidden">
                  <div
                    className={`h-full ${colorClass} rounded-full transition-all duration-700`}
                    style={{ width: `${stats.total > 0 ? accuracy : 0}%` }}
                  />
                </div>
              </div>
          )
        })}
      </div>
    )
  }

  // Filter signs for categories
  const filteredSigns = ROAD_SIGNS_DATA.filter((s) => s.category === activeCategory)

  return (
    <div className="min-h-screen bg-void text-text-1 relative pb-20 overflow-x-hidden font-body">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-10">
        
        {/* Header Title Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">{t.dashboardTitle}</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-1 font-display tracking-tight mt-1">
              {t.learningCenter}
            </h1>
            <p className="text-sm text-text-2 mt-1.5 max-w-xl font-body">
              {t.learningDesc}
            </p>
          </div>

          {/* Interactive Portal Switcher */}
          <div className="bg-surface border border-border p-1.5 rounded-2xl flex flex-wrap gap-1 self-start shadow-flagship">
            <button
              type="button"
              onClick={() => setActiveMode('learn')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                activeMode === 'learn' ? 'bg-primary text-white shadow-sm' : 'text-text-2 hover:text-text-1'
              }`}
            >
              {t.signboardsGrid}
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('flashcard')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                activeMode === 'flashcard' ? 'bg-primary text-white shadow-sm' : 'text-text-2 hover:text-text-1'
              }`}
            >
              {t.flashcards}
            </button>
            <button
              type="button"
              onClick={() => {
                setQuizStarted(false)
                setActiveMode('quiz')
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                activeMode === 'quiz' ? 'bg-primary text-white shadow-sm' : 'text-text-2 hover:text-text-1'
              }`}
            >
              {t.mockExam}
            </button>
          </div>
        </header>

        {/* ----------------------------------------------------
            MODE 1: SIGNBOARDS GRID MODE (LEARN)
            ---------------------------------------------------- */}
        {activeMode === 'learn' && (
          <div className="mt-8 flex flex-col gap-8">
            
            {/* Snap scroll category bar */}
            <div className="w-full relative">
              <div className="flex gap-3 overflow-x-auto scroll-smooth scrollbar-none snap-x snap-mandatory pb-2">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`snap-start flex-shrink-0 px-6 py-2.5 rounded-full border text-xs font-bold uppercase tracking-widest transition-all duration-300 select-none ${
                        isActive 
                          ? 'bg-primary/10 border-primary text-primary shadow-[0_4px_12px_rgba(37,99,235,0.1)]' 
                          : 'bg-surface border-border text-text-3 hover:text-text-2 hover:border-text-3'
                      }`}
                    >
                      {t.categories[cat as keyof typeof t.categories] || cat}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Grid display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center"
              >
                {filteredSigns.length > 0 ? (
                  filteredSigns.map((sign, idx) => (
                    <SignCard
                      key={idx}
                      signKey={sign.signKey}
                      name={sign.name}
                      category={sign.category}
                      meaning={sign.meaning}
                      rule={sign.rule}
                      steps={sign.steps}
                      imagePath={sign.imagePath}
                       onStartQuiz={() => {
                        resetQuizSession()
                        setQuizStarted(true)
                        setActiveMode('quiz')
                      }}
                    />
                  ))
                ) : (
                  <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
                    <BookOpen className="w-12 h-12 text-text-3 opacity-30 animate-pulse" />
                    <h4 className="text-lg font-bold mt-4 text-text-2">{t.noSigns}</h4>
                    <p className="text-xs text-text-3 max-w-xs mt-1">{t.noSignsDesc}</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* ----------------------------------------------------
            MODE 2: 3D PERSPECTIVE FLASHCARDS
            ---------------------------------------------------- */}
        {activeMode === 'flashcard' && (
          <div className="mt-12 flex flex-col items-center gap-8">
            <div className="text-center">
              <span className="text-xs font-mono uppercase tracking-widest text-text-3">{t.conceptFlashcards}</span>
              <h3 className="text-xl font-extrabold text-text-1 font-display mt-1">{t.reviewRules}</h3>
              <p className="text-xs text-text-2 mt-1">{t.flashcardHint}</p>
            </div>

            {/* 3D perspective flip container */}
            <div className="relative w-full max-w-[340px] h-[400px] flex items-center justify-center select-none touch-none">
              
              {/* Swipe Left (No) Indicator overlay */}
              {swipeOffset < -40 && (
                <div className="absolute left-6 top-6 z-20 bg-danger/90 border border-danger text-white px-3 py-1.5 rounded-full text-xs font-bold font-mono rotate-[-12deg] tracking-widest uppercase pointer-events-none">
                  {t.forget}
                </div>
              )}
              {/* Swipe Right (Yes) Indicator overlay */}
              {swipeOffset > 40 && (
                <div className="absolute right-6 top-6 z-20 bg-success/90 border border-success text-white px-3 py-1.5 rounded-full text-xs font-bold font-mono rotate-[12deg] tracking-widest uppercase pointer-events-none">
                  {t.mastered}
                </div>
              )}

              {/* Inertia swipe card panel */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                style={{ 
                  x: swipeOffset || 0,
                  rotate: swipeOffset ? swipeOffset / 10 : 0,
                  perspective: 1000
                }}
                onDrag={(e, info) => setSwipeOffset(info.offset.x)}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -100) {
                    handleFlashcardSwipe('left')
                  } else if (info.offset.x > 100) {
                    handleFlashcardSwipe('right')
                  } else {
                    setSwipeOffset(0)
                  }
                }}
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full h-full cursor-pointer relative"
              >
                <motion.div
                  className="w-full h-full relative duration-700"
                  style={{ 
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* CARD FRONT CONTAINER */}
                  <div
                    className="absolute inset-0 bg-surface border border-border rounded-3xl p-7 flex flex-col items-center justify-between shadow-flagship"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="flex justify-between w-full text-xs font-mono text-text-3">
                      <span>{t.conceptCard} {currentFlashIdx + 1}/{ROAD_SIGNS_DATA.length}</span>
                      <span className="uppercase text-primary font-bold">{t.zebraLoop}</span>
                    </div>

                    <div className="w-[140px] h-[140px] rounded-2xl bg-white border border-slate-200 p-3 flex items-center justify-center relative">
                      {(() => {
                        const activeSign = ROAD_SIGNS_DATA[currentFlashIdx]
                        const SVGComponent = activeSign.signKey ? RoadSigns[activeSign.signKey as keyof typeof RoadSigns] : null
                        if (activeSign.imagePath) {
                          return <Image src={activeSign.imagePath} alt={activeSign.name} width={116} height={116} className="object-contain" />
                        } else if (SVGComponent) {
                          return React.createElement(SVGComponent as React.ComponentType<{ size: number }>, { size: 112 })
                        }

                        const shapeClass = activeSign.fallbackShape === 'circle' ? 'rounded-full'
                                         : activeSign.fallbackShape === 'octagon' ? 'clip-octagon'
                                         : activeSign.fallbackShape === 'triangle' ? 'clip-triangle'
                                         : 'rounded-xl'
                        const colorClass = activeSign.fallbackColor === 'red' ? 'bg-[#ff3b30]'
                                         : activeSign.fallbackColor === 'blue' ? 'bg-[#007aff]'
                                         : activeSign.fallbackColor === 'yellow' ? 'bg-[#ffcc00]'
                                         : 'bg-[#34c759]'

                        return (
                          <div className={`w-28 h-28 ${shapeClass} ${colorClass} flex items-center justify-center border-4 border-white shadow-sm`}>
                            <span className="text-white font-bold text-xs uppercase text-center px-2">{activeSign.name}</span>
                          </div>
                        )
                      })()}
                    </div>

                    <div className="text-center">
                      <span className="text-xs text-text-3 font-medium">{t.clickToFlip}</span>
                      <h4 className="text-lg font-bold text-text-1 font-display tracking-tight mt-1">
                        {ROAD_SIGNS_DATA[currentFlashIdx].name}
                      </h4>
                    </div>
                  </div>

                  {/* CARD BACK CONTAINER */}
                  <div
                    className="absolute inset-0 bg-surface border-2 border-primary/40 rounded-3xl p-7 flex flex-col justify-between shadow-flagship"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div className="flex justify-between w-full text-xs font-mono text-text-3 border-b border-border pb-3">
                      <span>{t.rtoRules}</span>
                      <span className="text-accent font-bold">{t.xpLog}</span>
                    </div>

                    <div className="flex-1 flex flex-col gap-4 justify-center mt-2">
                      {(() => {
                        const activeSign = ROAD_SIGNS_DATA[currentFlashIdx]
                        const exp = getSignExplanation(activeSign.name, activeSign.category, activeSign.meaning, activeSign.rule)
                        const stepsList = activeSign.steps && activeSign.steps.length > 0 ? activeSign.steps : exp.steps
                        return (
                          <>
                            <div>
                              <h6 className="text-xs font-semibold text-text-3 uppercase tracking-wider">{t.conceptMeaning}</h6>
                              <p className="text-sm text-text-1 font-body mt-1 leading-relaxed">{exp.meaning}</p>
                            </div>
                            <div className="border-t border-border pt-4">
                              <h6 className="text-xs font-semibold text-accent uppercase tracking-wider">{t.safetySteps}</h6>
                              <div className="mt-2 flex flex-col gap-2">
                                {stepsList.slice(0, 2).map((step: string, sIdx: number) => (
                                  <div key={sIdx} className="flex gap-2 items-start text-xs text-text-2 font-body border-l-2 border-l-accent pl-2.5 leading-relaxed">
                                    <span className="shrink-0 text-accent font-bold">{sIdx + 1}.</span>
                                    <span>{step}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        )
                      })()}
                    </div>

                    <div className="text-center text-xs text-text-3 border-t border-border pt-3">
                      {t.swipeHint}
                    </div>
                  </div>

                </motion.div>
              </motion.div>

            </div>

            {/* Gesture Helper Controls */}
            <div className="flex gap-4">
              <button 
                onClick={() => handleFlashcardSwipe('left')}
                className="p-4 bg-surface border border-border hover:border-danger/30 text-text-3 hover:text-danger rounded-full transition-all duration-300"
              >
                <XIcon className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setIsFlipped(!isFlipped)}
                className="px-6 bg-surface border border-border text-text-2 hover:text-text-1 text-sm font-semibold rounded-full flex items-center gap-2 transition-all duration-300"
              >
                <RotateCcw className="w-4 h-4" />
                {t.flip}
              </button>
              <button 
                onClick={() => handleFlashcardSwipe('right')}
                className="p-4 bg-surface border border-border hover:border-success/30 text-text-3 hover:text-success rounded-full transition-all duration-300"
              >
                <Check className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------
            MODE 3: MOCK TEST SIMULATION MODE
            ---------------------------------------------------- */}
        {activeMode === 'quiz' && (
          <div className="mt-8 flex flex-col items-center pb-12">
            
            {!quizStarted ? (
              <div className="w-full max-w-xl bg-surface border border-border rounded-2xl p-6 md:p-8 flex flex-col gap-6 text-center shadow-app">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{t.howWorks}</span>
                  <h3 className="text-2xl font-bold text-text-1 font-display tracking-tight mt-1">
                    {t.mockExam}
                  </h3>
                  <p className="text-sm text-text-2 mt-2 leading-relaxed">
                    {t.examIntro}
                  </p>
                </div>

                {/* Timed vs Practice Mode Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <button
                    type="button"
                    onClick={() => setIsTimedExam(true)}
                    className={`p-4 rounded-xl border transition-colors ${
                      isTimedExam ? 'bg-primary/10 border-primary text-text-1' : 'bg-void border-border text-text-2'
                    }`}
                  >
                    <div className="text-sm font-bold">{t.timedTitle}</div>
                    <div className="text-xs text-text-3 mt-1">{t.timedDesc}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsTimedExam(false)}
                    className={`p-4 rounded-xl border transition-colors ${
                      !isTimedExam ? 'bg-primary/10 border-primary text-text-1' : 'bg-void border-border text-text-2'
                    }`}
                  >
                    <div className="text-sm font-bold">{t.relaxedTitle}</div>
                    <div className="text-xs text-text-3 mt-1">{t.relaxedDesc}</div>
                  </button>
                </div>

                <div className="bg-void border border-border rounded-xl p-4 text-left flex flex-col gap-2">
                  <ul className="text-xs sm:text-sm text-text-2 flex flex-col gap-2 font-body">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span><strong>Questions:</strong> 15 (8 Road Signs + 7 Rules)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span><strong>Pass Mark:</strong> 9 out of 15 correct (60%)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span><strong>Review:</strong> See all answers and explanations at the end</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    resetQuizSession()
                    setQuizStarted(true)
                  }}
                  className="w-full py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>{isTimedExam ? t.startTimed : t.startRelaxed}</span>
                </button>
              </div>
            ) : !quizFinished && activeQuestions.length > 0 ? (
              <div className="w-full max-w-2xl bg-surface border border-border rounded-2xl p-6 md:p-8 flex flex-col gap-6 relative shadow-app">
                
                {/* Selection frame */}
                {isAnswered && (
                  <div className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300 border-2 border-primary bg-primary/5 rounded-2xl" />
                )}

                {/* Header question and clock */}
                <div className="relative z-10 flex justify-between items-center text-xs sm:text-sm font-mono text-text-2 border-b border-border pb-4 gap-2">
                  <span>{t.question} {quizIdx + 1} {t.of} {activeQuestions.length}</span>
                  
                  <div className="flex items-center gap-2">
                    {isTimedExam ? (
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                        timeLeft < 5 ? 'border-danger/40 text-danger bg-danger/10' : 'border-border text-text-2'
                      }`}>
                        <Clock className="w-3.5 h-3.5" />
                        <span className="font-bold">{timeLeft} {t.remaining}</span>
                      </div>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full border border-border text-xs text-text-3">{t.noTimer}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        stopQuestionTimer()
                        setQuizStarted(false)
                      }}
                      className="px-2.5 py-1 rounded-lg border border-border text-xs font-sans font-semibold text-text-2 hover:text-text-1"
                    >
                      {t.quitBtn}
                    </button>
                  </div>
                </div>

                {/* Question Details */}
                <div className="relative z-10 flex flex-col items-center gap-5 mt-2">
                  
                  {/* Sign image — shown only for sign-identify questions */}
                  {activeQuestions[quizIdx].signImage && (
                    <div className="w-[128px] h-[128px] flex items-center justify-center bg-white border border-slate-200 rounded-2xl p-3 relative shadow-sm">
                      <Image
                        src={activeQuestions[quizIdx].signImage as string}
                        alt="Road sign"
                        fill
                        className="object-contain p-2.5"
                      />
                    </div>
                  )}

                  {/* Question wording */}
                  <div className="w-full text-center md:text-left">
                    <span className="text-xs font-mono uppercase tracking-widest text-primary">
                      {activeQuestions[quizIdx].signImage ? t.signIdLabel : t.regulationCode}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-text-1 font-display mt-1 leading-snug">
                      {activeQuestions[quizIdx].question}
                    </h3>
                  </div>
                </div>

                {/* Interactive Question options */}
                <div className="relative z-10 flex flex-col gap-3 mt-2">
                  {activeQuestions[quizIdx].options.map((opt, oIdx) => {
                    const isSelected = selectedOpt === oIdx
                    
                    let cardStyle = 'bg-void/50 border-border hover:border-text-3 text-text-2'
                    
                    if (isAnswered) {
                      if (isSelected) {
                        cardStyle = 'bg-primary/15 border-primary text-primary font-semibold shadow-[0_0_12px_rgba(37,99,235,0.1)]'
                      } else {
                        cardStyle = 'bg-void/20 border-border/40 text-text-3 opacity-40'
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={isAnswered}
                        onClick={() => handleQuizAnswer(oIdx)}
                        className={`w-full p-4 rounded-xl border text-left text-sm transition-all duration-300 flex items-center justify-between group ${cardStyle}`}
                      >
                        <div className="flex items-center gap-4">
                          <span className={`w-6 h-6 rounded-full border text-xs font-bold flex items-center justify-center flex-shrink-0 transition-colors ${
                            isAnswered && isSelected ? 'border-primary text-primary bg-primary/20' : 'border-border/80 text-text-3 bg-surface group-hover:border-text-3'
                          }`}>
                            {oIdx + 1}
                          </span>
                          <span className="font-medium">{opt}</span>
                        </div>
                        {isAnswered && isSelected && <Check className="w-5 h-5 text-primary drop-shadow-[0_0_8px_rgba(37,99,235,0.5)]" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : quizFinished ? (
              <div className="w-full max-w-4xl bg-surface border border-border rounded-2xl p-6 md:p-8 flex flex-col gap-8 shadow-app">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <div className="flex flex-col gap-5">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">{t.resultSummary}</span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-text-1 font-display tracking-tight mt-1">
                        {t.mockExam}
                      </h3>
                    </div>

                    <div className={`w-full p-4 rounded-xl flex items-center gap-3.5 border ${quizScore >= 9 ? 'bg-success/10 border-success/30' : 'bg-danger/10 border-danger/30'}`}>
                      <div className={`w-11 h-11 rounded-full flex shrink-0 items-center justify-center ${quizScore >= 9 ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                        {quizScore >= 9 ? <Check className="w-5 h-5" /> : <XIcon className="w-5 h-5" />}
                      </div>
                      <div>
                        <h4 className={`text-lg font-bold font-display ${quizScore >= 9 ? 'text-success' : 'text-danger'}`}>
                          {quizScore >= 9 ? t.passedTitle : t.failedTitle}
                        </h4>
                        <p className="text-xs sm:text-sm text-text-2">
                          {quizScore >= 9 ? t.passedDesc : t.failedDesc}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-void border border-border p-4 rounded-xl">
                        <span className="text-xs text-text-3 font-medium">{t.totalAccuracy}</span>
                        <div className="text-2xl font-bold text-success mt-1 font-mono">
                          {Math.round((quizScore / activeQuestions.length) * 100)}%
                        </div>
                      </div>
                      <div className="bg-void border border-border p-4 rounded-xl">
                        <span className="text-xs text-text-3 font-medium">{t.correctSigns}</span>
                        <div className="text-2xl font-bold text-primary mt-1 font-mono">
                          {quizScore} <span className="text-xs text-text-3">/ {activeQuestions.length}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          resetQuizSession()
                          setQuizStarted(true)
                        }}
                        className="flex-1 py-3 bg-surface-2 hover:bg-border/50 border border-border text-text-1 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>{t.retakeExam}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveMode('learn')}
                        className="flex-1 py-3 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>{t.studyMaterials}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-text-2 uppercase tracking-wider mb-3">{t.topicBreakdown}</span>
                    <div className="bg-void border border-border p-5 rounded-2xl">
                      {renderTopicProgressbars()}
                    </div>
                  </div>
                </div>

                {/* Clear Answer Review for Missed Questions */}
                <div className="border-t border-border pt-6">
                  <h4 className="font-display text-lg font-bold text-text-1 mb-3">{t.reviewAnswers}</h4>
                  <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                    {activeQuestions.map((q, idx) => {
                      const picked = userAnswers[idx]
                      const isRight = picked === q.correctIndex
                      return (
                        <div
                          key={q.id || idx}
                          className={`p-4 rounded-xl border text-sm ${
                            isRight ? 'bg-success/5 border-success/25' : 'bg-danger/5 border-danger/25'
                          }`}
                        >
                          <div className="font-semibold text-text-1 mb-1">
                            {idx + 1}. {q.question}
                          </div>
                          <div className="text-xs text-text-2">
                            {t.yourAnswer}{' '}
                            <span className={isRight ? 'text-success font-semibold' : 'text-danger font-semibold'}>
                              {picked !== undefined && picked >= 0 ? q.options[picked] : t.timedOut}
                            </span>
                            {!isRight && (
                              <>
                                {' • '}{t.correctAnswer}{' '}
                                <span className="text-success font-semibold">{q.options[q.correctIndex]}</span>
                              </>
                            )}
                          </div>
                          {q.explanation && (
                            <p className="text-xs text-text-2 mt-1.5">{q.explanation}</p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}
