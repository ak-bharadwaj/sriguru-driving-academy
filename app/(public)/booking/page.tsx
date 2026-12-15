"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, CheckCircle, ArrowRight, User, Phone, Mail, Clock, ArrowLeft, BookOpen, Award, Zap, Lock, Info, Sun, Moon, Download } from 'lucide-react'
import { signIn, useSession } from 'next-auth/react'
import toast from 'react-hot-toast'
import { useLanguageStore } from '@/store/languageStore'
import { Offer } from '@/lib/data/academyStore'

const BOOKING_DICT = {
  EN: {
    scheduleTrial: "Book a Trial Session",
    reviewCal: "Choose your preferred date, time, and training type to schedule your driving trial.",
    step1Title: "Step 1: Contact Details",
    step1Desc: "Enter your name, email, and phone number",
    fullName: "Full Name",
    indianContact: "Indian Contact Number",
    emailAddr: "Email Address",
    selectProgram: "Select Program",
    step2Title: "Step 2: Choose Program",
    step2Desc: "Select the program you wish to join",
    loadingProg: "LOADING PROGRAMS...",
    back: "Back",
    skipCreate: "Skip & Create Account",
    selectSlot: "Select Trial Slot",
    step3Title: "Step 3: Select Time Slot",
    step3Desc: "Choose your preferred daily slot hour (Amber highlight = Selected)",
    fetching: "FETCHING ACTIVE ACADEMY HOURS...",
    full: "FULL",
    selected: "SELECTED",
    unavailable: "UNAVAILABLE",
    active: "ACTIVE",
    skipSlot: "Skip Slot Selection",
    validateSum: "Validate Summary",
    step4Title: "Step 4: Review Summary",
    step4Desc: "Confirm details before final booking",
    yourName: "Name",
    phoneReg: "Phone",
    emailReg: "Email",
    trainingMod: "Program",
    scheduledSlot: "SCHEDULED SLOT:",
    maxCap: "Max Capacity",
    receiptLedger: "🧾 Fees Summary",
    baseFee: "Base fee",
    promoDed: "Promo deduction",
    totalDue: "Total fee to pay",
    secureProcess: "🔒 Registration securely processed via Sri Guru Driving School.",
    promoDesk: "Promo Voucher Desk",
    deductionApp: "Deduction Applied",
    enterPromo: "ENTER PROMO CODE",
    apply: "Apply",
    remove: "Remove",
    availVouchers: "Available Vouchers:",
    submitBooking: "Submit Booking",
    confirming: "Confirming...",
    slotAcquired: "Booking Confirmed!",
    bookingConf: "Booking Confirmed!",
    trialVerified: "Your trial slot registration has been verified by the Sri Guru dashboard.",
    refId: "REFERENCE ID:",
    viewDash: "View Dashboard",
    dailyPolicyTitle: "📅 Daily Recurrence Policy",
    dailyPolicyDesc: "Selecting a slot reserves your daily seat at this exact hour every day for the entire course duration.",
    summaryNote: "Note: Your selection implies daily attendance at this exact hour every single day for the entire program duration.",
    courseTitle: "Driving Course",
    licenseAddon: " + License",
    days: "Days",
    letsGetStarted: "Let's Get Started",
    emailSsoDesc: "Provide your email or continue with one click via Google",
    continueWithGoogle: "Continue with Google",
    orRegisterManually: "or register manually",
    nextBtn: "Next",
    rosterContactDetails: "Contact Details",
    rosterContactDesc: "Please enter your contact details below to continue",
    drivingTips: [
      {
        title: "The Parallel Parking Formula",
        desc: "Line up your rear bumper with the adjacent car's bumper, turn your steering wheel fully toward the curb, and reverse at a 45-degree angle until clear."
      },
      {
        title: "The Clutch Friction Zone",
        desc: "When moving from a standstill on a hill, slowly release the clutch until you feel the car vibrate slightly (the friction point) before letting go of the handbrake."
      },
      {
        title: "RTO Track '8' Rule",
        desc: "When driving in an '8' shape track, keep your steering wheel steady under 10 km/h and steer smoothly without using jerky movements."
      },
      {
        title: "Defensive Braking Rule",
        desc: "Always scan 12 seconds ahead on the road. It gives you enough reaction time to brake smoothly without locking the wheels."
      },
      {
        title: "Traffic Sign Priority",
        desc: "Remember: Stop signs demand a complete halt behind the white line, not just a slow rolling check."
      }
    ],
    submitStages: [
      { label: "Establishing secure tunnel", iconKey: "Lock" },
      { label: "Creating student profile", iconKey: "User" },
      { label: "Allocating learning roadmap", iconKey: "BookOpen" },
      { label: "Preparing sandbox environment", iconKey: "Award" },
      { label: "Finalizing booking confirmation", iconKey: "CheckCircle" }
    ],
    deskBadge: "Sri Guru Booking Desk",
    onlyNandyalTitle: "Only 1 School — Nandyal",
    onlyNandyalAddr: "Shop No. 27282-P2, Near Anu Hospital, Bommalasatram, Kadapa Road, Nandyal, Andhra Pradesh.",
    choosePlanLabel: "Choose Your Plan",
    plan1Title: "Just Driving",
    plan1Desc: "On-road driving training only — steering control, clutch balance, city traffic & RTO track practice.",
    plan2Title: "Driving + License Process",
    plan2Popular: "Popular",
    plan2Desc: "Everything in Driving + Learner License (LLR), Permanent License (DL), paperwork & RTO exam support.",
    plan2Tags: ["LLR Application", "DL Application", "RTO Docs Help", "Exam Prep"],
    selectDurationLabel: "Select Duration",
    kmPerDayUnit: "km/day",
    kmTotalLabel: "km total",
    guideTitle: "Course Selection Guide",
    guideItems: [
      { bold: "7 Days Refresher:", text: "Already know basics, want quick polish." },
      { bold: "10 Days Builder:", text: "Build steady traffic confidence." },
      { bold: "15 Days Beginner (Recommended):", text: "Learn cleanly from scratch." },
      { bold: "30 Days Mastery:", text: "Relaxed pace with highway & parking focus." }
    ],
    timeSlots: {
      MORNING: { title: "Morning Session", time: "6:00 AM - 12:00 PM", desc: "Cooler weather and calmer morning roads." },
      AFTERNOON: { title: "Afternoon Session", time: "12:00 PM - 4:00 PM", desc: "Ideal for flexible mid-day schedules." },
      EVENING: { title: "Evening Session", time: "4:00 PM - 7:00 PM", desc: "Best for working professionals & students." }
    },
    preferredBatchLabel: "Preferred Batch:",
    sessionWord: "SESSION",
    licenseAddonLine: "License Process Add-on",
    confirmSubtext: "Your details are recorded. Open the student portal to practice RTO mock tests or download our Android app.",
    whatsappBtn: "Send Confirmation via WhatsApp",
    downloadApkBtn: "Download Android App"
  },
  HI: {
    scheduleTrial: "ट्रायल क्लास बुक करें",
    reviewCal: "अपनी ड्राइविंग ट्रायल को निर्धारित करने के लिए अपनी पसंदीदा तारीख, समय और प्रशिक्षण प्रकार चुनें।",
    step1Title: "चरण 1: संपर्क विवरण",
    step1Desc: "अपना नाम, ईमेल और फोन नंबर दर्ज करें",
    fullName: "पूरा नाम",
    indianContact: "भारतीय संपर्क नंबर",
    emailAddr: "ईमेल पता",
    selectProgram: "कार्यक्रम चुनें",
    step2Title: "चरण 2: कार्यक्रम चुनें",
    step2Desc: "वह कार्यक्रम चुनें जिसमें आप शामिल होना चाहते हैं",
    loadingProg: "प्रोग्राम लोड हो रहे हैं...",
    back: "पीछे",
    skipCreate: "छोड़ें और खाता बनाएं",
    selectSlot: "ट्रायल स्लॉट चुनें",
    step3Title: "चरण 3: समय स्लॉट चुनें",
    step3Desc: "अपना पसंदीदा दैनिक समय स्लॉट चुनें (एम्बर हाइलाइट = चयनित)",
    fetching: "सक्रिय अकादमी घंटे प्राप्त कर रहा है...",
    full: "पूर्ण",
    selected: "चयनित",
    unavailable: "अनुपलब्ध",
    active: "सक्रिय",
    skipSlot: "स्लॉट चयन छोड़ें",
    validateSum: "सारांश मान्य करें",
    step4Title: "चरण 4: सारांश की समीक्षा करें",
    step4Desc: "अंतिम बुकिंग से पहले विवरण की पुष्टि करें",
    yourName: "नाम",
    phoneReg: "फ़ोन",
    emailReg: "ईमेल",
    trainingMod: "प्रोग्राम",
    scheduledSlot: "निर्धारित स्लॉट:",
    maxCap: "अधिकतम क्षमता",
    receiptLedger: "🧾 शुल्क का सारांश",
    baseFee: "मूल शुल्क",
    promoDed: "प्रोमो कटौती",
    totalDue: "कुल देय शुल्क",
    secureProcess: "🔒 श्री गुरु ड्राइविंग अकादमी के माध्यम से पंजीकरण सुरक्षित रूप से संसाधित किया गया।",
    promoDesk: "प्रोमो वाउचर डेस्क",
    deductionApp: "कटौती लागू",
    enterPromo: "प्रोमो कोड दर्ज करें",
    apply: "लागू करें",
    remove: "हटाएं",
    availVouchers: "उपलब्ध वाउचर:",
    submitBooking: "बुकिंग सबमिट करें",
    confirming: "पुष्टि की जा रही है...",
    slotAcquired: "बुकिंग की पुष्टि हो गई!",
    bookingConf: "बुकिंग की पुष्टि हो गई!",
    trialVerified: "आपके ट्रायल स्लॉट पंजीकरण को श्री गुरु डैशबोर्ड द्वारा सत्यापित किया गया है।",
    refId: "संदर्भ आईडी:",
    viewDash: "डैशबोर्ड देखें",
    dailyPolicyTitle: "📅 दैनिक पुनरावृत्ति नीति",
    dailyPolicyDesc: "एक स्लॉट चुनने से पाठ्यक्रम की पूरी अवधि के लिए हर दिन इसी सटीक समय पर आपकी दैनिक सीट सुरक्षित हो जाती है।",
    summaryNote: "नोट: आपके चयन का अर्थ है कि कार्यक्रम की पूरी अवधि के लिए हर दिन इसी सटीक समय पर दैनिक उपस्थिति आवश्यक है।",
    courseTitle: "प्रशिक्षण पाठ्यक्रम",
    licenseAddon: " + लाइसेंस",
    days: "दिन",
    letsGetStarted: "आइए शुरू करें",
    emailSsoDesc: "अपना ईमेल दर्ज करें या Google के माध्यम से एक क्लिक में आगे बढ़ें",
    continueWithGoogle: "Google के साथ आगे बढ़ें",
    orRegisterManually: "या मैन्युअल रूप से पंजीकरण करें",
    nextBtn: "आगे बढ़ें",
    rosterContactDetails: "संपर्क विवरण",
    rosterContactDesc: "आगे बढ़ने के लिए कृपया नीचे अपना संपर्क विवरण दर्ज करें",
    drivingTips: [
      {
        title: "समानांतर पार्किंग फॉर्मूला",
        desc: "अपने पिछले बम्पर को पास की कार के बम्पर के साथ संरेखित करें, स्टीयरिंग को पूरी तरह से घुमाएं और 45-डिग्री कोण पर रिवर्स करें।"
      },
      {
        title: "क्लच घर्षण क्षेत्र",
        desc: "पहाड़ी पर रुकने के बाद चलते समय, क्लच को धीरे-धीरे तब तक छोड़ें जब तक कि आप कार का कंपन (घर्षण बिंदु) महसूस न करें।"
      },
      {
        title: "आरटीओ ट्रैक '8' नियम",
        desc: "एक '8' आकार के ट्रैक में ड्राइविंग करते समय, स्टीयरिंग को 10 किमी/घंटा से नीचे स्थिर रखें और सुचारू रूप से स्टीयर करें।"
      },
      {
        title: "रक्षात्मक ब्रेकिंग नियम",
        desc: "हमेशा सड़क पर 12 सेकंड आगे देखें। यह आपको बिना पहियों को लॉक किए सुचारू रूप से ब्रेक लगाने की अनुमति देता है।"
      },
      {
        title: "यातायात संकेत प्राथमिकता",
        desc: "याद रखें: स्टॉप संकेत सफेद रेखा के पीछे पूरी तरह से रुकने की मांग करते हैं, न कि केवल धीमी गति से रोलिंग की।"
      }
    ],
    submitStages: [
      { label: "सुरक्षित टनल स्थापित किया जा रहा है", iconKey: "Lock" },
      { label: "छात्र प्रोफ़ाइल बनाई जा रही है", iconKey: "User" },
      { label: "लर्निंग रोडमैप आवंटित किया जा रहा है", iconKey: "BookOpen" },
      { label: "सैंडबॉक्स वातावरण तैयार किया जा रहा है", iconKey: "Award" },
      { label: "बुकिंग पुष्टि को अंतिम रूप दिया जा रहा है", iconKey: "CheckCircle" }
    ],
    deskBadge: "श्री गुरु बुकिंग डेस्क",
    onlyNandyalTitle: "केवल 1 स्कूल — नंद्याल",
    onlyNandyalAddr: "दुकान नं. 27282-P2, अनु हॉस्पिटल के पास, बोम्मलसत्रम, कडपा रोड, नंद्याल, आंध्र प्रदेश।",
    choosePlanLabel: "अपना प्लान चुनें",
    plan1Title: "सिर्फ ड्राइविंग",
    plan1Desc: "सिर्फ ऑन-रोड ड्राइविंग ट्रेनिंग — स्टीयरिंग, क्लच बैलेंस, शहर का ट्रैफिक और RTO ट्रैक अभ्यास।",
    plan2Title: "ड्राइविंग + लाइसेंस प्रक्रिया",
    plan2Popular: "लोकप्रिय",
    plan2Desc: "ड्राइविंग के साथ लर्नर (LLR), परमानेंट (DL) आवेदन, कागजी मदद और RTO परीक्षा सहायता।",
    plan2Tags: ["LLR आवेदन", "DL आवेदन", "RTO कागजी मदद", "परीक्षा तैयारी"],
    selectDurationLabel: "अवधि चुनें",
    kmPerDayUnit: "किमी/दिन",
    kmTotalLabel: "किमी कुल",
    guideTitle: "कोर्स चुनने की सलाह",
    guideItems: [
      { bold: "7 दिन रिफ्रेशर:", text: "बुनियादी ड्राइविंग आती है, तेज़ अभ्यास के लिए।" },
      { bold: "10 दिन बिल्डर:", text: "शहर के ट्रैफिक में आत्मविश्वास बढ़ाने के लिए।" },
      { bold: "15 दिन शुरुआती (अनुशंसित):", text: "शुरुआत से साफ और सही तरीके से सीखने के लिए।" },
      { bold: "30 दिन मास्टरी:", text: "आराम से हाईवे और पार्किंग अभ्यास के साथ सीखें।" }
    ],
    timeSlots: {
      MORNING: { title: "सुबह का बैच", time: "6:00 AM - 12:00 PM", desc: "ठंडा मौसम और शांत सुबह की सड़कें।" },
      AFTERNOON: { title: "दोपहर का बैच", time: "12:00 PM - 4:00 PM", desc: "लचीले दोपहर के समय के लिए उपयुक्त।" },
      EVENING: { title: "शाम का बैच", time: "4:00 PM - 7:00 PM", desc: "नौकरीपेशा लोगों और छात्रों के लिए उत्तम।" }
    },
    preferredBatchLabel: "पसंदीदा बैच:",
    sessionWord: "बैच",
    licenseAddonLine: "लाइसेंस प्रक्रिया सहायता",
    confirmSubtext: "आपका विवरण दर्ज हो गया है। RTO मॉक टेस्ट के लिए छात्र पोर्टल खोलें या एंड्रॉइड ऐप डाउनलोड करें।",
    whatsappBtn: "WhatsApp पर पुष्टि भेजें",
    downloadApkBtn: "एंड्रॉइड ऐप डाउनलोड करें"
  },
  TE: {
    scheduleTrial: "ట్రయల్ క్లాస్ బుక్ చేసుకోండి",
    reviewCal: "మీ డ్రైవింగ్ ట్రయల్‌ను షెడ్యూల్ చేయడానికి మీ ప్రాధాన్య తేదీ, సమయం మరియు శిక్షణ రకాన్ని ఎంచుకోండి.",
    step1Title: "దశ 1: సంప్రదింపు వివరాలు",
    step1Desc: "మీ పేరు, ఇమెయిల్ మరియు ఫోన్ నంబర్ నమోదు చేయండి",
    fullName: "పూర్తి పేరు",
    indianContact: "భారతీయ సంప్రదింపు సంఖ్య",
    emailAddr: "ఇమెయిల్ చిరునామా",
    selectProgram: "ప్రోగ్రామ్‌ను ఎంచుకోండి",
    step2Title: "దశ 2: ప్రోగ్రామ్‌ను ఎంచుకోండి",
    step2Desc: "మీరు చేరాలనుకుంటున్న ప్రోగ్రామ్‌ను ఎంచుకోండి",
    loadingProg: "ప్రోగ్రామ్‌లు లోడ్ అవుతున్నాయి...",
    back: "వెనుకకు",
    skipCreate: "వదిలేయండి & ఖాతాను సృష్టించండి",
    selectSlot: "ట్రయల్ స్లాట్‌ను ఎంచుకోండి",
    step3Title: "దశ 3: టైమ్ స్లాట్‌ను ఎంచుకోండి",
    step3Desc: "మీకు కావలసిన రోజువారీ స్లాట్ సమయాన్ని ఎంచుకోండి (అంబర్ హైలైట్ = ఎంచుకోబడింది)",
    fetching: "యాక్టివ్ అకాడమీ గంటలను పొందుతోంది...",
    full: "పూర్తి",
    selected: "ఎంచుకోబడింది",
    unavailable: "అందుబాటులో లేదు",
    active: "యాక్టివ్",
    skipSlot: "స్లాట్ ఎంపికను వదిలేయండి",
    validateSum: "సారాంశాన్ని ధృవీకరించండి",
    step4Title: "దశ 4: సారాంశాన్ని సమీక్షించండి",
    step4Desc: "చివరి బుకింగ్‌కు ముందు వివరాలను నిర్ధారించండి",
    yourName: "పేరు",
    phoneReg: "ఫోన్",
    emailReg: "ఇమెయిల్",
    trainingMod: "ప్రోగ్రామ్",
    scheduledSlot: "షెడ్యూల్ చేయబడిన స్లాట్:",
    maxCap: "గరిష్ట సామర్థ్యం",
    receiptLedger: "🧾 ఫీజు సారాంశం",
    baseFee: "బేస్ ఫీజు",
    promoDed: "ప్రోమో తగ్గింపు",
    totalDue: "మొత్తం చెల్లించాల్సిన ఫీజు",
    secureProcess: "🔒 రిజిస్ట్రేషన్ శ్రీ గురు డ్రైవింగ్ అకాడమీ ద్వారా సురక్షితంగా ప్రాసెస్ చేయబడింది.",
    promoDesk: "ప్రోమో వోచర్ డెస్క్",
    deductionApp: "తగ్గింపు వర్తించబడింది",
    enterPromo: "ప్రోమో కోడ్ నమోదు చేయండి",
    apply: "వర్తించు",
    remove: "తొలగించు",
    availVouchers: "అందుబాటులో ఉన్న వోచర్లు:",
    submitBooking: "బుకింగ్ సమర్పించండి",
    confirming: "నిర్ధారిస్తోంది...",
    slotAcquired: "బుకింగ్ నిర్ధారించబడింది!",
    bookingConf: "బుకింగ్ నిర్ధారించబడింది!",
    trialVerified: "మీ ట్రయల్ స్లాట్ రిజిస్ట్రేషన్ శ్రీ గురు డాష్‌బోర్డ్ ద్వారా ధృవీకరించబడింది.",
    refId: "రిఫరెన్స్ ID:",
    viewDash: "డాష్‌బోర్డ్ చూడండి",
    dailyPolicyTitle: "📅 రోజువారీ పునరావృత విధానం",
    dailyPolicyDesc: "ఒక స్లాట్‌ను ఎంచుకోవడం ద్వారా కోర్సు యొక్క మొత్తం వ్యవధిలో ప్రతిరోజూ ఇదే ఖచ్చితమైన సమయానికి మీ రోజువారీ సీటు రిజర్వ్ చేయబడుతుంది.",
    summaryNote: "గమనిక: మీరు ఎంచుకున్న సమయం అంటే ప్రోగ్రామ్ యొక్క మొత్తం వ్యవధిలో ప్రతిరోజూ ఇదే ఖచ్చితమైన గంటకు రోజువారీ హాజరు కావాలి.",
    courseTitle: "డ్రైవింగ్ కోర్సు",
    licenseAddon: " + లైసెన్స్",
    days: "రోజులు",
    letsGetStarted: "మొదలు పెడదాం",
    emailSsoDesc: "మీ ఇమెయిల్ అందించండి లేదా Google ద్వారా ఒకే క్లిక్‌తో కొనసాగండి",
    continueWithGoogle: "Google తో కొనసాగండి",
    orRegisterManually: "లేదా మాన్యువల్‌గా నమోదు చేసుకోండి",
    nextBtn: "తరువాత",
    rosterContactDetails: "సంప్రదింపు వివరాలు",
    rosterContactDesc: "కొనసాగడానికి దయచేసి క్రింద మీ సంప్రదింపు వివరాలను నమోదు చేయండి",
    drivingTips: [
      {
        title: "సమాంతర పార్కింగ్ ఫార్ములా",
        desc: "మీ వెనుక బంపర్‌ను ప్రక్కనే ఉన్న కారు బంపర్‌తో సమలేఖనం చేయండి, స్టీరింగ్‌ను పూర్తిగా తిప్పండి మరియు 45-డిగ్రీల కోణంలో రివర్స్ చేయండి."
      },
      {
        title: "క్లచ్ ఘర్షణ జోన్",
        desc: "కొండపై ఆగిపోయిన తర్వాత కదిలేటప్పుడు, హ్యాండ్‌బ్రేక్ వదిలే ముందు కారు కొద్దిగా కంపించడాన్ని మీరు భావించే వరకు క్లచ్‌ను నెమ్మదిగా విడుదల చేయండి."
      },
      {
        title: "RTO ట్రాక్ '8' రూల్",
        desc: "'8' ఆకారపు ట్రాక్‌లో డ్రైవింగ్ చేస్తున్నప్పుడు, మీ స్టీరింగ్ వీల్‌ను 10 కిమీ/గం లోపు స్థిరంగా ఉంచండి మరియు సజావుగా నడపండి."
      },
      {
        title: "డిఫెన్సివ్ బ్రేకింగ్ రూల్",
        desc: "ఎల్లప్పుడూ రహదారిపై 12 సెకన్ల ముందు స్కాన్ చేయండి. చక్రాలు లాక్ అవ్వకుండా సజావుగా బ్రేక్ వేయడానికి ఇది మీకు తగినంత ప్రతిచర్య సమయాన్ని ఇస్తుంది."
      },
      {
        title: "ట్రాఫిక్ సైన్ ప్రాధాన్యత",
        desc: "గుర్తుంచుకోండి: స్టాప్ సంకేతాలు తెల్లటి గీత వెనుక పూర్తిగా ఆగిపోవాలని డిమాండ్ చేస్తాయి, కేవలం నెమ్మదిగా వెళ్లడం కాదు."
      }
    ],
    submitStages: [
      { label: "సురక్షితమైన టన్నెల్‌ను ఏర్పాటు చేస్తోంది", iconKey: "Lock" },
      { label: "విద్యార్థి ప్రొఫైల్‌ను సృష్టిస్తోంది", iconKey: "User" },
      { label: "అభ్యాస రోడ్‌మ్యాప్‌ను కేటాయిస్తోంది", iconKey: "BookOpen" },
      { label: "శాండ్‌బాక్స్ వాతావరణాన్ని సిద్ధం చేస్తోంది", iconKey: "Award" },
      { label: "బుకింగ్ నిర్ధారణను ఖరారు చేస్తోంది", iconKey: "CheckCircle" }
    ],
    deskBadge: "శ్రీ గురు బుకింగ్ డెస్క్",
    onlyNandyalTitle: "ఒకే 1 స్కూల్ — నంద్యాల",
    onlyNandyalAddr: "షాప్ నం. 27282-P2, అను హాస్పిటల్ దగ్గర, బొమ్మలసత్రం, కడప రోడ్, నంద్యాల, ఆంధ్రప్రదేశ్.",
    choosePlanLabel: "మీ ప్లాన్ ఎంచుకోండి",
    plan1Title: "కేవలం డ్రైవింగ్",
    plan1Desc: "రోడ్ డ్రైవింగ్ శిక్షణ మాత్రమే — స్టీరింగ్ కంట్రోల్, క్లచ్ బ్యాలెన్స్, సిటీ ట్రాఫిక్ & RTO ట్రాక్ ప్రాక్టీస్.",
    plan2Title: "డ్రైవింగ్ + లైసెన్స్ ప్రక్రియ",
    plan2Popular: "ప్రసిద్ధమైనది",
    plan2Desc: "డ్రైవింగ్‌తో పాటు LLR, పర్మనెంట్ లైసెన్స్ (DL) దరఖాస్తు, డాక్యుమెంటేషన్ & RTO పరీక్ష మద్దతు.",
    plan2Tags: ["LLR దరఖాస్తు", "DL దరఖాస్తు", "RTO డాక్యుమెంట్లు", "పరీక్ష సన్నద్ధత"],
    selectDurationLabel: "రోజులు ఎంచుకోండి",
    kmPerDayUnit: "కి.మీ/రోజు",
    kmTotalLabel: "కి.మీ మొత్తం",
    guideTitle: "కోర్సు ఎంపిక సూచన",
    guideItems: [
      { bold: "7 రోజుల రిఫ్రెషర్:", text: "బేసిక్స్ తెలిసిన వారికి త్వరిత సాధన." },
      { bold: "10 రోజుల బిల్డర్:", text: "ట్రాఫిక్‌లో నమ్మకం పెంచుకోవడానికి." },
      { bold: "15 రోజుల బిగినర్ (సిఫార్సు):", text: "మొదటి నుండి చక్కగా నేర్చుకోవడానికి ఉత్తమం." },
      { bold: "30 రోజుల మాస్టరీ:", text: "హైవే & పార్కింగ్ ఫోకస్‌తో నిదానంగా నేర్చుకోండి." }
    ],
    timeSlots: {
      MORNING: { title: "ఉదయం సెషన్", time: "6:00 AM - 12:00 PM", desc: "చల్లని వాతావరణం మరియు ప్రశాంతమైన రోడ్లు." },
      AFTERNOON: { title: "మధ్యాహ్నం సెషన్", time: "12:00 PM - 4:00 PM", desc: "మధ్యాహ్న సమయానికి అనుకూలమైనది." },
      EVENING: { title: "సాయంత్రం సెషన్", time: "4:00 PM - 7:00 PM", desc: "ఉద్యోగులు & విద్యార్థులకు ఉత్తమ సమయం." }
    },
    preferredBatchLabel: "ఎంచుకున్న బ్యాచ్:",
    sessionWord: "సెషన్",
    licenseAddonLine: "లైసెన్స్ ప్రక్రియ సహాయం",
    confirmSubtext: "మీ వివరాలు నమోదయ్యాయి. RTO మాక్ టెస్ట్‌ల కోసం స్టూడెంట్ పోర్టల్ తెరవండి లేదా ఆండ్రాయిడ్ యాప్ డౌన్‌లోడ్ చేయండి.",
    whatsappBtn: "WhatsApp ద్వారా నిర్ధారణ పంపండి",
    downloadApkBtn: "ఆండ్రాయిడ్ యాప్ డౌన్‌లోడ్"
  }
}


const getStageIcon = (key: string) => {
  switch (key) {
    case 'Lock': return Lock
    case 'User': return User
    case 'BookOpen': return BookOpen
    case 'Award': return Award
    case 'CheckCircle': return CheckCircle
    default: return Info
  }
}

export default function PublicBookingSystem() {
  const [step, setStep] = useState(1)
  const [submitStage, setSubmitStage] = useState(0)
  const [activeTipIndex, setActiveTipIndex] = useState(0)

  // Step 1: Personal details
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [step1SubPhase, setStep1SubPhase] = useState<'EMAIL' | 'DETAILS'>('EMAIL')
  const [password] = useState('')
  const [autoFilled, setAutoFilled] = useState(false)

  // Real-time inline validations
  const [errors, setErrors] = useState({ name: '', phone: '', email: '' })

  const { data: session } = useSession()

  // Auto-fill from active Google/OAuth session
  useEffect(() => {
    if (session?.user && !autoFilled) {
      if ((session.user as { role?: string }).role === 'STUDENT') {
        if (session.user.email) setEmail(session.user.email)
        if (session.user.name) setName(session.user.name)
        setStep1SubPhase('DETAILS')
      }
      setAutoFilled(true)
    }
  }, [session, autoFilled])

  // Step 2: Duration selection + license add-on
  const [selectedType] = useState('course-driving')
  const [selectedDuration, setSelectedDuration] = useState<7 | 10 | 15 | 30>(7)
  const [includeLicense, setIncludeLicense] = useState(false)

  // Step 3: Preferred time slot selection (replacing slots grid)
  const [preferredTime, setPreferredTime] = useState<'MORNING' | 'AFTERNOON' | 'EVENING'>('MORNING')

  // Step 4: Submission Success overlay
  const [bookingResult, setBookingResult] = useState<{ ref: string; msg: string } | null>(null)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Dynamic Data & Languages
  const { language } = useLanguageStore()
  const activeLang = language.toUpperCase() as keyof typeof BOOKING_DICT
  const t = BOOKING_DICT[activeLang] || BOOKING_DICT.EN
  const DRIVING_TIPS = t.drivingTips || []
  const SUBMIT_STAGES = t.submitStages || []

  const [offers, setOffers] = useState<Offer[]>([])
  const [promoCodeInput, setPromoCodeInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<Offer | null>(null)
  const [promoError, setPromoError] = useState('')

  const BASE_DRIVING_PRICE = 3500
  const LICENSE_ADDON_PRICE = 1500
  const courseTitle = `${t.courseTitle || 'Driving Course'} (${selectedDuration} ${t.days || 'Days'})${includeLicense ? (t.licenseAddon || ' + License') : ''}`

  const basePrice = BASE_DRIVING_PRICE + (includeLicense ? LICENSE_ADDON_PRICE : 0)
  const discountPercent = appliedPromo ? appliedPromo.discountPercent : 0
  const discountAmount = basePrice * (discountPercent / 100)
  const grandTotal = basePrice - discountAmount

  // Load offers on mount
  useEffect(() => {

    // Fetch offers
    fetch('/api/public/offers')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setOffers(data)
        }
      })
      .catch(e => {
        console.error('Failed to fetch offers:', e)
      })

    // Parse ?promo= query param
    const searchParams = new URLSearchParams(window.location.search)
    const promo = searchParams.get('promo')
    if (promo) {
      setPromoCodeInput(promo.toUpperCase())
    }
  }, [])

  const handleApplyPromo = React.useCallback((code: string) => {
    const searchCode = code.trim().toUpperCase()
    if (!searchCode) {
      setAppliedPromo(null)
      setPromoError('')
      return
    }

    const matched = offers.find(o => o.promoCode.toUpperCase() === searchCode && o.active)
    if (matched) {
      setAppliedPromo(matched)
      setPromoError('')
    } else {
      setAppliedPromo(null)
      setPromoError('Invalid or expired coupon code')
    }
  }, [offers])

  // Auto-apply promo code once offers are loaded
  useEffect(() => {
    if (offers.length > 0 && promoCodeInput) {
      handleApplyPromo(promoCodeInput)
    }
  }, [offers, promoCodeInput, handleApplyPromo])



  // Inline Validators (Triggered on keystroke)
  const validateField = (field: 'name' | 'phone' | 'email', value: string) => {
    let err = ''
    if (field === 'name') {
      if (!value.trim()) err = 'Name is mandatory'
      else if (value.length < 3) err = 'Name must be at least 3 letters'
    } else if (field === 'phone') {
      const indianPhoneRegex = /^[6-9]\d{9}$/
      if (!value) err = 'Phone number is mandatory'
      else if (!indianPhoneRegex.test(value)) err = 'Phone must be a valid 10-digit Indian number (starts with 6-9)'
    } else if (field === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!value) err = 'Email is mandatory'
      else if (!emailRegex.test(value)) err = 'Enter a valid email address'
    }
    setErrors(prev => ({ ...prev, [field]: err }))
    return err === ''
  }

  const handleBookingSubmit = async () => {
    setSubmitting(true)
    setSubmitStage(1)

    try {
      const res = await fetch('/api/public/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          trainingType: selectedType,
          duration: selectedDuration,
          includeLicense,
          preferredTime,
          password,
          promoCode: appliedPromo?.promoCode
        })
      })

      setSubmitStage(4)

      if (res.ok) {
        const data = await res.json()
        setBookingResult({
          ref: data.bookingRef,
          msg: data.message
        })
        
        // Auto-login the user in the background so they can go directly to the dashboard
        try {
          await signIn('credentials', {
            redirect: false,
            email,
            password: password || 'sriguru123'
          })
        } catch (authErr) {
          console.error("Background auto-login failed:", authErr)
        }

        // Open WhatsApp to notify admin with booking details
        if (data.whatsappUrl) {
          setWhatsappUrl(data.whatsappUrl)
          window.open(data.whatsappUrl, '_blank', 'noopener,noreferrer')
        }

        setStep(5) // Move to full page success display state
      } else {
        const errData = await res.json().catch(() => ({}))
        const errMsg = errData?.error || "An unexpected error occurred during submission."
        toast.error(errMsg)
      }
    } catch (e) {
      console.error(e)
      toast.error("Failed to connect to the server. Please check your internet connection.")
    } finally {
      setSubmitting(false)
    }
  }

  const stepLabels =
    activeLang === 'HI'
      ? ['विवरण', 'प्लान और दिन', 'समय', 'पुष्टि']
      : activeLang === 'TE'
      ? ['వివరాలు', 'ప్లాన్ & రోజులు', 'సమయం', 'నిర్ధారణ']
      : ['Details', 'Plan & Days', 'Timing', 'Confirm']

  return (
    <div className="min-h-screen bg-void text-text-1 font-body pt-24 pb-24 px-4 sm:px-6 relative flex flex-col items-center">
      <div className="max-w-4xl w-full flex flex-col gap-6 relative z-10">
        {/* Title & Nandyal Notice */}
        <header className="text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            {t.deskBadge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-1 font-display tracking-tight mt-3">
            {t.scheduleTrial}
          </h1>
          <p className="text-sm sm:text-base text-text-2 mt-2 max-w-lg mx-auto">
            {t.reviewCal}
          </p>

          <div className="mt-5 inline-flex flex-col sm:flex-row items-center gap-2.5 bg-surface border border-border rounded-2xl px-4 py-3 text-left max-w-xl mx-auto shadow-flagship">
            <Info className="w-5 h-5 text-accent shrink-0" />
            <div>
              <p className="text-xs font-bold text-accent uppercase tracking-wide">{t.onlyNandyalTitle}</p>
              <p className="text-xs sm:text-sm text-text-2 leading-relaxed mt-0.5">
                {t.onlyNandyalAddr}
              </p>
            </div>
          </div>
        </header>

        {/* Clean 4-Step Segmented Progress Indicator */}
        {step < 5 && (
          <nav aria-label="Booking progress" className="grid grid-cols-4 gap-2 sm:gap-3 max-w-2xl mx-auto w-full">
            {[1, 2, 3, 4].map((num, idx) => {
              const isActive = step === num
              const isCompleted = step > num
              return (
                <div
                  key={num}
                  className={`flex items-center gap-2 px-2.5 sm:px-3.5 py-2.5 rounded-2xl border transition-all duration-200 ${
                    isCompleted
                      ? 'bg-success/10 border-success/30 text-success'
                      : isActive
                      ? 'bg-surface border-primary text-primary shadow-flagship'
                      : 'bg-surface/60 border-border text-text-3'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                      isCompleted
                        ? 'bg-success text-white'
                        : isActive
                        ? 'bg-primary text-white'
                        : 'bg-surface-2 text-text-3'
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : num}
                  </span>
                  <span className="text-xs font-semibold truncate hidden sm:inline">{stepLabels[idx]}</span>
                </div>
              )
            })}
          </nav>
        )}

        {/* Flagship Multi-Step Card */}
        <div className="bg-surface border border-border rounded-3xl p-6 sm:p-10 shadow-flagship relative min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {submitting ? (
              <motion.div
                key="submitting-loader"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center text-center py-6 gap-6 max-w-md mx-auto my-auto w-full"
              >
                <div className="relative w-14 h-14">
                  <span className="absolute inset-0 rounded-full border-4 border-primary/20"></span>
                  <span className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin"></span>
                </div>

                <div className="flex flex-col gap-2 w-full">
                  <span className="text-xs font-semibold text-primary">Confirming Your Batch</span>
                  <h3 className="text-xl font-bold text-text-1 font-display">
                    Preparing Student Profile
                  </h3>

                  <div className="w-full bg-surface-2 rounded-full h-2 overflow-hidden border border-border mt-2">
                    <motion.div
                      className="bg-primary h-full rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${(submitStage + 1) * 20}%` }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono tabular-nums text-text-3 mt-1">
                    <span>Processing</span>
                    <span>{Math.min((submitStage + 1) * 20, 100)}%</span>
                  </div>
                </div>

                <div className="w-full bg-void border border-border rounded-2xl p-4 flex flex-col gap-3 text-left">
                  {SUBMIT_STAGES.map((s, index) => {
                    const isCompleted = submitStage > index
                    const isActive = submitStage === index
                    const Icon = getStageIcon(s.iconKey)

                    return (
                      <div key={index} className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                            isCompleted
                              ? 'bg-success/15 border-success text-success'
                              : isActive
                              ? 'bg-primary/15 border-primary text-primary'
                              : 'bg-surface border-border text-text-3 opacity-60'
                          }`}
                        >
                          {isCompleted ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                        </div>
                        <span
                          className={`text-xs font-medium ${
                            isCompleted
                              ? 'text-success line-through'
                              : isActive
                              ? 'text-text-1 font-semibold'
                              : 'text-text-3'
                          }`}
                        >
                          {s.label}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {DRIVING_TIPS.length > 0 && (
                  <div className="w-full bg-void border border-border rounded-2xl p-4 flex flex-col gap-2 text-left">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <span className="text-xs font-semibold text-accent">Driving Tip</span>
                      <button
                        type="button"
                        onClick={() => setActiveTipIndex((prev) => (prev + 1) % DRIVING_TIPS.length)}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        Next Tip →
                      </button>
                    </div>
                    <p className="text-sm font-bold text-text-1 font-display mt-0.5">
                      {DRIVING_TIPS[activeTipIndex].title}
                    </p>
                    <p className="text-xs sm:text-sm text-text-2 leading-relaxed">
                      {DRIVING_TIPS[activeTipIndex].desc}
                    </p>
                  </div>
                )}
              </motion.div>
            ) : (
              <>
                {/* STEP 1: PERSONAL DETAILS */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6 text-left"
                  >
                    {step1SubPhase === 'EMAIL' ? (
                      <>
                        <div>
                          <h2 className="text-xl sm:text-2xl font-bold text-text-1 font-display">{t.letsGetStarted}</h2>
                          <p className="text-sm text-text-2 mt-1">{t.emailSsoDesc}</p>
                        </div>

                        <div className="flex flex-col gap-5">
                          <button
                            type="button"
                            onClick={() => signIn('google')}
                            className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-void border border-border hover:border-primary/50 rounded-xl font-semibold text-sm text-text-1 hover:bg-surface-2 active:scale-[0.98] transition-all duration-200"
                          >
                            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                            </svg>
                            <span>{t.continueWithGoogle}</span>
                          </button>

                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-border" />
                            <span className="text-xs font-medium text-text-3">{t.orRegisterManually}</span>
                            <div className="flex-1 h-px bg-border" />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="booking-email" className="text-xs font-semibold text-text-2">{t.emailAddr}</label>
                            <div className="relative">
                              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-3" />
                              <input
                                id="booking-email"
                                type="email"
                                placeholder="ramesh@gmail.com"
                                value={email}
                                onChange={(e) => {
                                  setEmail(e.target.value)
                                  validateField('email', e.target.value)
                                }}
                                className="w-full bg-void border border-border focus:border-primary pl-10 pr-4 py-3 rounded-xl text-sm text-text-1 placeholder:text-text-3 transition-colors outline-none"
                              />
                            </div>
                            {errors.email && <span className="text-xs text-danger font-semibold mt-1">{errors.email}</span>}
                          </div>
                        </div>

                        <div className="flex justify-end border-t border-border mt-6 pt-5">
                          <button
                            type="button"
                            onClick={() => {
                              if (validateField('email', email)) {
                                setStep1SubPhase('DETAILS')
                              }
                            }}
                            className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all duration-200 active:scale-[0.98]"
                          >
                            <span>{t.nextBtn}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h2 className="text-xl sm:text-2xl font-bold text-text-1 font-display">{t.rosterContactDetails}</h2>
                          <p className="text-sm text-text-2 mt-1">{t.rosterContactDesc}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="booking-name" className="text-xs font-semibold text-text-2">{t.fullName}</label>
                            <div className="relative">
                              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-3" />
                              <input
                                id="booking-name"
                                type="text"
                                placeholder="Ramesh Kumar"
                                value={name}
                                onChange={(e) => {
                                  setName(e.target.value)
                                  validateField('name', e.target.value)
                                }}
                                className="w-full bg-void border border-border focus:border-primary pl-10 pr-4 py-3 rounded-xl text-sm text-text-1 placeholder:text-text-3 transition-colors outline-none"
                              />
                            </div>
                            {errors.name && <span className="text-xs text-danger font-semibold mt-1">{errors.name}</span>}
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="booking-phone" className="text-xs font-semibold text-text-2">{t.indianContact}</label>
                            <div className="relative">
                              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-3" />
                              <input
                                id="booking-phone"
                                type="tel"
                                placeholder="9876543210"
                                value={phone}
                                onChange={(e) => {
                                  setPhone(e.target.value)
                                  validateField('phone', e.target.value)
                                }}
                                className="w-full bg-void border border-border focus:border-primary pl-10 pr-4 py-3 rounded-xl text-sm text-text-1 placeholder:text-text-3 transition-colors outline-none"
                              />
                            </div>
                            {errors.phone && <span className="text-xs text-danger font-semibold mt-1">{errors.phone}</span>}
                          </div>
                        </div>

                        <div className="flex justify-between border-t border-border mt-6 pt-5">
                          <button
                            type="button"
                            onClick={() => setStep1SubPhase('EMAIL')}
                            className="px-5 py-3 bg-surface-2 border border-border text-text-2 hover:text-text-1 font-semibold text-sm rounded-xl flex items-center gap-1.5 transition-colors"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            <span>{t.back}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const isNameValid = validateField('name', name)
                              const isPhoneValid = validateField('phone', phone)
                              if (isNameValid && isPhoneValid) {
                                setStep(2)
                              }
                            }}
                            className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all duration-200 active:scale-[0.98]"
                          >
                            <span>{t.selectProgram}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {/* STEP 2: PLAN SELECTION + DURATION */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6 text-left"
                  >
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-text-1 font-display">{t.step2Title}</h2>
                      <p className="text-sm text-text-2 mt-1">{t.step2Desc}</p>
                    </div>

                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-semibold text-text-2 uppercase tracking-wide">{t.choosePlanLabel}</span>

                      <button
                        type="button"
                        onClick={() => setIncludeLicense(false)}
                        className={`relative p-5 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex items-start gap-4 ${
                          !includeLicense
                            ? 'bg-primary/5 border-primary shadow-sm'
                            : 'bg-void border-border hover:border-primary/40'
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          !includeLicense ? 'bg-primary/15 text-primary' : 'bg-surface text-text-3 border border-border'
                        }`}>
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0 pr-6">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="text-base font-bold text-text-1">{t.plan1Title}</span>
                            <span className="px-3 py-1 rounded-full bg-surface-2 text-text-1 font-mono tabular-nums text-sm font-bold border border-border">
                              ₹3,500
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-text-2 mt-1.5 leading-relaxed">
                            {t.plan1Desc}
                          </p>
                        </div>
                        {!includeLicense && (
                          <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setIncludeLicense(true)}
                        className={`relative p-5 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex items-start gap-4 ${
                          includeLicense
                            ? 'bg-primary/5 border-primary shadow-sm'
                            : 'bg-void border-border hover:border-primary/40'
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          includeLicense ? 'bg-accent/15 text-accent' : 'bg-surface text-text-3 border border-border'
                        }`}>
                          <Award className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0 pr-6">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2">
                              <span className="text-base font-bold text-text-1">{t.plan2Title}</span>
                              <span className="px-2 py-0.5 rounded-full bg-accent/15 text-accent text-[11px] font-bold">
                                {t.plan2Popular}
                              </span>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-accent/15 text-accent font-mono tabular-nums text-sm font-bold">
                              ₹5,000
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-text-2 mt-1.5 leading-relaxed">
                            {t.plan2Desc}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {t.plan2Tags.map((tag) => (
                              <span key={tag} className="px-2.5 py-0.5 rounded-lg bg-surface-2 text-text-2 text-xs font-medium border border-border">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        {includeLicense && (
                          <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-semibold text-text-2 uppercase tracking-wide">{t.selectDurationLabel}</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {([
                          { days: 7, kmPerDay: 22 },
                          { days: 10, kmPerDay: 15 },
                          { days: 15, kmPerDay: 10 },
                          { days: 30, kmPerDay: 5 }
                        ] as const).map(({ days, kmPerDay }) => {
                          const isActive = selectedDuration === days
                          const totalKm = days * kmPerDay
                          return (
                            <button
                              key={days}
                              type="button"
                              onClick={() => setSelectedDuration(days)}
                              className={`flex flex-col items-center justify-center py-4 px-3 rounded-2xl border cursor-pointer transition-all duration-200 gap-1 active:scale-[0.98] ${
                                isActive
                                  ? 'bg-primary/10 border-primary shadow-sm'
                                  : 'bg-void border-border hover:border-primary/40'
                              }`}
                            >
                              <span className={`text-2xl font-bold font-display tabular-nums ${isActive ? 'text-primary' : 'text-text-1'}`}>
                                {days}
                              </span>
                              <span className={`text-xs font-semibold ${isActive ? 'text-primary' : 'text-text-3'}`}>{t.days}</span>
                              <div className="w-full border-t border-border my-1.5" />
                              <span className={`text-sm font-bold font-mono tabular-nums ${isActive ? 'text-primary' : 'text-text-2'}`}>
                                {kmPerDay} {t.kmPerDayUnit}
                              </span>
                              <span className="text-xs text-text-3">({totalKm} {t.kmTotalLabel})</span>
                            </button>
                          )
                        })}
                      </div>

                      <div className="mt-2 bg-void border border-border p-4 sm:p-5 rounded-2xl flex flex-col gap-2.5 text-sm text-text-2">
                        <span className="text-xs font-bold text-primary uppercase tracking-wide">{t.guideTitle}</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                          {t.guideItems.map((item) => (
                            <div key={item.bold}>
                              <strong className="text-text-1">{item.bold}</strong> {item.text}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between border-t border-border pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-5 py-3 bg-surface-2 border border-border text-text-2 hover:text-text-1 font-semibold text-sm rounded-xl flex items-center gap-1.5"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>{t.back}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
                      >
                        <span>{t.selectSlot}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: PREFERRED TIME SLOT */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6 text-left"
                  >
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-text-1 font-display">{t.step3Title}</h2>
                      <p className="text-sm text-text-2 mt-1">{t.step3Desc}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {([
                        { id: 'MORNING', Icon: Sun },
                        { id: 'AFTERNOON', Icon: Clock },
                        { id: 'EVENING', Icon: Moon }
                      ] as const).map(({ id, Icon }) => {
                        const slotInfo = t.timeSlots[id]
                        const isActive = preferredTime === id
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPreferredTime(id)}
                            className={`relative p-6 rounded-2xl border text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 active:scale-[0.98] ${
                              isActive
                                ? 'bg-primary/10 border-primary shadow-sm'
                                : 'bg-void border-border hover:border-primary/40'
                            }`}
                          >
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                              isActive ? 'bg-primary text-white' : 'bg-surface text-text-3 border border-border'
                            }`}>
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <span className="text-base font-bold text-text-1 font-display block">{slotInfo.title}</span>
                              <p className="text-xs font-mono text-primary font-semibold mt-1">{slotInfo.time}</p>
                              <p className="text-xs text-text-2 mt-2 leading-relaxed">{slotInfo.desc}</p>
                            </div>
                            {isActive && (
                              <div className="absolute top-3.5 right-3.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex justify-between border-t border-border pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-5 py-3 bg-surface-2 border border-border text-text-2 hover:text-text-1 font-semibold text-sm rounded-xl flex items-center gap-1.5"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>{t.back}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
                      >
                        <span>{t.validateSum}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: CONFIRM SUMMARY */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6 text-left"
                  >
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-text-1 font-display">{t.step4Title}</h2>
                      <p className="text-sm text-text-2 mt-1">{t.step4Desc}</p>
                    </div>

                    <div className="bg-void border border-border p-5 sm:p-6 rounded-2xl flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="flex flex-col gap-0.5 border-b border-border pb-3">
                          <span className="text-xs text-text-3 font-medium">{t.yourName}</span>
                          <span className="text-text-1 font-semibold">{name}</span>
                        </div>
                        <div className="flex flex-col gap-0.5 border-b border-border pb-3">
                          <span className="text-xs text-text-3 font-medium">{t.phoneReg}</span>
                          <span className="text-text-1 font-semibold font-mono tabular-nums">{phone}</span>
                        </div>
                        <div className="flex flex-col gap-0.5 border-b border-border pb-3">
                          <span className="text-xs text-text-3 font-medium">{t.emailReg}</span>
                          <span className="text-text-1 font-semibold break-all">{email}</span>
                        </div>
                        <div className="flex flex-col gap-0.5 border-b border-border pb-3">
                          <span className="text-xs text-text-3 font-medium">{t.trainingMod}</span>
                          <span className="text-primary font-bold">{courseTitle}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 p-4 rounded-xl text-sm text-text-1">
                        <Clock className="w-5 h-5 text-primary shrink-0" />
                        <div>
                          <span className="text-text-2">{t.preferredBatchLabel} </span>
                          <strong className="font-semibold">{t.timeSlots[preferredTime].title}</strong>
                        </div>
                      </div>

                      <div className="border-t border-border pt-4 flex flex-col gap-2.5 text-sm">
                        <span className="text-xs font-semibold text-text-3 uppercase tracking-wide">
                          {t.receiptLedger}
                        </span>
                        <div className="flex justify-between items-center text-text-2">
                          <span>{t.courseTitle} ({selectedDuration} {t.days})</span>
                          <span className="font-mono tabular-nums font-semibold text-text-1">₹3,500</span>
                        </div>
                        {includeLicense && (
                          <div className="flex justify-between items-center text-text-2">
                            <span>{t.licenseAddonLine}</span>
                            <span className="font-mono tabular-nums font-semibold text-text-1">+₹1,500</span>
                          </div>
                        )}
                        {appliedPromo && (
                          <div className="flex justify-between items-center text-success font-medium">
                            <span>{t.promoDed} ({appliedPromo.promoCode})</span>
                            <span className="font-mono tabular-nums font-bold">-₹{discountAmount.toFixed(0)}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-center font-bold border-t border-border pt-3 text-base">
                          <span className="text-text-1">{t.totalDue}</span>
                          <span className="text-primary font-mono tabular-nums text-xl">₹{grandTotal.toFixed(0)}</span>
                        </div>
                      </div>

                      <div className="text-xs text-text-3 text-center">
                        {t.secureProcess}
                      </div>
                    </div>

                    {/* Promo Voucher Box */}
                    <div className="border border-border bg-void p-5 rounded-2xl flex flex-col gap-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-text-2 flex items-center gap-1.5">
                          <Zap className="w-4 h-4 text-accent" />
                          {t.promoDesk}
                        </span>
                        {appliedPromo && (
                          <span className="text-xs bg-success/15 text-success px-2.5 py-0.5 rounded-full font-semibold">
                            {t.deductionApp}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder={t.enterPromo}
                          value={promoCodeInput}
                          onChange={(e) => {
                            setPromoCodeInput(e.target.value.toUpperCase())
                            setPromoError('')
                          }}
                          className="flex-1 bg-surface border border-border focus:border-primary px-3.5 py-2.5 rounded-xl text-sm font-mono text-text-1 placeholder:text-text-3 uppercase outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleApplyPromo(promoCodeInput)}
                          className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl shrink-0"
                        >
                          {t.apply}
                        </button>
                      </div>

                      {promoError && <span className="text-xs text-danger font-semibold">{promoError}</span>}
                      {appliedPromo && (
                        <div className="flex items-center justify-between bg-success/10 border border-success/30 px-3.5 py-2.5 rounded-xl text-xs text-success font-semibold">
                          <span>CODE: {appliedPromo.promoCode} (-{appliedPromo.discountPercent}%)</span>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedPromo(null)
                              setPromoCodeInput('')
                            }}
                            className="text-danger hover:underline"
                          >
                            {t.remove}
                          </button>
                        </div>
                      )}

                      {offers.length > 0 && (
                        <div className="flex flex-col gap-2 pt-2 border-t border-border">
                          <span className="text-xs text-text-3 font-medium">{t.availVouchers}</span>
                          <div className="flex flex-wrap gap-2">
                            {offers.map((offer) => {
                              const isApplied = appliedPromo?.id === offer.id
                              return (
                                <button
                                  key={offer.id}
                                  type="button"
                                  onClick={() => {
                                    setPromoCodeInput(offer.promoCode)
                                    handleApplyPromo(offer.promoCode)
                                  }}
                                  className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold transition-colors ${
                                    isApplied
                                      ? 'bg-success/15 border-success text-success'
                                      : 'bg-surface border-border text-text-2 hover:text-text-1'
                                  }`}
                                >
                                  {offer.promoCode} (-{offer.discountPercent}%)
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between border-t border-border pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-5 py-3 bg-surface-2 border border-border text-text-2 hover:text-text-1 font-semibold text-sm rounded-xl flex items-center gap-1.5"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>{t.back}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleBookingSubmit}
                        disabled={submitting}
                        className="px-7 py-3 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] disabled:opacity-50"
                      >
                        <span>{submitting ? t.confirming : t.submitBooking}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: SUCCESS */}
                {step === 5 && bookingResult && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-8 gap-6 max-w-lg mx-auto"
                  >
                    <div className="w-20 h-20 rounded-full bg-success/15 border border-success/30 flex items-center justify-center text-success">
                      <CheckCircle className="w-10 h-10" />
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-success uppercase tracking-wider">{t.slotAcquired}</span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-text-1 font-display mt-1">
                        {t.bookingConf}
                      </h2>
                      <p className="text-sm text-text-2 leading-relaxed mt-2">
                        {t.confirmSubtext}
                      </p>
                    </div>

                    {whatsappUrl && (
                      <button
                        type="button"
                        onClick={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')}
                        className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors"
                      >
                        {t.whatsappBtn}
                      </button>
                    )}

                    <div className="w-full bg-void border border-border p-4 rounded-2xl flex justify-between items-center text-sm font-mono">
                      <span className="text-text-3">{t.refId}</span>
                      <span className="text-primary font-bold">{bookingResult.ref}</span>
                    </div>

                    <div className="w-full flex flex-col sm:flex-row gap-3">
                      <a
                        href="/student/dashboard"
                        className="flex-1 px-5 py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>{t.viewDash}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>

                      <a
                        href="/downloads/sriguru-rto-app.apk"
                        download="sriguru-rto-app.apk"
                        className="flex-1 px-5 py-3.5 bg-surface-2 hover:bg-border/60 border border-border text-text-1 font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>{t.downloadApkBtn}</span>
                        <Download className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

