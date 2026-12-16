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
  HelpCircle,
  Compass,
  Gauge,
  SignpostBig,
  Sparkles,
  PlayCircle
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

const PREVIEW_SIGNS = [
  {
    id: 'keep-left',
    src: '/images/signs/mandatory/compulsory-keep-left-india.svg',
    category: { EN: 'Mandatory', HI: 'अनिवार्य', TE: 'తప్పనిసరి' },
    name: { EN: 'Compulsory Keep Left', HI: 'बाएं रहना अनिवार्य', TE: 'ఎడమవైపు ఉండాలి' },
    rule: {
      EN: 'Keep to the left lane on divided roads and near traffic islands.',
      HI: 'विभाजित सड़कों पर बाईं लेन में ही वाहन चलाएं।',
      TE: 'రోడ్డు డివైడర్ల వద్ద ఎడమ వైపు లేన్‌లోనే నడపండి.'
    }
  },
  {
    id: 'u-turn',
    src: '/images/signs/warning/u-turn-ahead.svg',
    category: { EN: 'Warning', HI: 'चेतावनी', TE: 'హెచ్చరిక' },
    name: { EN: 'U-Turn Ahead', HI: 'आगे यू-टर्न है', TE: 'ముందు U-టర్న్ ఉంది' },
    rule: {
      EN: 'Slow down and watch for vehicles turning across the median.',
      HI: 'गति धीमी करें और मुड़ने वाले वाहनों से सावधान रहें।',
      TE: 'వేగం తగ్గించి, మలుపు తిరిగే వాహనాలను గమనించండి.'
    }
  },
  {
    id: 'children',
    src: '/images/signs/warning/road-sign-children.svg',
    category: { EN: 'Warning', HI: 'चेतावनी', TE: 'హెచ్చరిక' },
    name: { EN: 'School Zone Ahead', HI: 'आगे स्कूल क्षेत्र है', TE: 'ముందు స్కూల్ జోన్' },
    rule: {
      EN: 'Reduce speed under 25 km/h and stay ready to brake.',
      HI: '25 किमी/घंटा से कम गति रखें और ब्रेक के लिए तैयार रहें।',
      TE: 'వేగాన్ని 25 కి.మీ/గం కంటే తక్కువగా ఉంచి బ్రేక్ సిద్ధంగా ఉంచండి.'
    }
  },
  {
    id: 'parking',
    src: '/images/signs/information/car-parking-sign-india.svg',
    category: { EN: 'Informatory', HI: 'सूचनात्मक', TE: 'సమాచారం' },
    name: { EN: 'Designated Car Parking', HI: 'कार पार्किंग क्षेत्र', TE: 'కార్ పార్కింగ్ స్థలం' },
    rule: {
      EN: 'Safe parking bay ahead. Align within white bay lines.',
      HI: 'आगे सुरक्षित पार्किंग क्षेत्र है। सफेद रेखाओं के अंदर पार्क करें।',
      TE: 'ముందు కార్ల పార్కింగ్ స్థలం ఉంది. తెల్ల గీతల మధ్య పార్క్ చేయండి.'
    }
  }
] as const

const COCKPIT_DRILLS = [
  {
    id: 'clutch',
    label: { EN: 'Clutch Bite', HI: 'क्लच बाइट', TE: 'క్లచ్ బైట్' },
    title: {
      EN: '1. Find the Clutch Friction Point',
      HI: '1. क्लच का फ्रिक्शन पॉइंट समझें',
      TE: '1. క్లచ్ ఫ్రిక్షన్ పాయింట్ తెలుసుకోండి'
    },
    desc: {
      EN: 'Release the clutch slowly until the car gently vibrates forward — zero jerks or stalling in Nandyal traffic.',
      HI: 'क्लच को धीरे छोड़ें जब तक कार हल्की कंपन न करे — बिना झटके या बंद हुए गाड़ी आगे बढ़ेगी।',
      TE: 'కారు మెల్లగా ముందుకు కదిలే వరకు క్లచ్‌ను నెమ్మదిగా వదలండి — ఇంజిన్ ఆగిపోకుండా సాఫీగా కదులుతుంది.'
    }
  },
  {
    id: 'mirror',
    label: { EN: 'Mirror Check', HI: 'मिरर चेक', TE: 'మిర్రర్ చెక్' },
    title: {
      EN: '2. Mirror -> Signal -> Maneuver',
      HI: '2. मिरर -> इंडिकेटर -> मोड़',
      TE: '2. మిర్రర్ -> ఇండికేటర్ -> మలుపు'
    },
    desc: {
      EN: 'Check center and side mirrors 3 seconds before turning, switch on your indicator, then steer smoothly.',
      HI: 'मुड़ने से 3 सेकंड पहले दोनों मिरर देखें, इंडिकेटर दें, और फिर आराम से स्टीयरिंग घुमाएं।',
      TE: 'తిరిగే 3 సెకన్ల ముందు అద్దాలు చూసి, ఇండికేటర్ వేసి, ఆ తర్వాతే స్టీరింగ్ తిప్పండి.'
    }
  },
  {
    id: 'park',
    label: { EN: 'Parallel Park', HI: 'पैरेलल पार्क', TE: 'పార్కింగ్' },
    title: {
      EN: '3. 45° Curb-Line Reverse Formula',
      HI: '3. 45° रिवर्स पार्किंग फॉर्मूला',
      TE: '3. 45° రివర్స్ పార్కింగ్ పద్ధతి'
    },
    desc: {
      EN: 'Align rear bumpers, lock steering left, reverse to 45°, straighten wheels, and tuck neatly inside the bay.',
      HI: 'बम्पर बराबर करें, स्टीयरिंग बाएं घुमाएं, 45° पर रिवर्स करें और सीधी लाइन में पार्क करें।',
      TE: 'బంపర్లు సమానంగా ఉంచి, 45° కోణంలో రివర్స్ చేసి సూటిగా పార్క్ చేయండి.'
    }
  }
] as const

const GUIDE_DICT = {
  EN: {
    howTitle: 'Start in 3 clear steps',
    howSub: 'Everything is built in plain language — pick a batch, practice RTO questions free, or install the Android app.',
    steps: [
      {
        num: 'Step 01',
        title: 'Book a Batch (2 mins)',
        desc: 'Pick Just Driving (₹3,500) or Driving + License (₹5,000), choose 7–30 days, and pick morning, afternoon, or evening.',
        cta: 'Book Lesson',
        href: '/booking'
      },
      {
        num: 'Step 02',
        title: 'Try Free RTO Mock Tests',
        desc: 'No login needed. Study 240+ official Indian road signs and practice real RTO exam questions in English, Hindi, or Telugu.',
        cta: 'Open Study Portal',
        href: '/study'
      },
      {
        num: 'Step 03',
        title: 'Practice on Android App',
        desc: 'Students get our 3.9 MB Android app for parking simulations, road-sign flashcards, and daily class timings.',
        cta: 'Get Android App',
        href: '#download-app'
      }
    ],
    previewEyebrow: 'Interactive Preview',
    previewTitle: 'Learn Road Signs & Cockpit Controls Before Day 1',
    previewSub: 'Tap any sign or driving drill below to inspect how our portal teaches every rule step by step.',
    signsStripTitle: 'Official RTO Signs Preview',
    signsStripBtn: 'Browse All 240+ Signs',
    simStripTitle: 'Dual-Control Driving Drills',
    simStripBtn: 'Open Interactive Simulators',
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
      { days: '15 Days', pace: '10 km / day', total: '150 km total', note: 'Best for beginners' },
      { days: '30 Days', pace: '5 km / day', total: '150 km total', note: 'Relaxed pace' }
    ],
    quizCorrect: 'Correct! Well done.',
    quizWrong: 'Not quite — check the highlighted right answer.',
    quizNext: 'Next Question',
    quizSeeScore: 'See Result',
    quizFullLink: 'Open Full RTO Practice Portal',
    apkStepsTitle: 'Install Android App in 3 Quick Steps',
    apkSteps: [
      'Tap "Download Android APK (3.9 MB)" below.',
      'Open the downloaded file and tap "Allow from this source" if Android asks.',
      'Tap Install, open Sri Guru Driving School, and sign in with Google or email.'
    ],
    apkBtn: 'Download Android APK (3.9 MB)',
    apkSub: 'Android 8.0+ • Safe signed release • Free for students',
    contactTitle: 'Visit or Message Us in Nandyal',
    contactSub: 'Not sure which batch to pick? Call us or send a message and our office will guide you clearly.',
    onlyNandyal: 'Nandyal Campus • Andhra Pradesh',
    heroTrust1: 'Dual-Control Cars',
    heroTrust2: 'Morning / Afternoon / Evening',
    heroTrust3: 'EN / HI / TE Support',
    tryFreeCta: 'Try Free RTO Test',
    quizQuestionLabel: 'Question',
    quizOfLabel: 'of',
    quizScoreLabel: 'Score',
    quizPerfect: 'Great job! You got all 3 right.',
    quizGood: 'Good practice! Review the full RTO test anytime.',
    quizSub: 'Ready for more? Try our full 15-question RTO mock test and road sign flashcards.',
    quizTryAgain: 'Try Again',
    appBadge: 'Android Mobile App',
    studentRole: 'Nandyal Student',
    phoneLabel: 'Phone / WhatsApp',
    emailLabel: 'Email',
    addressLabel: 'Address (Nandyal Only)',
    formSuccessTitle: 'Message Received',
    formSuccessSub: 'Our Nandyal office will call you shortly.',
    formSendAnother: 'Send Another Message',
    formNameLabel: 'Your Name *',
    formNamePlaceholder: 'e.g. Ramesh Kumar',
    formPhoneLabel: 'Mobile Number *',
    formEmailLabel: 'Email (Optional)',
    formHelpLabel: 'How can we help? *',
    formHelpPlaceholder: 'Ask about batch timings, car training, or license help...',
    formError: 'Could not send your message. Please call +91 96425 89121 or try again.',
    formSending: 'Sending...',
    formSubmit: 'Send Message',
    footerLocation: 'Nandyal, Andhra Pradesh',
    footerCourses: 'Courses',
    footerRto: 'Free RTO Test',
    footerSigns: 'Road Signs',
    footerBook: 'Book Lesson',
    footerSignIn: 'Sign In',
    footerPrivacy: 'Privacy Policy'
  },
  HI: {
    howTitle: '3 आसान चरणों में शुरुआत करें',
    howSub: 'सब कुछ सरल भाषा में है — बैच चुनें, मुफ्त RTO प्रश्न अभ्यास करें, या एंड्रॉइड ऐप इंस्टॉल करें।',
    steps: [
      {
        num: 'चरण 01',
        title: 'बैच बुक करें (2 मिनट)',
        desc: 'सिर्फ ड्राइविंग (₹3,500) या ड्राइविंग + लाइसेंस (₹5,000) चुनें, 7–30 दिन और सुबह/दोपहर/शाम का समय चुनें।',
        cta: 'क्लास बुक करें',
        href: '/booking'
      },
      {
        num: 'चरण 02',
        title: 'मुफ्त RTO टेस्ट अभ्यास',
        desc: 'बिना लॉग इन के 240+ भारतीय सड़क संकेत और असली RTO प्रश्न अंग्रेजी, हिंदी या तेलुगु में सीखें।',
        cta: 'स्टडी पोर्टल खोलें',
        href: '/study'
      },
      {
        num: 'चरण 03',
        title: 'एंड्रॉइड ऐप चलाएं',
        desc: 'पार्किंग सिमुलेशन, फ्लैशकार्ड और अपनी क्लास का समय देखने के लिए 3.9 MB ऐप इंस्टॉल करें।',
        cta: 'ऐप डाउनलोड करें',
        href: '#download-app'
      }
    ],
    previewEyebrow: 'इंटरएक्टिव झलक',
    previewTitle: 'पहले दिन से पहले ही सड़क संकेत और कार नियंत्रण सीखें',
    previewSub: 'नीचे किसी भी संकेत या ड्राइविंग चरण पर टैप करके देखें कि हमारा पोर्टल कैसे सिखाता है।',
    signsStripTitle: 'आधिकारिक RTO संकेत झलक',
    signsStripBtn: 'सभी 240+ संकेत देखें',
    simStripTitle: 'डुअल-कंट्रोल ड्राइविंग अभ्यास',
    simStripBtn: 'इंटरएक्टिव सिमुलेटर खोलें',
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
      { days: '10 दिन', pace: '15 किमी / दिन', total: 'कुल 150 किमी', note: 'आत्मविश्वास हेतु' },
      { days: '15 दिन', pace: '10 किमी / दिन', total: 'कुल 150 किमी', note: 'नए सीखने वालों के लिए' },
      { days: '30 दिन', pace: '5 किमी / दिन', total: 'कुल 150 किमी', note: 'आराम से सीखें' }
    ],
    quizCorrect: 'बिल्कुल सही!',
    quizWrong: 'यह गलत है — हरे रंग में सही उत्तर देखें।',
    quizNext: 'अगला प्रश्न',
    quizSeeScore: 'परिणाम देखें',
    quizFullLink: 'पूरा RTO अभ्यास पोर्टल खोलें',
    apkStepsTitle: 'एंड्रॉइड ऐप इंस्टॉल करने के 3 आसान कदम',
    apkSteps: [
      'नीचे "Android APK डाउनलोड करें (3.9 MB)" बटन दबाएं।',
      'डाउनलोड हुई फ़ाइल खोलें और अनुमति मांगने पर "Allow" चुनें।',
      'Install दबाएं और अपने Google या ईमेल खाते से लॉग इन करें।'
    ],
    apkBtn: 'Android APK डाउनलोड करें (3.9 MB)',
    apkSub: 'Android 8.0+ • सुरक्षित ऐप • छात्रों के लिए मुफ्त',
    contactTitle: 'नंद्याल में संपर्क करें या मिलें',
    contactSub: 'समझ नहीं आ रहा कौन सा बैच चुनें? हमें कॉल या संदेश करें, हमारी टीम मदद करेगी।',
    onlyNandyal: 'नंद्याल कैंपस • आंध्र प्रदेश',
    heroTrust1: 'डुअल-कंट्रोल कारें',
    heroTrust2: 'सुबह / दोपहर / शाम बैच',
    heroTrust3: 'EN / HI / TE सहायता',
    tryFreeCta: 'मुफ्त RTO टेस्ट दें',
    quizQuestionLabel: 'प्रश्न',
    quizOfLabel: '/',
    quizScoreLabel: 'स्कोर',
    quizPerfect: 'शाबाश! सभी 3 उत्तर सही हैं।',
    quizGood: 'अच्छा अभ्यास! पूरा RTO मॉक टेस्ट कभी भी दें।',
    quizSub: 'अधिक अभ्यास के लिए 15 प्रश्नों का पूरा RTO मॉक टेस्ट और फ्लैशकार्ड आज़माएं।',
    quizTryAgain: 'फिर से प्रयास करें',
    appBadge: 'एंड्रॉइड मोबाइल ऐप',
    studentRole: 'नंद्याल छात्र',
    phoneLabel: 'फ़ोन / WhatsApp',
    emailLabel: 'ईमेल',
    addressLabel: 'पता (केवल नंद्याल)',
    formSuccessTitle: 'संदेश प्राप्त हुआ',
    formSuccessSub: 'हमारी नंद्याल टीम जल्द ही आपसे संपर्क करेगी।',
    formSendAnother: 'एक और संदेश भेजें',
    formNameLabel: 'आपका नाम *',
    formNamePlaceholder: 'जैसे: रमेश कुमार',
    formPhoneLabel: 'मोबाइल नंबर *',
    formEmailLabel: 'ईमेल (वैकल्पिक)',
    formHelpLabel: 'हम आपकी क्या मदद कर सकते हैं? *',
    formHelpPlaceholder: 'बैच समय, कार ट्रेनिंग या लाइसेंस के बारे में पूछें...',
    formError: 'संदेश भेजा नहीं जा सका। कृपया +91 96425 89121 पर कॉल करें।',
    formSending: 'भेजा जा रहा है...',
    formSubmit: 'संदेश भेजें',
    footerLocation: 'नंद्याल, आंध्र प्रदेश',
    footerCourses: 'कोर्स',
    footerRto: 'मुफ्त RTO टेस्ट',
    footerSigns: 'सड़क संकेत',
    footerBook: 'क्लास बुक करें',
    footerSignIn: 'लॉग इन',
    footerPrivacy: 'गोपनीयता नीति'
  },
  TE: {
    howTitle: '3 సులభ దశల్లో ప్రారంభించండి',
    howSub: 'ప్రతిదీ సరళమైన భాషలో ఉంటుంది — బ్యాచ్ బుక్ చేయండి, ఉచిత RTO పరీక్ష రాయండి లేదా ఆండ్రాయిడ్ యాప్ వాడండి.',
    steps: [
      {
        num: 'దశ 01',
        title: 'బ్యాచ్ బుక్ చేయండి (2 నిమిషాలు)',
        desc: 'డ్రైవింగ్ మాత్రమే (₹3,500) లేదా డ్రైవింగ్ + లైసెన్స్ (₹5,000), 7–30 రోజులు మరియు మీకు నచ్చిన సమయం ఎంచుకోండి.',
        cta: 'క్లాస్ బుక్ చేయండి',
        href: '/booking'
      },
      {
        num: 'దశ 02',
        title: 'ఉచిత RTO మాక్ టెస్ట్',
        desc: 'లాగిన్ లేకుండానే 240+ భారతీయ ట్రాఫిక్ గుర్తులు మరియు నిజమైన RTO ప్రశ్నలను తెలుగు, హిందీ, ఇంగ్లీష్‌లో ప్రాక్టీస్ చేయండి.',
        cta: 'స్టడీ పోర్టల్ తెరవండి',
        href: '/study'
      },
      {
        num: 'దశ 03',
        title: 'ఆండ్రాయిడ్ యాప్ డౌన్‌లోడ్',
        desc: 'పార్కింగ్ సిమ్యులేషన్లు, ఫ్లాష్‌కార్డులు మరియు మీ క్లాస్ సమయాల కోసం 3.9 MB యాప్ ఇన్‌స్టాల్ చేసుకోండి.',
        cta: 'యాప్ డౌన్‌లోడ్',
        href: '#download-app'
      }
    ],
    previewEyebrow: 'ఇంటరాక్టివ్ ప్రివ్యూ',
    previewTitle: 'మొదటి రోజు నుండే రోడ్ సైన్లు & కార్ కంట్రోల్స్ నేర్చుకోండి',
    previewSub: 'మా పోర్టల్ ఎలా నేర్పిస్తుందో చూడటానికి కింది ట్రాఫిక్ గుర్తు లేదా డ్రిల్‌పై నొక్కండి.',
    signsStripTitle: 'అధికారిక RTO గుర్తుల ప్రివ్యూ',
    signsStripBtn: 'అన్ని 240+ గుర్తులు చూడండి',
    simStripTitle: 'డ్యూయల్-కంట్రోల్ డ్రైవింగ్ ప్రాక్టీస్',
    simStripBtn: 'ఇంటరాక్టివ్ సిమ్యులేటర్లు తెరవండి',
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
      { days: '30 రోజులు', pace: 'రోజుకు 5 కి.మీ', total: 'మొత్తం 150 కి.మీ', note: 'నిదానంగా నేర్చుకోండి' }
    ],
    quizCorrect: 'సరైన సమాధానం!',
    quizWrong: 'తప్పు — ఆకుపచ్చ రంగులో ఉన్న సరైన సమాధానం చూడండి.',
    quizNext: 'తదుపరి ప్రశ్న',
    quizSeeScore: 'ఫలితం చూడండి',
    quizFullLink: 'పూర్తి RTO ప్రాక్టీస్ పోర్టల్ తెరవండి',
    apkStepsTitle: '3 సులభ దశల్లో ఆండ్రాయిడ్ యాప్ ఇన్‌స్టాల్ చేయండి',
    apkSteps: [
      'కింద ఉన్న "Android APK డౌన్‌లోడ్ (3.9 MB)" బటన్ నొక్కండి.',
      'డౌన్‌లోడ్ అయిన ఫైల్ తెరిచి, అనుమతి అడిగితే "Allow" నొక్కండి.',
      'Install నొక్కి, Google లేదా మీ ఇమెయిల్‌తో సైన్ ఇన్ అవ్వండి.'
    ],
    apkBtn: 'Android APK డౌన్‌లోడ్ (3.9 MB)',
    apkSub: 'Android 8.0+ • సురక్షిత యాప్ • విద్యార్థులకు ఉచితం',
    contactTitle: 'నంద్యాలలో మమ్మల్ని కలవండి లేదా మెసేజ్ చేయండి',
    contactSub: 'ఏ బ్యాచ్ ఎంచుకోవాలో తెలియకపోతే కాల్ చేయండి లేదా మెసేజ్ పంపండి.',
    onlyNandyal: 'నంద్యాల క్యాంపస్ • ఆంధ్రప్రదేశ్',
    heroTrust1: 'డ్యూయల్-కంట్రోల్ కార్లు',
    heroTrust2: 'ఉదయం / మధ్యాహ్నం / సాయంత్రం',
    heroTrust3: 'EN / HI / TE మద్దతు',
    tryFreeCta: 'ఉచిత RTO టెస్ట్ రాయండి',
    quizQuestionLabel: 'ప్రశ్న',
    quizOfLabel: '/',
    quizScoreLabel: 'స్కోర్',
    quizPerfect: 'అద్భుతం! 3 ప్రశ్నలకూ సరైన సమాధానం చెప్పారు.',
    quizGood: 'బాగా ప్రయత్నించారు! పూర్తి RTO పరీక్షను ఎప్పుడైనా రాయండి.',
    quizSub: 'మరింత ప్రాక్టీస్ కోసం 15 ప్రశ్నల RTO మాక్ టెస్ట్ మరియు ఫ్లాష్‌కార్డులు చూడండి.',
    quizTryAgain: 'మళ్లీ ప్రయత్నించండి',
    appBadge: 'ఆండ్రాయిడ్ మొబైల్ యాప్',
    studentRole: 'నంద్యాల విద్యార్థి',
    phoneLabel: 'ఫోన్ / WhatsApp',
    emailLabel: 'ఇమెయిల్',
    addressLabel: 'చిరునామా (నంద్యాల మాత్రమే)',
    formSuccessTitle: 'సందేశం అందింది',
    formSuccessSub: 'మా నంద్యాల కార్యాలయం నుండి త్వరలో మీకు కాల్ చేస్తారు.',
    formSendAnother: 'మరొక సందేశం పంపండి',
    formNameLabel: 'మీ పేరు *',
    formNamePlaceholder: 'ఉదా: రమేష్ కుమార్',
    formPhoneLabel: 'మొబైల్ నంబర్ *',
    formEmailLabel: 'ఇమెయిల్ (ఐచ్ఛికం)',
    formHelpLabel: 'మేము ఎలా సహాయపడగలము? *',
    formHelpPlaceholder: 'బ్యాచ్ సమయాలు, కార్ ట్రైనింగ్ లేదా లైసెన్స్ గురించి అడగండి...',
    formError: 'సందేశం పంపలేకపోయాము. దయచేసి +91 96425 89121 కు కాల్ చేయండి.',
    formSending: 'పంపుతోంది...',
    formSubmit: 'సందేశం పంపండి',
    footerLocation: 'నంద్యాల, ఆంధ్రప్రదేశ్',
    footerCourses: 'కోర్సులు',
    footerRto: 'ఉచిత RTO టెస్ట్',
    footerSigns: 'రోడ్ సైన్లు',
    footerBook: 'క్లాస్ బుక్',
    footerSignIn: 'లాగిన్',
    footerPrivacy: 'గోప్యతా విధానం'
  }
} as const

export default function LandingClient({ branding, gallery = [] }: LandingClientProps) {
  const { t } = useTranslation()
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as 'EN' | 'HI' | 'TE') || 'EN'
  const g = GUIDE_DICT[lang] || GUIDE_DICT.EN

  const [activeFaq, setActiveFaq] = useState<number | null>(0)
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const [selectedPreviewSignIdx, setSelectedPreviewSignIdx] = useState(0)
  const [selectedDrillIdx, setSelectedDrillIdx] = useState(0)

  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0)
  const defaultGallery = [
    {
      id: 'd1',
      imageKey: '/images/hero-highway.jpg',
      caption: 'Dual-Control Highway & City Fleet'
    },
    {
      id: 'd2',
      imageKey: '/images/cockpit-training.jpg',
      caption: '1-on-1 Calm Cockpit Coaching'
    },
    {
      id: 'd3',
      imageKey: '/academy-hero.png',
      caption: 'RTO Track & Parallel Parking Practice'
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
    { name: 'K. Venkata Rao', role: g.studentRole, rating: 5, quote: t('test.1.q') },
    { name: 'G. Rajesh Reddy', role: g.studentRole, rating: 5, quote: t('test.2.q') },
    { name: 'M. Lakshmi Pavani', role: g.studentRole, rating: 5, quote: t('test.3.q') }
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
  const activeSign = PREVIEW_SIGNS[selectedPreviewSignIdx]
  const activeDrill = COCKPIT_DRILLS[selectedDrillIdx]

  return (
    <div className="w-full min-h-screen bg-void text-text-1 font-body">
      {/* 1. FULL-BLEED ATMOSPHERIC AUTOMOTIVE HERO */}
      <section className="relative min-h-[82vh] md:min-h-[88vh] flex items-end md:items-center pt-24 pb-24 md:pb-28 overflow-hidden bg-[#090B10]">
        <Image
          src="/images/hero-highway.jpg"
          alt="Sri Guru Driving School dual-control sedan on Andhra Pradesh highway"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center scale-[1.01]"
        />
        {/* Crisp directional dark-scrim for >7:1 readable typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090B10]/95 via-[#090B10]/65 to-[#090B10]/30 md:bg-gradient-to-r md:from-[#090B10]/95 md:via-[#090B10]/72 md:to-[#090B10]/15"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs sm:text-sm font-semibold mb-5">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t('landing.badge')}</span>
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
              {t('landing.title.1')}{' '}
              <span className="text-blue-400">{t('landing.title.2')}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-8">
              {t('landing.desc')}
            </p>

            {/* 2 Big Clear Flagship CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <Link
                href="/booking"
                className="px-7 py-4 rounded-2xl bg-primary hover:bg-primary/90 text-white font-semibold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-primary/30 transition-all duration-200 ease-spring active:scale-[0.98]"
              >
                <span>{t('landing.book')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/study"
                className="px-7 py-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-semibold text-base flex items-center justify-center gap-2.5 transition-all duration-200 ease-spring active:scale-[0.98]"
              >
                <BookOpen className="w-4 h-4 text-amber-300" />
                <span>{g.tryFreeCta}</span>
              </Link>
            </div>

            {/* Concise Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-200 font-medium">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                {g.heroTrust1}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                {g.heroTrust2}
              </span>
              <span className="inline-flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                {g.heroTrust3}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING APPLE-STYLE QUICK-START BAR */}
      <section className="relative z-20 -mt-12 px-4 sm:px-6 pb-10">
        <div className="max-w-6xl mx-auto bg-surface/90 backdrop-blur-xl border border-border rounded-3xl shadow-flagship p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-border/80">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-text-1">{g.howTitle}</h2>
              <p className="text-xs sm:text-sm text-text-2 mt-0.5">{g.howSub}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full self-start sm:self-auto shrink-0">
              <MapPin className="w-3.5 h-3.5" />
              {g.onlyNandyal}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {g.steps.map((step) => (
              <Link
                key={step.num}
                href={step.href}
                className="group rounded-2xl bg-void/70 hover:bg-surface-2 border border-border hover:border-primary/40 p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all duration-200 ease-spring hover:-translate-y-0.5 active:scale-[0.99]"
              >
                <div>
                  <span className="inline-block font-mono text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-lg mb-2.5">
                    {step.num}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-text-1 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-2 leading-relaxed mt-1.5">
                    {step.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary pt-1">
                  <span>{step.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE ROAD-SIGN & COCKPIT SIMULATOR PREVIEW STRIP */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
              <Sparkles className="w-4 h-4" />
              {g.previewEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-1 tracking-tight">
              {g.previewTitle}
            </h2>
            <p className="text-sm sm:text-base text-text-2 mt-2">{g.previewSub}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Interactive Indian Road Signs Preview */}
            <div className="lg:col-span-6 bg-surface border border-border rounded-3xl p-4 sm:p-7 shadow-flagship flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <SignpostBig className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-text-1">{g.signsStripTitle}</h3>
                  </div>
                  <Link href="/signs" className="text-xs sm:text-sm font-semibold text-primary hover:underline shrink-0">
                    {g.signsStripBtn}
                  </Link>
                </div>

                {/* 4 Selectable Sign Thumbnails */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                  {PREVIEW_SIGNS.map((sign, idx) => {
                    const active = idx === selectedPreviewSignIdx
                    return (
                      <button
                        key={sign.id}
                        type="button"
                        onClick={() => setSelectedPreviewSignIdx(idx)}
                        aria-pressed={active}
                        className={`rounded-2xl p-3 border flex flex-col items-center justify-center gap-2 transition-all duration-200 ease-spring active:scale-[0.97] ${
                          active
                            ? 'bg-primary/10 border-primary shadow-sm'
                            : 'bg-void border-border hover:border-primary/40'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center border border-slate-200 shrink-0">
                          <img src={sign.src} alt={sign.name[lang]} className="w-full h-full object-contain" />
                        </div>
                        <span className="text-xs sm:text-[11px] font-semibold text-text-1 text-center leading-snug">
                          {sign.category[lang]}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Selected Sign Explanation Panel */}
                <div className="rounded-2xl bg-void border border-border p-4 sm:p-5 flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-2.5 border border-slate-200 shrink-0 flex items-center justify-center">
                    <img src={activeSign.src} alt={activeSign.name[lang]} className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full mb-1">
                      {activeSign.category[lang]}
                    </span>
                    <h4 className="font-display text-base sm:text-lg font-bold text-text-1 leading-snug">
                      {activeSign.name[lang]}
                    </h4>
                    <p className="text-xs sm:text-sm text-text-2 leading-relaxed mt-1">
                      {activeSign.rule[lang]}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/signs"
                className="w-full py-3.5 px-5 rounded-xl bg-surface-2 hover:bg-border/60 border border-border text-text-1 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>{g.signsStripBtn}</span>
                <ArrowRight className="w-4 h-4 text-primary" />
              </Link>
            </div>

            {/* Right: Cockpit & Simulator Preview */}
            <div className="lg:col-span-6 bg-surface border border-border rounded-3xl p-4 sm:p-7 shadow-flagship flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                      <Gauge className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-text-1">{g.simStripTitle}</h3>
                  </div>
                  <Link href="/study" className="text-xs sm:text-sm font-semibold text-primary hover:underline shrink-0">
                    {g.simStripBtn}
                  </Link>
                </div>

                <div className="relative h-48 sm:h-52 rounded-2xl overflow-hidden border border-border mb-4 bg-surface-2">
                  <Image
                    src="/images/cockpit-training.jpg"
                    alt="Driver cockpit steering wheel and instrument cluster"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B10]/80 via-[#090B10]/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                    <span className="text-xs font-semibold bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15">
                      {activeDrill.title[lang]}
                    </span>
                    <Compass className="w-5 h-5 text-amber-300 shrink-0" />
                  </div>
                </div>

                {/* Segmented Drill Selector */}
                <div className="grid grid-cols-3 gap-1.5 bg-void p-1.5 rounded-2xl border border-border mb-3">
                  {COCKPIT_DRILLS.map((drill, idx) => {
                    const active = idx === selectedDrillIdx
                    return (
                      <button
                        key={drill.id}
                        type="button"
                        onClick={() => setSelectedDrillIdx(idx)}
                        className={`min-h-[44px] py-2 px-2 rounded-xl text-[11px] sm:text-xs font-semibold leading-tight text-center flex items-center justify-center transition-all duration-200 ${
                          active
                            ? 'bg-primary text-white shadow-sm'
                            : 'text-text-2 hover:text-text-1'
                        }`}
                      >
                        {drill.label[lang]}
                      </button>
                    )
                  })}
                </div>

                <p className="text-xs sm:text-sm text-text-2 leading-relaxed px-1">
                  {activeDrill.desc[lang]}
                </p>
              </div>

              <Link
                href="/student/learn"
                className="w-full py-3.5 px-5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 ease-spring active:scale-[0.98]"
              >
                <PlayCircle className="w-4 h-4" />
                <span>{g.simStripBtn}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRANSPARENT COURSES, FEES & DURATIONS */}
      <section id="courses" className="py-14 md:py-20 px-4 sm:px-6 border-y border-border bg-surface">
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
            <div className="bg-void border border-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-flagship">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3.5 py-1 rounded-full bg-surface-2 border border-border text-text-2 text-xs font-semibold">
                    {g.planTag1}
                  </span>
                  <span className="font-mono tabular-nums text-3xl font-bold text-text-1">
                    {g.planPrice1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">
                  {g.planTitle1}
                </h3>
                <p className="text-sm sm:text-base text-text-2 leading-relaxed mb-6">
                  {g.planDesc1}
                </p>
                <ul className="space-y-3 text-sm text-text-1 font-medium">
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
            <div className="bg-void border-2 border-primary rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-flagship relative">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                    {g.planTag2}
                  </span>
                  <span className="font-mono tabular-nums text-3xl font-bold text-primary">
                    {g.planPrice2}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">
                  {g.planTitle2}
                </h3>
                <p className="text-sm sm:text-base text-text-2 leading-relaxed mb-6">
                  {g.planDesc2}
                </p>
                <ul className="space-y-3 text-sm text-text-1 font-medium">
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
                className="w-full py-3.5 px-5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm text-center shadow-sm transition-all duration-200 ease-spring active:scale-[0.98]"
              >
                {t('general.selectProgram')}
              </Link>
            </div>
          </div>

          {/* Clear Duration Grid */}
          <div className="bg-void border border-border rounded-3xl p-5 sm:p-7 shadow-flagship">
            <h3 className="font-display text-lg font-bold text-text-1 mb-4">
              {g.durationsTitle}
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {g.durations.map((d) => (
                <div key={d.days} className="bg-surface border border-border rounded-2xl p-4 sm:p-5">
                  <div className="font-display text-xl font-bold text-text-1">{d.days}</div>
                  <div className="font-mono tabular-nums text-sm font-semibold text-primary mt-1">{d.pace}</div>
                  <div className="text-xs text-text-3 mt-1.5">{d.total} • {d.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY FAMILIES TRUST US */}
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
            <div className="bg-surface border border-border rounded-3xl p-6 shadow-flagship">
              <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f1.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f1.desc')}</p>
            </div>

            <div className="bg-surface border border-border rounded-3xl p-6 shadow-flagship">
              <div className="w-11 h-11 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f2.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f2.desc')}</p>
            </div>

            <div className="bg-surface border border-border rounded-3xl p-6 shadow-flagship">
              <div className="w-11 h-11 rounded-2xl bg-success/10 text-success flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f3.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f3.desc')}</p>
            </div>

            <div className="bg-surface border border-border rounded-3xl p-6 shadow-flagship">
              <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-text-1 mb-2">{t('landing.f4.title')}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{t('landing.f4.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE FREE RTO PRACTICE CHECK */}
      <section id="quick-test" className="py-14 md:py-20 px-4 sm:px-6 border-b border-border bg-surface">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-1 tracking-tight mb-2">
              {t('landing.quiz.title')}
            </h2>
            <p className="text-base text-text-2">{t('landing.quiz.desc')}</p>
          </div>

          <div className="bg-void border border-border rounded-3xl p-6 sm:p-8 shadow-flagship">
            {!showQuizResult ? (
              <div>
                <div className="flex items-center justify-between text-xs font-mono tabular-nums font-semibold text-text-3 mb-4">
                  <span>{g.quizQuestionLabel} {quizStep + 1} {g.quizOfLabel} {QUIZ_QUESTIONS.length}</span>
                  <span>{g.quizScoreLabel}: {quizScore}</span>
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
                        className={`px-4 py-3.5 rounded-xl border text-left text-sm sm:text-base transition-all duration-200 flex items-center justify-between gap-2 active:scale-[0.99] ${btnStyle}`}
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
                <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono tabular-nums text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {quizScore}/{QUIZ_QUESTIONS.length}
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">
                  {quizScore === QUIZ_QUESTIONS.length ? g.quizPerfect : g.quizGood}
                </h3>
                <p className="text-sm text-text-2 mb-6">
                  {g.quizSub}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-surface border border-border text-text-1 text-sm font-semibold hover:bg-surface-2"
                  >
                    {g.quizTryAgain}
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

      {/* 7. ANDROID APP DOWNLOAD + CLEAR 3-STEP INSTALL GUIDE */}
      <section id="download-app" className="py-14 md:py-20 px-4 sm:px-6 border-b border-border">
        <div className="max-w-5xl mx-auto bg-surface border border-border rounded-3xl p-6 sm:p-10 shadow-flagship grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold mb-4">
              <Smartphone className="w-4 h-4" />
              {g.appBadge}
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
                className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all duration-200 ease-spring active:scale-[0.98]"
              >
                <Download className="w-4 h-4" />
                <span>{g.apkBtn}</span>
              </a>
              <span className="text-xs text-text-3 font-medium">{g.apkSub}</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-void border border-border rounded-2xl p-5">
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

      {/* 8. SCHOOL GALLERY */}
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

          <div className="relative max-w-4xl mx-auto h-[300px] sm:h-[420px] rounded-3xl overflow-hidden border border-border bg-surface-2 shadow-flagship">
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
              <span className="text-xs font-mono tabular-nums bg-black/60 backdrop-blur-md px-3 py-1 rounded-full">
                {currentGalleryIndex + 1} / {galleryItems.length}
              </span>
            </div>

            {galleryItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 9. REVIEWS & COMMON QUESTIONS */}
      <section className="py-14 md:py-20 px-4 sm:px-6 border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-1 mb-6">
              {t('landing.reviews.title')}
            </h2>
            <div className="space-y-4">
              {TESTIMONIALS.map((item, idx) => (
                <div key={idx} className="bg-surface border border-border rounded-3xl p-6 shadow-flagship">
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
                  <div key={idx} className="bg-surface border border-border rounded-2xl overflow-hidden shadow-flagship">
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

      {/* 10. CONTACT & LOCATION */}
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
                    <div className="text-xs font-semibold text-text-3 uppercase">{g.phoneLabel}</div>
                    <div className="text-base font-bold text-text-1 group-hover:text-primary">+91 96425 89121</div>
                  </div>
                </a>

                <a href="mailto:gurudrivingschool264@gmail.com" className="flex items-start gap-3.5 group">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-text-3 uppercase">{g.emailLabel}</div>
                    <div className="text-base font-bold text-text-1 group-hover:text-primary break-all">gurudrivingschool264@gmail.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-success/10 text-success flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-text-3 uppercase">{g.addressLabel}</div>
                    <div className="text-sm sm:text-base font-medium text-text-1">
                      Shop No. 27282-P2, Near Anu Hospital, Bommalasatram, Kadapa Road, Nandyal, Andhra Pradesh
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-void border border-border rounded-3xl p-6 sm:p-8 shadow-flagship">
            {submitStatus === 'success' ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-4">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-text-1 mb-2">{g.formSuccessTitle}</h3>
                <p className="text-sm text-text-2 mb-6">{g.formSuccessSub}</p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold"
                >
                  {g.formSendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-text-1 mb-1.5">
                      {g.formNameLabel}
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder={g.formNamePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-text-1 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-text-1 mb-1.5">
                      {g.formPhoneLabel}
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
                    {g.formEmailLabel}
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
                    {g.formHelpLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder={g.formHelpPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-text-1 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                {submitStatus === 'error' && (
                  <p className="text-sm font-semibold text-danger">
                    {g.formError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? g.formSending : g.formSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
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
              <div className="text-xs text-text-3">{g.footerLocation}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium text-text-2">
            <Link href="/#courses" className="hover:text-text-1">{g.footerCourses}</Link>
            <Link href="/study" className="hover:text-text-1">{g.footerRto}</Link>
            <Link href="/signs" className="hover:text-text-1">{g.footerSigns}</Link>
            <Link href="/booking" className="hover:text-text-1">{g.footerBook}</Link>
            <Link href="/admin-portal-login" className="hover:text-text-1">{g.footerSignIn}</Link>
            <Link href="/privacy" className="hover:text-text-1">{g.footerPrivacy}</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
