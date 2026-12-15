"use client";

import {
  BookOpen,
  Download,
  Globe,
  Smartphone,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  PlayCircle,
  SignpostBig,
  Gauge,
  Languages
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguageStore } from "@/store/languageStore";

const STUDY_DICT = {
  EN: {
    badge: "Free RTO Practice & App",
    title: "RTO Study & Mock Test Portal",
    subtitle:
      "Prepare for your Learner License (LLR) and Driving License (DL) exam with official-style questions, 240+ road signs, and cockpit simulations.",
    quickStrip: [
      { label: "Mock Exam", value: "15 Questions", href: "/student/rto" },
      { label: "Road Signs", value: "240+ Official", href: "/signs" },
      { label: "Simulators", value: "10 Driving Drills", href: "/student/learn" },
      { label: "Languages", value: "EN • HI • TE", href: "/student/rto" }
    ],
    webTitle: "Practice Online Now",
    webDesc:
      "Use our full student learning portal directly in your browser — works on any phone, tablet, or computer.",
    webList: [
      "150+ real RTO exam questions with clear explanations",
      "240+ Indian road signs with meanings & safety rules",
      "Interactive parking & clutch driving simulations",
      "Works seamlessly in English, Hindi, and Telugu"
    ],
    webBtn: "Open Practice Portal",
    signsBtn: "Browse All 240+ Road Signs",
    apkTitle: "Download Android App (APK)",
    apkDesc:
      "Install our 3.9 MB Android app on your phone for one-tap access to mock tests, simulations, and your class schedule.",
    apkList: [
      "Fast 3.9 MB lightweight Android app",
      "One-tap Google Sign-In for enrolled students",
      "Smooth 60fps performance even on mobile data",
      "View class timings & attendance verification OTP"
    ],
    apkBtn: "Download Android APK (3.9 MB)",
    installTitle: "How to install on Android (3 easy steps)",
    installSteps: [
      "Tap Download Android APK above.",
      "Open the finished file from your notifications or Downloads folder.",
      "Tap Install (allow browser installs once if Android asks)."
    ]
  },
  HI: {
    badge: "मुफ्त RTO अभ्यास और ऐप",
    title: "RTO स्टडी और मॉक टेस्ट पोर्टल",
    subtitle:
      "असली परीक्षा जैसे प्रश्नों, 240+ सड़क संकेतों और ड्राइविंग सिमुलेशन के साथ अपने लर्नर (LLR) और ड्राइविंग लाइसेंस (DL) की तैयारी करें।",
    quickStrip: [
      { label: "मॉक परीक्षा", value: "15 प्रश्न", href: "/student/rto" },
      { label: "सड़क संकेत", value: "240+ आधिकारिक", href: "/signs" },
      { label: "सिमुलेटर", value: "10 अभ्यास", href: "/student/learn" },
      { label: "भाषाएं", value: "EN • HI • TE", href: "/student/rto" }
    ],
    webTitle: "ऑनलाइन अभ्यास शुरू करें",
    webDesc:
      "सीधे अपने ब्राउज़र में पूरा छात्र पोर्टल चलाएं — किसी भी फोन या कंप्यूटर पर।",
    webList: [
      "स्पष्टीकरण के साथ 150+ असली RTO प्रश्न",
      "अर्थ सहित 240+ भारतीय सड़क संकेत",
      "पार्किंग और क्लच कंट्रोल सिमुलेशन",
      "अंग्रेजी, हिंदी और तेलुगु में उपलब्ध"
    ],
    webBtn: "अभ्यास पोर्टल खोलें",
    signsBtn: "सभी 240+ सड़क संकेत देखें",
    apkTitle: "एंड्रॉइड ऐप डाउनलोड करें (APK)",
    apkDesc:
      "मॉक टेस्ट, सिमुलेशन और क्लास समय देखने के लिए अपने फोन में 3.9 MB का ऐप इंस्टॉल करें।",
    apkList: [
      "तेज़ और हल्का 3.9 MB एंड्रॉइड ऐप",
      "Google से आसान एक-टैप साइन इन",
      "धीमे मोबाइल नेटवर्क पर भी स्मूथ 60fps",
      "क्लास समय और उपस्थिति कोड देखें"
    ],
    apkBtn: "Android APK डाउनलोड करें (3.9 MB)",
    installTitle: "एंड्रॉइड पर इंस्टॉल कैसे करें (3 आसान कदम)",
    installSteps: [
      "ऊपर डाउनलोड बटन दबाएं।",
      "डाउनलोड पूरी होने पर फ़ाइल खोलें।",
      "Install पर टैप करें (पहली बार ब्राउज़र की अनुमति दें)।"
    ]
  },
  TE: {
    badge: "ఉచిత RTO ప్రాక్టీస్ & యాప్",
    title: "RTO స్టడీ & మాక్ టెస్ట్ పోర్టల్",
    subtitle:
      "అసలు పరీక్షలాంటి ప్రశ్నలు, 240+ ట్రాఫిక్ గుర్తులు మరియు డ్రైవింగ్ సిమ్యులేషన్లతో మీ LLR మరియు DL పరీక్షకు సిద్ధం కండి.",
    quickStrip: [
      { label: "మాక్ పరీక్ష", value: "15 ప్రశ్నలు", href: "/student/rto" },
      { label: "రోడ్ సైన్లు", value: "240+ అధికారిక", href: "/signs" },
      { label: "సిమ్యులేటర్లు", value: "10 డ్రిల్స్", href: "/student/learn" },
      { label: "భాషలు", value: "EN • HI • TE", href: "/student/rto" }
    ],
    webTitle: "ఇప్పుడే ఆన్‌లైన్‌లో ప్రాక్టీస్ చేయండి",
    webDesc:
      "ఏ ఫోన్ లేదా కంప్యూటర్‌లోనైనా మీ బ్రౌజర్ నుంచే పూర్తి స్టూడెంట్ పోర్టల్ ఉపయోగించండి.",
    webList: [
      "వివరణలతో 150+ నిజమైన RTO ప్రశ్నలు",
      "అర్థాలతో 240+ భారతీయ రోడ్ సైన్లు",
      "పార్కింగ్ మరియు క్లచ్ డ్రైవింగ్ సిమ్యులేషన్లు",
      "తెలుగు, హిందీ మరియు ఇంగ్లీష్‌లో లభ్యం"
    ],
    webBtn: "ప్రాక్టీస్ పోర్టల్ తెరవండి",
    signsBtn: "అన్ని 240+ రోడ్ సైన్లు చూడండి",
    apkTitle: "ఆండ్రాయిడ్ యాప్ డౌన్‌లోడ్ (APK)",
    apkDesc:
      "మాక్ టెస్టులు, సిమ్యులేషన్లు మరియు క్లాస్ సమయాల కోసం మీ ఫోన్‌లో 3.9 MB యాప్ ఇన్‌స్టాల్ చేసుకోండి.",
    apkList: [
      "వేగవంతమైన 3.9 MB ఆండ్రాయిడ్ యాప్",
      "Google తో సులభమైన సైన్ ఇన్",
      "స్లో మొబైల్ నెట్‌లోనూ సులభంగా పనిచేస్తుంది",
      "క్లాస్ సమయాలు & హాజరు కోడ్‌లు చూడండి"
    ],
    apkBtn: "Android APK డౌన్‌లోడ్ (3.9 MB)",
    installTitle: "ఆండ్రాయిడ్‌లో ఇన్‌స్టాల్ చేయడం ఎలా (3 సులభ దశలు)",
    installSteps: [
      "పైన డౌన్‌లోడ్ బటన్ నొక్కండి.",
      "డౌన్‌లోడ్ అయిన ఫైల్ తెరవండి.",
      "Install నొక్కండి (అవసరమైతే బ్రౌజర్ అనుమతి ఇవ్వండి)."
    ]
  }
} as const;

export default function StudyPortal() {
  const { language } = useLanguageStore();
  const lang = (language?.toUpperCase() as keyof typeof STUDY_DICT) || "EN";
  const t = STUDY_DICT[lang] || STUDY_DICT.EN;

  const stripIcons = [PlayCircle, SignpostBig, Gauge, Languages];

  return (
    <div className="min-h-screen bg-void text-text-1 pt-24 pb-24 px-4 sm:px-6 font-body">
      <div className="max-w-6xl mx-auto">
        {/* Flagship Header Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-border bg-[#090B10] mb-8 shadow-flagship">
          <Image
            src="/images/cockpit-training.jpg"
            alt="RTO study and cockpit preparation"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-cover opacity-35"
          />
          <div className="relative z-10 p-7 sm:p-12 text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-amber-300 mb-4">
              <BookOpen className="w-4 h-4" />
              {t.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-4">
              {t.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Floating Quick-Jump Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-10">
          {t.quickStrip.map((item, idx) => {
            const Icon = stripIcons[idx];
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group bg-surface border border-border hover:border-primary/40 rounded-2xl p-4 shadow-flagship flex items-center gap-3.5 transition-all duration-200 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-text-3 font-medium">{item.label}</div>
                  <div className="font-display text-sm sm:text-base font-bold text-text-1 truncate group-hover:text-primary transition-colors">
                    {item.value}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 2 Primary Flagship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Card 1: Web Practice Portal */}
          <div className="bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-flagship flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                <Globe className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-display font-bold text-text-1 mb-2">
                {t.webTitle}
              </h2>
              <p className="text-sm sm:text-base text-text-2 leading-relaxed mb-6">
                {t.webDesc}
              </p>
              <ul className="space-y-3 mb-8">
                {t.webList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text-1 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 pt-5 border-t border-border">
              <Link
                href="/student/rto"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-primary hover:bg-primary/90 text-white font-semibold text-sm rounded-xl shadow-sm transition-all duration-200 ease-spring active:scale-[0.98]"
              >
                <PlayCircle className="w-4 h-4" />
                <span>{t.webBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/signs"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-surface-2 hover:bg-border/60 border border-border text-text-1 font-semibold text-sm rounded-xl transition-colors"
              >
                <SignpostBig className="w-4 h-4 text-primary" />
                <span>{t.signsBtn}</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Android APK */}
          <div className="bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-flagship flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-5">
                <Smartphone className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-display font-bold text-text-1 mb-2">
                {t.apkTitle}
              </h2>
              <p className="text-sm sm:text-base text-text-2 leading-relaxed mb-6">
                {t.apkDesc}
              </p>
              <ul className="space-y-3 mb-8">
                {t.apkList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text-1 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-border">
              <a
                href="/downloads/sriguru-rto-app.apk"
                download="sriguru-rto-app.apk"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-accent hover:bg-accent/90 text-white font-semibold text-sm rounded-xl shadow-sm transition-all duration-200 ease-spring active:scale-[0.98]"
              >
                <Download className="w-4 h-4" />
                <span>{t.apkBtn}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Step-by-Step Install Guide */}
        <div className="bg-surface border border-border rounded-3xl p-6 sm:p-7 shadow-flagship">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-text-1">
              {t.installTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.installSteps.map((step, idx) => (
              <div key={idx} className="bg-void border border-border rounded-2xl p-4 flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="text-sm text-text-2 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
