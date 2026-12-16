"use client"

import React from 'react'
import Link from 'next/link'
import { ShieldCheck, ArrowLeft, Lock, Database, Smartphone, Mail, Phone, MapPin, Trash2 } from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { LanguageToggle } from '@/components/shared/LanguageToggle'

const PRIVACY_DICT = {
  EN: {
    backHome: 'Back to Home',
    badge: 'Legal & Student Data Protection',
    title: 'Privacy Policy',
    updated: 'Last Updated: December 2026',
    intro:
      'Sri Guru Driving School ("we", "our", "us") respects your privacy. This policy explains clearly what information we collect across our website and Android RTO Companion App, how we protect it, and your rights.',
    sections: [
      {
        icon: 'database',
        title: '1. Information We Collect',
        points: [
          'Lesson Booking & Enrollment Details: Name, phone number, email address, preferred training batch, and course plan when you book a lesson or register at our Nandyal school.',
          'Student Account & Sign-In: When you sign in with email/password or Google Sign-In, we store your name, email address, optional profile picture, and training progress (attendance, mock exam scores, XP, and earned badges).',
          'Guest Study Mode: Browsing road signs, flashcards, driving simulators, and quick quizzes without signing in does not require personal registration.'
        ]
      },
      {
        icon: 'lock',
        title: '2. How We Use Your Data',
        points: [
          'To schedule dual-control practical driving classes and notify you about test dates or trainer feedback.',
          'To help you prepare for Indian RTO Learner (LLR) and Driving License (DL) exams and generate your Course Completion Certificate.',
          'We never sell, rent, or trade your personal details or phone number to advertisers or unrelated third parties.'
        ]
      },
      {
        icon: 'phone',
        title: '3. Device Storage & Android App Permissions',
        points: [
          'Our website and Android App store your chosen theme (Light/Dark) and preferred language (English, Hindi, Telugu) locally on your device for instant loading.',
          'If you sign in with Google on Android, Google Sign-In securely verifies your identity token before creating your authenticated session over HTTPS.',
          'Optional profile photo uploads are used only inside your student profile and certificate view.'
        ]
      },
      {
        icon: 'trash',
        title: '4. Data Security, Retention & Deletion Rights',
        points: [
          'All communication between your browser or Android app and our servers uses encrypted HTTPS.',
          'You can request a copy, correction, or complete deletion of your account and booking data at any time by contacting our office.',
          'Requests are processed within 7 working days after identity verification.'
        ]
      }
    ],
    contactTitle: 'Questions or Data Deletion Requests',
    contactDesc: 'Reach Sri Guru Driving School directly to update or remove your student records:',
    address: 'Shop No. 27282-P2, Near Anu Hospital, Bommalasatram, Kadapa Road, Nandyal, AP 518501'
  },
  HI: {
    backHome: 'होम पर वापस जाएं',
    badge: 'गोपनीयता एवं छात्र डेटा सुरक्षा',
    title: 'गोपनीयता नीति (Privacy Policy)',
    updated: 'अंतिम अपडेट: दिसंबर 2026',
    intro:
      'श्री गुरु ड्राइविंग स्कूल ("हम") आपकी गोपनीयता का सम्मान करता है। यह नीति बताती है कि हमारी वेबसाइट और एंड्रॉइड RTO ऐप में कौन-सा डेटा लिया जाता है, उसका उपयोग कैसे होता है, और आपके अधिकार क्या हैं।',
    sections: [
      {
        icon: 'database',
        title: '1. हम कौन-सी जानकारी एकत्र करते हैं',
        points: [
          'बुकिंग व एडमिशन विवरण: जब आप ड्राइविंग क्लास बुक करते हैं, तो आपका नाम, फोन नंबर, ईमेल और पसंदीदा बैच समय सुरक्षित किया जाता है।',
          'छात्र खाता व लॉगिन: ईमेल या Google साइन-इन करने पर आपका नाम, ईमेल, प्रोफाइल फोटो (वैकल्पिक) और अभ्यास प्रगति (अटेंडेंस, RTO मॉक टेस्ट स्कोर, XP व बैज) सेव रहती है।',
          'बिना लॉगिन अभ्यास: सड़क संकेत, फ्लैशकार्ड, ड्राइविंग सिम्युलेटर और डेमो क्विज़ का उपयोग बिना खाता बनाए भी किया जा सकता है।'
        ]
      },
      {
        icon: 'lock',
        title: '2. डेटा का उपयोग कैसे होता है',
        points: [
          'आपकी प्रैक्टिकल ड्राइविंग क्लासेस, समय-सारणी और RTO टेस्ट से जुड़ी सूचना देने के लिए।',
          'LLR / DL परीक्षा तैयारी ट्रैक करने और कोर्स पूरा होने पर प्रमाणपत्र तैयार करने के लिए।',
          'हम आपका मोबाइल नंबर या व्यक्तिगत डेटा किसी विज्ञापन कंपनी या तीसरे पक्ष को कभी नहीं बेचते।'
        ]
      },
      {
        icon: 'phone',
        title: '3. डिवाइस स्टोरेज और एंड्रॉइड ऐप अनुमतियाँ',
        points: [
          'आपकी चुनी हुई भाषा (हिंदी/अंग्रेज़ी/तेलुगु) और थीम (Light/Dark) तेज लोडिंग के लिए आपके डिवाइस में सेव रहती है।',
          'एंड्रॉइड ऐप में Google साइन-इन केवल HTTPS एन्क्रिप्टेड टोकन सत्यापन द्वारा सुरक्षित लॉगिन के लिए उपयोग होता है।'
        ]
      },
      {
        icon: 'trash',
        title: '4. सुरक्षा और डेटा हटाने का अधिकार',
        points: [
          'सभी डेटा ट्रांसफर HTTPS एन्क्रिप्शन द्वारा सुरक्षित रहते हैं।',
          'आप कभी भी हमारे स्कूल ईमेल या फोन नंबर पर संपर्क करके अपने खाते या बुकिंग डेटा को सुधारने या स्थायी रूप से हटाने का अनुरोध कर सकते हैं।'
        ]
      }
    ],
    contactTitle: 'संपर्क और डेटा हटाने का अनुरोध',
    contactDesc: 'अपना छात्र डेटा अपडेट करने या हटवाने के लिए श्री गुरु ड्राइविंग स्कूल से संपर्क करें:',
    address: 'दुकान नं. 27282-P2, अनु हॉस्पिटल के पास, बोम्मलसत्रम, कडपा रोड, नंद्याल, आंध्र प्रदेश 518501'
  },
  TE: {
    backHome: 'హోమ్‌కు తిరిగి వెళ్ళండి',
    badge: 'గోప్యత & విద్యార్థి డేటా భద్రత',
    title: 'గోప్యతా విధానం (Privacy Policy)',
    updated: 'చివరి అప్‌డేట్: డిసెంబర్ 2026',
    intro:
      'శ్రీ గురు డ్రైవింగ్ స్కూల్ ("మేము") మీ గోప్యతను గౌరవిస్తుంది. మా వెబ్‌సైట్ మరియు Android RTO యాప్‌లో ఏ సమాచారం సేకరించబడుతుందో, దానిని ఎలా భద్రపరుస్తామో ఈ విధానం వివరిస్తుంది.',
    sections: [
      {
        icon: 'database',
        title: '1. మేము సేకరించే సమాచారం',
        points: [
          'బుకింగ్ & నమోదు వివరాలు: మీరు క్లాస్ బుక్ చేసినప్పుడు మీ పేరు, ఫోన్ నంబర్, ఇమెయిల్ మరియు ఎంచుకున్న బ్యాచ్ సమయం నమోదు చేయబడతాయి.',
          'విద్యార్థి ఖాతా & లాగిన్: ఇమెయిల్ లేదా Google Sign-In ద్వారా లాగిన్ అయినప్పుడు మీ పేరు, ఇమెయిల్, ప్రొఫైల్ ఫోటో (ఐచ్ఛికం) మరియు అభ్యాస పురోగతి (హాజరు, RTO మాక్ టెస్ట్ స్కోర్లు, XP, బ్యాడ్జ్‌లు) సేవ్ అవుతాయి.',
          'లాగిన్ లేని అభ్యాసం: రోడ్ సైన్లు, ఫ్లాష్‌కార్డులు మరియు డ్రైవింగ్ సిమ్యులేటర్లను లాగిన్ లేకుండానే ఉచితంగా ఉపయోగించవచ్చు.'
        ]
      },
      {
        icon: 'lock',
        title: '2. మీ డేటాను మేము ఎలా ఉపయోగిస్తాము',
        points: [
          'మీ డ్రైవింగ్ క్లాసుల షెడ్యూల్, టెస్ట్ తేదీలు మరియు శిక్షకుల సూచనలను తెలియజేయడానికి.',
          'RTO LLR/DL పరీక్ష సిద్ధతను ట్రాక్ చేసి కోర్సు పూర్తి సర్టిఫికెట్ అందించడానికి.',
          'మేము మీ ఫోన్ నంబర్ లేదా వ్యక్తిగత సమాచారాన్ని ఏ ప్రకటన సంస్థలకు అమ్మము లేదా పంచము.'
        ]
      },
      {
        icon: 'phone',
        title: '3. డివైస్ స్టోరేజ్ & Android యాప్ అనుమతులు',
        points: [
          'మీరు ఎంచుకున్న థీమ్ (Light/Dark) మరియు భాష (తెలుగు/హిందీ/ఇంగ్లీష్) వేగవంతమైన లోడింగ్ కోసం మీ డివైస్‌లో మాత్రమే నిల్వ చేయబడతాయి.',
          'Android యాప్‌లో Google Sign-In సురక్షిత HTTPS టోకెన్ ధృవీకరణతో మాత్రమే పనిచేస్తుంది.'
        ]
      },
      {
        icon: 'trash',
        title: '4. భద్రత & డేటా తొలగింపు హక్కులు',
        points: [
          'అన్ని సర్వర్ కమ్యూనికేషన్లు HTTPS ద్వారా సురక్షితంగా జరుగుతాయి.',
          'మీ ఖాతా లేదా బుకింగ్ వివరాలను సవరించడానికి లేదా పూర్తిగా తొలగించడానికి ఎప్పుడైనా మమ్మల్ని సంప్రదించవచ్చు.'
        ]
      }
    ],
    contactTitle: 'సందేహాలు లేదా డేటా తొలగింపు అభ్యర్థనలు',
    contactDesc: 'మీ విద్యార్థి వివరాలను అప్‌డేట్ చేయడానికి లేదా తొలగించడానికి మమ్మల్ని సంప్రదించండి:',
    address: 'షాప్ నం. 27282-P2, అను హాస్పిటల్ దగ్గర, బొమ్మలసత్రం, కడప రోడ్, నంద్యాల, AP 518501'
  }
} as const

export function PrivacyPolicyContent({ homeHref = '/', topPaddingClass = 'pt-24 md:pt-28' }: { homeHref?: string; topPaddingClass?: string }) {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof PRIVACY_DICT) || 'EN'
  const t = PRIVACY_DICT[lang] || PRIVACY_DICT.EN

  const renderIcon = (key: string) => {
    switch (key) {
      case 'database':
        return <Database className="w-5 h-5 text-primary" />
      case 'lock':
        return <Lock className="w-5 h-5 text-emerald-500" />
      case 'phone':
        return <Smartphone className="w-5 h-5 text-accent" />
      default:
        return <Trash2 className="w-5 h-5 text-amber-500" />
    }
  }

  return (
    <div className={`min-h-screen bg-void text-text-1 font-body ${topPaddingClass} pb-24 px-4 sm:px-6`}>
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        <div className="flex items-center justify-between gap-3">
          <Link
            href={homeHref}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-text-2 hover:text-text-1 bg-surface border border-border px-3.5 py-2 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.backHome}
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle dropdownDirection="down" />
            <ThemeToggle />
          </div>
        </div>

        <header className="bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-flagship">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-4">
            <ShieldCheck className="w-4 h-4" />
            {t.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-text-1">
            {t.title}
          </h1>
          <p className="text-xs font-mono text-text-3 mt-2">{t.updated}</p>
          <p className="text-sm sm:text-base text-text-2 leading-relaxed mt-4">{t.intro}</p>
        </header>

        <div className="flex flex-col gap-5">
          {t.sections.map((sec) => (
            <section
              key={sec.title}
              className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-void border border-border flex items-center justify-center shrink-0">
                  {renderIcon(sec.icon)}
                </div>
                <h2 className="text-lg font-bold font-display text-text-1">{sec.title}</h2>
              </div>
              <ul className="space-y-2.5 pl-1">
                {sec.points.map((pt, i) => (
                  <li key={i} className="text-sm text-text-2 leading-relaxed flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <footer className="bg-surface border border-border rounded-2xl p-6 flex flex-col gap-3">
          <h2 className="text-base font-bold font-display text-text-1">{t.contactTitle}</h2>
          <p className="text-sm text-text-2">{t.contactDesc}</p>
          <div className="flex flex-col gap-2 text-sm text-text-1 pt-1">
            <a
              href="mailto:gurudrivingschool264@gmail.com"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              <Mail className="w-4 h-4 shrink-0" /> gurudrivingschool264@gmail.com
            </a>
            <a
              href="tel:+919642589121"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              <Phone className="w-4 h-4 shrink-0" /> +91 96425 89121
            </a>
            <div className="inline-flex items-start gap-2 text-xs text-text-3">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" /> <span>{t.address}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
