"use client"

import React, { useState } from 'react'
import Link from 'next/link'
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
  Car,
  Layers,
  LogIn
} from 'lucide-react'
import { signIn } from 'next-auth/react'
import { Capacitor } from '@capacitor/core'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { LanguageToggle } from '@/components/shared/LanguageToggle'
import { useLanguageStore } from '@/store/languageStore'

interface Question {
  q: string
  options: string[]
  ans: number
  exp: string
}

const APP_DICT = {
  EN: {
    brandTitle: 'Sri Guru RTO Study',
    brandSub: 'Free Learner License Portal',
    schoolBtn: 'Driving School',
    signIn: 'Sign In',
    bannerText: 'Want hands-on car driving classes in Nandyal? Visit Sri Guru Driving School',
    freeBadge: '100% Free RTO Exam Practice Portal',
    heroTitle1: 'Pass Your RTO Learner Test on the',
    heroTitleAccent: 'First Attempt',
    heroSub: 'Clear road sign lessons, step-by-step driving simulators, and timed mock exams designed in simple English, Hindi, and Telugu.',
    quickTiles: [
      { title: 'RTO Mock Exam', desc: '15 timed exam questions', path: '/rto', color: 'primary' },
      { title: 'Driving Simulators', desc: '10 interactive road drills', path: '/learn', color: 'accent' },
      { title: 'Road Sign Cards', desc: 'Tap-to-flip meanings', path: '/flashcards', color: 'success' },
      { title: 'Student Sign In', desc: 'Save progress & schedule', path: '/login', color: 'primary' },
    ],
    demoTitle: 'Try a Quick 3-Question Practice Check',
    demoSub: 'See how real Indian RTO questions work right now. No account or signup needed.',
    demoStartBtn: 'Start 3-Question Demo',
    demoLoginBtn: 'Student Sign In',
    qLabel: 'QUESTION',
    ofLabel: 'OF',
    completeLabel: 'COMPLETE',
    checkBtn: 'Check Answer',
    explanationLabel: 'Explanation',
    finishBtn: 'Finish & See Results',
    nextBtn: 'Next Question',
    scoreTitle: 'Demo Score:',
    perfectDesc: 'Great score! Open the full RTO Mock Exam or sign in to track your daily progress.',
    goodDesc: 'Good effort! Review traffic signs and take unlimited mock exams anytime.',
    includedTitle: 'Included Free Inside the App:',
    included: [
      'Complete Indian RTO Question Bank',
      'Timed Mock Exams & Road Signs',
      '10 Interactive Driving Simulators',
      'English, Hindi & Telugu Support',
    ],
    googleBtn: 'Continue with Google',
    emailBtn: 'Sign In with Student Email',
    retakeDemo: 'Try Demo Again',
    featuresEyebrow: 'Built For Confident Driving',
    features: [
      { title: 'Step-by-Step Lessons', desc: 'Clear illustrated cards covering clutch control, gears, traffic rules, and road safety checks.' },
      { title: 'Timed RTO Mock Exams', desc: 'Practice tests patterned after real Indian RTO criteria so you pass on your very first attempt.' },
      { title: 'Interactive Road Simulators', desc: 'Practice roundabouts, hill-start clutch bite, night driving beams, and parallel parking on screen.' },
    ],
    apkBadge: 'Official Android App',
    apkTitle: 'Practice Anywhere on Android',
    apkDesc: 'Install our lightweight 3.9 MB Android app for one-tap access to mock tests, simulators, and traffic sign revision.',
    apkBtn: 'Download Android APK (3.9 MB)',
    apkSub: 'v1.0.0 Signed Release • Android 8.0+',
    safeTitle: 'Safe & Ad-Free',
    safeDesc: 'Zero third-party ads and zero unnecessary permissions (no contacts, camera, or location access required).',
    installTitle: 'How to Install the APK in 3 Quick Steps',
    installSteps: [
      'Tap the downloaded APK file from your notifications or Downloads folder.',
      'If Android shows Play Protect notice, tap "More details".',
      'Tap "Install anyway" to complete installation safely.',
    ],
    footerLocation: 'Sri Guru Driving School • Nandyal, AP',
    footerPrivacy: 'Privacy Policy',
    footerLogin: 'Student Sign In',
    footerBook: 'Book Driving Class',
    questions: [
      {
        q: "What does a circular sign with a red border and the number '50' inside mean?",
        options: [
          'Recommended speed is 50 km/h',
          'Strict maximum speed limit of 50 km/h (Mandatory)',
          'Minimum speed limit of 50 km/h',
          'Speed limit for heavy vehicles only',
        ],
        ans: 1,
        exp: 'Red circular borders show mandatory legal rules. The number 50 is the strict maximum speed limit you must not exceed.',
      },
      {
        q: 'You are approaching a zebra crossing and pedestrians are waiting to cross. What should you do?',
        options: [
          'Sound your horn to warn them and pass quickly',
          'Slow down slightly and keep moving',
          'Stop behind the line, let pedestrians cross safely, then proceed',
          'Flash headlights to tell them to hurry',
        ],
        ans: 2,
        exp: 'Pedestrians have right-of-way at zebra crossings. Stop cleanly behind the stop line until everyone reaches the opposite kerb.',
      },
      {
        q: 'What shape is a warning or cautionary traffic sign in India?',
        options: ['Octagonal', 'Circular', 'Rectangular', 'Equilateral Triangle pointing up'],
        ans: 3,
        exp: 'Warning signs are red-bordered triangles pointing upward, alerting you early to curves, crossings, or hazards ahead.',
      },
    ] as Question[],
  },
  HI: {
    brandTitle: 'श्री गुरु RTO स्टडी',
    brandSub: 'मुफ्त लर्नर लाइसेंस पोर्टल',
    schoolBtn: 'ड्राइविंग स्कूल',
    signIn: 'लॉग इन',
    bannerText: 'नंद्याल में कार चलाना सीखना चाहते हैं? श्री गुरु ड्राइविंग स्कूल देखें',
    freeBadge: '100% मुफ्त RTO परीक्षा अभ्यास',
    heroTitle1: 'पहले ही प्रयास में पास करें अपनी',
    heroTitleAccent: 'RTO परीक्षा',
    heroSub: 'सरल हिंदी, अंग्रेजी और तेलुगु में स्पष्ट सड़क संकेत, ड्राइविंग सिमुलेटर और असली जैसे मॉक टेस्ट।',
    quickTiles: [
      { title: 'RTO मॉक परीक्षा', desc: '15 टाइम्ड प्रश्न', path: '/rto', color: 'primary' },
      { title: 'ड्राइविंग सिमुलेटर', desc: '10 इंटरएक्टिव अभ्यास', path: '/learn', color: 'accent' },
      { title: 'रोड साइन कार्ड्स', desc: 'टैप करके नियम पढ़ें', path: '/flashcards', color: 'success' },
      { title: 'छात्र लॉग इन', desc: 'प्रगति और शेड्यूल देखें', path: '/login', color: 'primary' },
    ],
    demoTitle: '3 प्रश्नों का त्वरित अभ्यास देखें',
    demoSub: 'बिना लॉग इन के देखें कि असली RTO परीक्षा के प्रश्न कैसे पूछे जाते हैं।',
    demoStartBtn: '3-प्रश्न डेमो शुरू करें',
    demoLoginBtn: 'छात्र लॉग इन',
    qLabel: 'प्रश्न',
    ofLabel: '/',
    completeLabel: 'पूर्ण',
    checkBtn: 'उत्तर जांचें',
    explanationLabel: 'स्पष्टीकरण',
    finishBtn: 'परिणाम देखें',
    nextBtn: 'अगला प्रश्न',
    scoreTitle: 'डेमो स्कोर:',
    perfectDesc: 'शानदार! पूरा मॉक टेस्ट खोलें या अपनी प्रगति सेव करने के लिए लॉग इन करें।',
    goodDesc: 'अच्छा प्रयास! पूरे प्रश्न बैंक और सड़क संकेतों का अभ्यास करें।',
    includedTitle: 'ऐप में मुफ्त शामिल:',
    included: [
      'संपूर्ण भारतीय RTO प्रश्न बैंक',
      'असली जैसे टाइम्ड मॉक टेस्ट',
      '10 इंटरएक्टिव ड्राइविंग सिमुलेटर',
      'हिंदी, अंग्रेजी और तेलुगु सहायता',
    ],
    googleBtn: 'Google से लॉग इन करें',
    emailBtn: 'ईमेल से साइन इन करें',
    retakeDemo: 'फिर से डेमो दें',
    featuresEyebrow: 'आसान व आत्मविश्वासपूर्ण तैयारी',
    features: [
      { title: 'चरण-दर-चरण पाठ', desc: 'क्लच बैलेंस, गियर बदलना, ट्रैफिक नियम और सुरक्षा जांच की स्पष्ट जानकारी।' },
      { title: 'RTO मॉक परीक्षा', desc: 'असली राज्य RTO पैटर्न पर आधारित टाइम्ड टेस्ट ताकि आप पहली बार में पास हों।' },
      { title: 'इंटरएक्टिव सिमुलेशन', desc: 'गोलचक्कर, चढ़ाई पर क्लच बाइट, रात की लाइटिंग और पार्किंग स्क्रीन पर सीखें।' },
    ],
    apkBadge: 'आधिकारिक एंड्रॉइड ऐप',
    apkTitle: 'एंड्रॉइड फोन पर कहीं भी अभ्यास करें',
    apkDesc: 'मॉक टेस्ट, सिमुलेशन और सड़क संकेत दोहराने के लिए हमारा हल्का 3.9 MB एंड्रॉइड ऐप डाउनलोड करें।',
    apkBtn: 'Android APK डाउनलोड करें (3.9 MB)',
    apkSub: 'v1.0.0 सुरक्षित रिलीज़ • Android 8.0+',
    safeTitle: 'सुरक्षित और विज्ञापन-मुक्त',
    safeDesc: 'कोई विज्ञापन नहीं और कोई अनावश्यक फोन अनुमति (कॉन्टैक्ट्स, कैमरा या लोकेशन) नहीं मांगी जाती।',
    installTitle: 'APK इंस्टॉल करने के 3 आसान चरण',
    installSteps: [
      'डाउनलोड पूरी होने पर APK फ़ाइल खोलें।',
      'Play Protect चेतावनी दिखे तो "More details" दबाएं।',
      'सुरक्षित सेटअप के लिए "Install anyway" पर टैप करें।',
    ],
    footerLocation: 'श्री गुरु ड्राइविंग स्कूल • नंद्याल, आंध्र प्रदेश',
    footerPrivacy: 'गोपनीयता नीति',
    footerLogin: 'छात्र लॉगिन',
    footerBook: 'क्लास बुक करें',
    questions: [
      {
        q: "लाल गोले में '50' लिखा होने का क्या अर्थ है?",
        options: [
          'सुझाई गई गति 50 किमी/घं है',
          'अधिकतम गति सीमा 50 किमी/घं (अनिवार्य नियम)',
          'न्यूनतम गति सीमा 50 किमी/घं है',
          'केवल भारी वाहनों की गति सीमा',
        ],
        ans: 1,
        exp: 'लाल गोले अनिवार्य नियम दर्शाते हैं। अंदर लिखा अंक अधिकतम कानूनी गति सीमा बताता है।',
      },
      {
        q: 'ज़ेबरा क्रॉसिंग पर पैदल यात्री प्रतीक्षा कर रहे हैं, तो आपको क्या करना चाहिए?',
        options: [
          'हॉर्न बजाकर जल्दी निकल जाएं',
          'हल्का धीमा करके चलते रहें',
          'लाइन के पीछे रुकें और यात्रियों को सुरक्षित पार करने दें',
          'हेडलाइट चमकाएं',
        ],
        ans: 2,
        exp: 'ज़ेबरा क्रॉसिंग पर पहला अधिकार पैदल यात्रियों का होता है। पूरी तरह रुककर उन्हें पार करने दें।',
      },
      {
        q: 'भारत में चेतावनी (Warning) सड़क संकेत किस आकार के होते हैं?',
        options: ['अष्टकोण', 'गोल', 'आयताकार', 'ऊपर की ओर इशारा करता त्रिभुज'],
        ans: 3,
        exp: 'चेतावनी संकेत लाल बॉर्डर वाले त्रिभुज में होते हैं जो आगे आने वाले मोड़ या खतरे की सूचना देते हैं।',
      },
    ] as Question[],
  },
  TE: {
    brandTitle: 'శ్రీ గురు RTO స్టడీ',
    brandSub: 'ఉచిత లెర్నర్ లైసెన్స్ పోర్టల్',
    schoolBtn: 'డ్రైవింగ్ స్కూల్',
    signIn: 'లాగిన్',
    bannerText: 'నంద్యాలలో కార్ డ్రైవింగ్ నేర్చుకోవాలా? శ్రీ గురు డ్రైవింగ్ స్కూల్ చూడండి',
    freeBadge: '100% ఉచిత RTO పరీక్ష ప్రాక్టీస్',
    heroTitle1: 'మొదటి ప్రయత్నంలోనే పాస్ అవ్వండి',
    heroTitleAccent: 'RTO పరీక్ష',
    heroSub: 'తెలుగు, ఇంగ్లీష్ మరియు హిందీలో సులభమైన రోడ్ సైన్ పాఠాలు, డ్రైవింగ్ సిమ్యులేటర్లు మరియు మాక్ పరీక్షలు.',
    quickTiles: [
      { title: 'RTO మాక్ టెస్ట్', desc: '15 సమయ పరీక్ష ప్రశ్నలు', path: '/rto', color: 'primary' },
      { title: 'డ్రైవింగ్ సిమ్యులేటర్లు', desc: '10 ఇంటరాక్టివ్ పాఠాలు', path: '/learn', color: 'accent' },
      { title: 'రోడ్ సైన్ కార్డులు', desc: 'తిప్పి అర్థాలు నేర్చుకోండి', path: '/flashcards', color: 'success' },
      { title: 'విద్యార్థి లాగిన్', desc: 'ప్రగతి & షెడ్యూల్ చూడండి', path: '/login', color: 'primary' },
    ],
    demoTitle: '3 ప్రశ్నల చిన్న ప్రాక్టీస్ చెక్ చేయండి',
    demoSub: 'అసలు RTO పరీక్ష ప్రశ్నలు ఎలా ఉంటాయో ఇప్పుడే చూడండి. సైన్ అప్ అవసరం లేదు.',
    demoStartBtn: '3-ప్రశ్నల డెమో ప్రారంభించండి',
    demoLoginBtn: 'విద్యార్థి లాగిన్',
    qLabel: 'ప్రశ్న',
    ofLabel: '/',
    completeLabel: 'పూర్తి',
    checkBtn: 'సమాధానం తనిఖీ',
    explanationLabel: 'వివరణ',
    finishBtn: 'ఫలితాలు చూడండి',
    nextBtn: 'తదుపరి ప్రశ్న',
    scoreTitle: 'డెమో స్కోర్:',
    perfectDesc: 'అద్భుతం! పూర్తి RTO మాక్ పరీక్ష తెరవండి లేదా మీ ప్రగతిని సేవ్ చేసుకోవడానికి లాగిన్ అవ్వండి.',
    goodDesc: 'బాగుంది! అన్ని ట్రాఫిక్ గుర్తులను మరియు మాక్ పరీక్షలను ఎప్పుడైనా ప్రాక్టీస్ చేయండి.',
    includedTitle: 'యాప్‌లో ఉచితంగా లభించేవి:',
    included: [
      'సంపూర్ణ భారతీయ RTO ప్రశ్నల నిధి',
      'సమయ పరిమితి గల మాక్ పరీక్షలు',
      '10 ఇంటరాక్టివ్ డ్రైవింగ్ సిమ్యులేటర్లు',
      'తెలుగు, ఇంగ్లీష్ & హిందీ సపోర్ట్',
    ],
    googleBtn: 'Google తో కొనసాగండి',
    emailBtn: 'విద్యార్థి ఇమెయిల్‌తో లాగిన్',
    retakeDemo: 'మళ్ళీ ప్రయత్నించండి',
    featuresEyebrow: 'ఆత్మవిశ్వాసంతో పరీక్షకు సిద్ధమవ్వండి',
    features: [
      { title: 'దశలవారీ పాఠాలు', desc: 'క్లచ్ కంట్రోల్, గేర్లు, ట్రాఫిక్ నియమాలు మరియు రోడ్డు భద్రతపై స్పష్టమైన కార్డులు.' },
      { title: 'RTO మాక్ పరీక్షలు', desc: 'నిజమైన భారతీయ RTO పరీక్ష తరహాలో ప్రాక్టీస్ టెస్టులు.' },
      { title: 'ఇంటరాక్టివ్ సిమ్యులేషన్లు', desc: 'రౌండ్‌అబౌట్, హిల్ క్లచ్ బైట్, రాత్రి డ్రైవింగ్ మరియు పార్కింగ్ స్క్రీన్‌పై నేర్చుకోండి.' },
    ],
    apkBadge: 'అధికారిక ఆండ్రాయిడ్ యాప్',
    apkTitle: 'ఆండ్రాయిడ్ ఫోన్‌లో ఎక్కడైనా ప్రాక్టీస్',
    apkDesc: 'మాక్ టెస్టులు మరియు రోడ్ సైన్ల కోసం కేవలం 3.9 MB ఆండ్రాయిడ్ యాప్ డౌన్‌లోడ్ చేసుకోండి.',
    apkBtn: 'Android APK డౌన్‌లోడ్ (3.9 MB)',
    apkSub: 'v1.0.0 సేఫ్ రిలీజ్ • Android 8.0+',
    safeTitle: 'సురక్షితం & ప్రకటనలు లేవు',
    safeDesc: 'ప్రకటనలు లేవు మరియు కాంటాక్ట్స్, కెమెరా లేదా లొకేషన్ వంటి అనుమతులు అవసరం లేదు.',
    installTitle: '3 సులభ దశల్లో APK ఇన్‌స్టాల్ విధానం',
    installSteps: [
      'డౌన్‌లోడ్ అయిన APK ఫైల్‌పై నొక్కండి.',
      'Play Protect సూచన కనిపిస్తే "More details" నొక్కండి.',
      'ఇన్‌స్టాల్ పూర్తి చేయడానికి "Install anyway" నొక్కండి.',
    ],
    footerLocation: 'శ్రీ గురు డ్రైవింగ్ స్కూల్ • నంద్యాల, AP',
    footerPrivacy: 'గోప్యతా విధానం',
    footerLogin: 'విద్యార్థి లాగిన్',
    footerBook: 'క్లాస్ బుక్ చేయండి',
    questions: [
      {
        q: "ఎరుపు వృత్తంలో '50' అని రాసి ఉన్న గుర్తుకు అర్థం ఏమిటి?",
        options: [
          'సూచించిన వేగం 50 కి.మీ/గం',
          'గరిష్ట వేగ పరిమితి 50 కి.మీ/గం (తప్పనిసరి)',
          'కనీస వేగ పరిమితి 50 కి.మీ/గం',
          'భారీ వాహనాలకు మాత్రమే వేగ పరిమితి',
        ],
        ans: 1,
        exp: 'ఎరుపు వృత్తాలు తప్పనిసరి నియమాలను సూచిస్తాయి. లోపలి సంఖ్య గరిష్ట చట్టపరమైన వేగ పరిమితి.',
      },
      {
        q: 'జీబ్రా క్రాసింగ్ వద్ద పాదచారులు దాటడానికి వేచి ఉంటే మీరు ఏమి చేయాలి?',
        options: [
          'హారన్ కొట్టి వేగంగా దాటి వెళ్లాలి',
          'కొద్దిగా నెమ్మదించి వెళ్తూ ఉండాలి',
          'గీత వెనుక ఆగి, వారు సురక్షితంగా దాటిన తర్వాత వెళ్లాలి',
          'హెడ్‌లైట్లు వేసి ఆర్పాలి',
        ],
        ans: 2,
        exp: 'జీబ్రా క్రాసింగ్ వద్ద పాదచారులకు మొదటి హక్కు ఉంటుంది. కారు ఆపి వారికి దారి ఇవ్వండి.',
      },
      {
        q: 'భారతదేశంలో హెచ్చరిక (Warning) రోడ్ సైన్ ఏ ఆకారంలో ఉంటుంది?',
        options: ['అష్టభుజి', 'వృత్తం', 'దీర్ఘచతురస్రం', 'పైకి చూపే సమబాహు త్రిభుజం'],
        ans: 3,
        exp: 'హెచ్చరిక గుర్తులు ఎరుపు బోర్డర్ గల త్రిభుజంలో ఉండి, ముందున్న మలుపులు లేదా ప్రమాదాలను సూచిస్తాయి.',
      },
    ] as Question[],
  },
} as const

export default function RTOExamLanding() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof APP_DICT) || 'EN'
  const t = APP_DICT[lang] || APP_DICT.EN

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
    const correct = selectedOpt === t.questions[qIndex].ans
    if (correct) setScore((prev) => prev + 1)
    setIsAnswered(true)
  }

  const handleNextQuestion = () => {
    if (qIndex < t.questions.length - 1) {
      setQIndex((prev) => prev + 1)
      setSelectedOpt(null)
      setIsAnswered(false)
    } else {
      setCurrentStep(2)
    }
  }

  const activeQuestion = t.questions[qIndex]
  const tileIcons = [Award, BookOpen, Layers, LogIn]

  return (
    <div className="min-h-screen bg-void text-text-1 relative overflow-x-hidden font-body pb-24 transition-colors duration-200">
      {/* Clean Flagship Header */}
      <header className="w-full bg-surface/90 backdrop-blur-xl border-b border-border py-3 px-4 sm:px-6 sticky top-0 z-50 shadow-flagship">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-text-1 truncate">
                {t.brandTitle}
              </span>
              <span className="text-[11px] text-text-3 hidden sm:block leading-none">
                {t.brandSub}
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
              <span>{t.schoolBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <LanguageToggle dropdownDirection="down" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => router.push('/login')}
              className="px-3.5 sm:px-4 h-10 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-xs sm:text-sm transition-colors shadow-sm whitespace-nowrap"
            >
              {t.signIn}
            </button>
          </div>
        </div>
      </header>

      {/* Practical Driving School Notice */}
      <div className="max-w-5xl mx-auto px-4 pt-5">
        <a
          href="https://srigurudrivingschool.in"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full p-3.5 bg-accent/10 border border-accent/30 rounded-2xl flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-accent hover:border-accent/60 transition-colors group"
        >
          <span>{t.bannerText}</span>
          <ChevronRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>

      {/* Hero Title & 4-Tile Instant Access Bento */}
      <div className="max-w-5xl mx-auto px-4 pt-7 sm:pt-10 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-success/10 border border-success/30 text-xs font-mono text-success uppercase tracking-wider font-bold mb-4">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{t.freeBadge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-text-1 max-w-4xl mx-auto leading-[1.08]">
          {t.heroTitle1}{' '}
          <span className="text-primary">{t.heroTitleAccent}</span>
        </h1>

        <p className="text-text-2 text-sm sm:text-lg max-w-2xl mx-auto mt-3.5 leading-relaxed">
          {t.heroSub}
        </p>

        {/* 4-Tile Quick-Start Portal Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8 text-left">
          {t.quickTiles.map((tile, idx) => {
            const Icon = tileIcons[idx]
            return (
              <button
                key={tile.path}
                type="button"
                onClick={() => router.push(tile.path)}
                className="group bg-surface border border-border hover:border-primary/50 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-flagship hover:shadow-flagship-hover transition-all duration-200 active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm sm:text-base text-text-1 group-hover:text-primary transition-colors">
                    {tile.title}
                  </div>
                  <div className="text-xs text-text-2 mt-0.5 leading-snug">{tile.desc}</div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Interactive Demo Exam Card */}
      <div className="max-w-3xl mx-auto px-4 mt-10 relative z-10">
        <div className="bg-surface border border-border shadow-flagship rounded-3xl overflow-hidden">
          <AnimatePresence mode="wait">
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
                  {t.demoTitle}
                </h2>
                <p className="text-text-2 text-sm max-w-md mx-auto mb-7">
                  {t.demoSub}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <button
                    type="button"
                    onClick={handleStartQuiz}
                    className="w-full sm:w-auto px-7 py-3.5 min-h-[48px] bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors shadow-flagship flex items-center justify-center gap-2"
                  >
                    <span>{t.demoStartBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push('/login')}
                    className="w-full sm:w-auto px-7 py-3.5 min-h-[48px] bg-surface-2 hover:bg-border/40 text-text-1 border border-border rounded-xl font-semibold text-sm transition-colors"
                  >
                    {t.demoLoginBtn}
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 1 && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="p-6 sm:p-9"
              >
                <div className="flex justify-between items-center mb-4 text-xs font-mono text-text-3">
                  <span>{t.qLabel} {qIndex + 1} {t.ofLabel} {t.questions.length}</span>
                  <span>{Math.round(((qIndex + 1) / t.questions.length) * 100)}% {t.completeLabel}</span>
                </div>
                <div className="w-full h-2 bg-surface-2 rounded-full mb-7 overflow-hidden border border-border">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${((qIndex + 1) / t.questions.length) * 100}%` }}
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
                        {t.checkBtn}
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <div className="p-4 bg-surface-2 rounded-2xl border border-border text-sm leading-relaxed">
                        <p className="text-xs font-mono font-bold text-primary mb-1 uppercase tracking-wider">{t.explanationLabel}</p>
                        <p className="text-text-1">{activeQuestion.exp}</p>
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="px-6 py-3 min-h-[44px] bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm flex items-center gap-2"
                        >
                          <span>{qIndex === t.questions.length - 1 ? t.finishBtn : t.nextBtn}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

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
                  {t.scoreTitle} {score} / {t.questions.length}
                </h2>
                <p className="text-text-2 text-sm max-w-md mx-auto mb-7">
                  {score === t.questions.length ? t.perfectDesc : t.goodDesc}
                </p>

                <div className="p-5 bg-surface-2 border border-border rounded-2xl mb-7 text-left">
                  <h3 className="font-bold text-text-1 mb-3 text-xs font-mono uppercase tracking-widest">{t.includedTitle}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-text-2">
                    {t.included.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-success shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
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
                    <span>{t.googleBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => router.push('/login')}
                      className="py-3.5 min-h-[48px] bg-surface-2 hover:bg-border/40 text-text-1 border border-border rounded-xl font-semibold text-xs sm:text-sm transition-colors"
                    >
                      {t.emailBtn}
                    </button>
                    <button
                      type="button"
                      onClick={handleStartQuiz}
                      className="py-3.5 min-h-[48px] bg-surface-2 hover:bg-border/40 text-text-1 border border-border rounded-xl font-semibold text-xs sm:text-sm transition-colors"
                    >
                      {t.retakeDemo}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Key App Capabilities */}
      <div className="max-w-5xl mx-auto px-4 mt-14">
        <p className="text-center text-xs font-mono uppercase tracking-widest text-primary font-bold mb-6">
          {t.featuresEyebrow}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.features.map((feat, idx) => {
            const Icon = idx === 0 ? BookOpen : idx === 1 ? FileCheck : Flame
            const tone = idx === 0 ? 'bg-primary/10 border-primary/20 text-primary' : idx === 1 ? 'bg-success/10 border-success/20 text-success' : 'bg-accent/10 border-accent/20 text-accent'
            return (
              <div key={feat.title} className="p-6 bg-surface border border-border rounded-2xl shadow-flagship">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${tone}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold font-display text-text-1 mb-1.5">{feat.title}</h3>
                <p className="text-text-2 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Android App Download Section */}
      <div className="max-w-4xl mx-auto px-4 mt-14">
        <div className="bg-surface border border-border rounded-3xl p-6 sm:p-9 shadow-flagship">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex-1 flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-success/10 border border-success/30 text-xs font-mono text-success uppercase tracking-wider font-bold rounded-full self-start">
                <Smartphone className="w-3.5 h-3.5" />
                <span>{t.apkBadge}</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-text-1">{t.apkTitle}</h2>
              <p className="text-text-2 text-sm leading-relaxed max-w-xl">
                {t.apkDesc}
              </p>
            </div>

            <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
              <a
                href="/downloads/app-release.apk"
                download
                className="w-full md:w-auto px-7 py-4 min-h-[48px] bg-success hover:bg-success/90 text-white rounded-xl text-center font-semibold text-sm shadow-flagship transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{t.apkBtn}</span>
              </a>
              <span className="text-xs text-center font-mono text-text-3">{t.apkSub}</span>
            </div>
          </div>

          <div className="mt-7 pt-6 border-t border-border flex flex-col gap-3">
            <div className="flex gap-3 items-start p-4 bg-success/5 border border-success/20 rounded-2xl">
              <ShieldCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-success uppercase tracking-wider font-mono">{t.safeTitle}</h3>
                <p className="text-xs text-text-2 leading-relaxed">{t.safeDesc}</p>
              </div>
            </div>

            <div className="flex gap-3 items-start p-4 bg-surface-2 border border-border rounded-2xl">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-text-1 uppercase tracking-wider font-mono">{t.installTitle}</h3>
                <ol className="text-xs text-text-2 list-decimal list-inside pl-1 mt-1 flex flex-col gap-1">
                  {t.installSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        <footer className="border-t border-border pt-6 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-2">
          <span className="font-medium">{t.footerLocation}</span>
          <div className="flex flex-wrap items-center justify-center gap-5 font-semibold">
            <Link href="/privacy" className="hover:text-primary transition-colors">{t.footerPrivacy}</Link>
            <Link href="/login" className="hover:text-primary transition-colors">{t.footerLogin}</Link>
            <a href="https://srigurudrivingschool.in/booking" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">{t.footerBook}</a>
          </div>
        </footer>
      </div>
    </div>
  )
}
