"use client"

import React, { useEffect, useId, useState } from 'react'
import { Zap } from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'
import {
  PavementChevron,
  RealisticCarSVG,
  RoadTrafficSign,
  ScaledCanvas,
  SimControlBar,
} from './AutomotivePrimitives'
import type { SimulationProps } from './ClutchHillSimulation'

const DICT = {
  EN: {
    telemetry: 'Telemetry Status',
    begin: 'Begin',
    next: 'Next',
    kmh: 'km/h',
    stopped: 'Safe Stop',
    hazardWarn: '⚠️ HAZARD AHEAD!',
    absActive: 'ABS ACTIVE — NO WHEEL LOCK',
    safeGap: '✓ STOPPED WITH SAFE MARGIN',
    reaction: 'REACTION (14m)',
    braking: 'ABS BRAKING (18m)',
    reflexBtn: 'Test Reflex',
    slamBrake: 'BRAKE NOW!',
    reflexReady: 'Watch zebra crossing...',
    initialTitle: 'Emergency Stop Prep',
    initialDesc: 'Maintain safe following distance at 60 km/h on a 2-lane Indian road.',
    steps: [
      { t: '1. Urban Cruise (60 km/h)', d: 'Driving steadily in the left lane. Keep eyes scanning well ahead.' },
      { t: '2. Hazard Spotted — React!', d: 'Pedestrian steps onto zebra crossing! Release accelerator & cover brake.' },
      { t: '3. Firm Brake + ABS Pulsing', d: 'Press brake firmly! ABS prevents wheel lock so you stay in control.' },
      { t: '4. Stopped Safely + Hazards', d: 'Stopped well short of the crossing with safe buffer. Hazard lights ON.' },
    ],
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    stopped: 'सुरक्षित रुके',
    hazardWarn: '⚠️ आगे खतरा!',
    absActive: 'ABS सक्रिय — पहिया लॉक नहीं',
    safeGap: '✓ सुरक्षित दूरी पर रुके',
    reaction: 'प्रतिक्रिया (14m)',
    braking: 'ABS ब्रेकिंग (18m)',
    reflexBtn: 'रिफ्लेक्स टेस्ट',
    slamBrake: 'ब्रेक लगाएँ!',
    reflexReady: 'ज़ेबरा क्रॉसिंग देखें...',
    initialTitle: 'आपातकालीन ब्रेक तैयारी',
    initialDesc: '60 किमी/घंटा पर सुरक्षित दूरी बनाए रखें।',
    steps: [
      { t: '1. सामान्य गति (60 किमी/घं)', d: 'बाईं लेन में स्थिर गति से चल रहे हैं। दूर तक नज़र रखें।' },
      { t: '2. खतरा दिखा — प्रतिक्रिया!', d: 'पैदल यात्री ज़ेबरा क्रॉसिंग पर आया! तुरंत ब्रेक पर पैर रखें।' },
      { t: '3. ज़ोरदार ब्रेक + ABS सक्रिय', d: 'ब्रेक कसकर दबाएँ! ABS पहियों को लॉक होने से रोकता है।' },
      { t: '4. सुरक्षित रुकाव + हैज़र्ड', d: 'ज़ेबरा क्रॉसिंग से पहले सुरक्षित रुके। हैज़र्ड लाइट्स चालू।' },
    ],
  },
  TE: {
    telemetry: 'టెలిమెట్రీ స్థితి',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    stopped: 'సురక్షితంగా ఆగింది',
    hazardWarn: '⚠️ ముందు ప్రమాదం!',
    absActive: 'ABS యాక్టివ్ — చక్రాలు లాక్ కావు',
    safeGap: '✓ సురక్షిత దూరంలో ఆగింది',
    reaction: 'స్పందన (14m)',
    braking: 'ABS బ్రేకింగ్ (18m)',
    reflexBtn: 'రిఫ్లెక్స్ టెస్ట్',
    slamBrake: 'బ్రేక్ వేయండి!',
    reflexReady: 'జీబ్రా క్రాసింగ్ చూడండి...',
    initialTitle: 'అత్యవసర బ్రేకింగ్ సిద్ధత',
    initialDesc: '60 కిమీ/గం వేగంలో సురక్షిత దూరం పాటించండి.',
    steps: [
      { t: '1. సాధారణ ప్రయాణం (60 కిమీ/గం)', d: 'ఎడమ లేన్‌లో స్థిరంగా వెళ్తున్నారు. ముందు రోడ్డును గమనించండి.' },
      { t: '2. ప్రమాదం గుర్తింపు — స్పందన!', d: 'పాదచారి జీబ్రా క్రాసింగ్ పైకి వచ్చారు! వెంటనే బ్రేక్ వేయండి.' },
      { t: '3. గట్టి బ్రేక్ + ABS యాక్టివ్', d: 'బ్రేక్ గట్టిగా నొక్కండి! ABS చక్రాలను లాక్ కాకుండా ఆపుతుంది.' },
      { t: '4. సురక్షితంగా ఆగారు', d: 'క్రాసింగ్‌కు ముందే సురక్షితంగా ఆగారు. హజార్డ్ లైట్లు ఆన్.' },
    ],
  },
} as const

export const EmergencyBrakingSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const uid = useId().replace(/:/g, '')
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = DICT[lang]

  const [step, setStep] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [absPulse, setAbsPulse] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  // Interactive Reflex Test State
  const [reflexMode, setReflexMode] = useState<'idle' | 'waiting' | 'hazard' | 'done'>('idle')
  const [hazardTime, setHazardTime] = useState(0)
  const [reactionMs, setReactionMs] = useState<number | null>(null)

  const stepsInfo = [
    { gear: 'D', targetSpeed: 60 },
    { gear: 'D', targetSpeed: 54 },
    { gear: 'D', targetSpeed: 18 },
    { gear: 'D', targetSpeed: 0 },
  ]

  useEffect(() => {
    if (step === 0) {
      setSpeed(0)
      setAbsPulse(false)
      return
    }
    const targetSpeed = stepsInfo[step - 1].targetSpeed
    setIsAnimating(true)

    let currentSpeed = speed
    const speedId = setInterval(() => {
      if (currentSpeed < targetSpeed) {
        currentSpeed = Math.min(targetSpeed, currentSpeed + 4)
        setSpeed(currentSpeed)
      } else if (currentSpeed > targetSpeed) {
        currentSpeed = Math.max(targetSpeed, currentSpeed - 4)
        setSpeed(currentSpeed)
      }
    }, 55)

    let absTimer: ReturnType<typeof setInterval> | undefined
    if (step === 3) {
      absTimer = setInterval(() => setAbsPulse((p) => !p), 150)
    } else {
      setAbsPulse(false)
    }

    const doneId = setTimeout(() => {
      clearInterval(speedId)
      setSpeed(targetSpeed)
      setIsAnimating(false)
      if (step === 4 && onComplete) onComplete()
    }, 1050)

    return () => {
      clearInterval(speedId)
      clearTimeout(doneId)
      if (absTimer) clearInterval(absTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  useEffect(() => {
    if (!autoPlay || isAnimating) return
    if (step >= 4) {
      setAutoPlay(false)
      return
    }
    const id = setTimeout(() => setStep((s) => Math.min(4, s + 1)), 900)
    return () => clearTimeout(id)
  }, [autoPlay, isAnimating, step])

  // Interactive Reflex Timer workflow
  const startReflexTest = () => {
    if (isAnimating) return
    setAutoPlay(false)
    setReactionMs(null)
    setStep(1)
    setReflexMode('waiting')
    setTimeout(() => {
      setStep(2)
      setHazardTime(performance.now())
      setReflexMode('hazard')
    }, 1400)
  }

  const triggerReflexBrake = () => {
    if (reflexMode !== 'hazard') return
    const ms = Math.round(performance.now() - hazardTime)
    setReactionMs(ms)
    setReflexMode('done')
    setStep(3)
    setTimeout(() => setStep(4), 1100)
  }

  const handleNext = () => { if (!isAnimating && step < 4) setStep((prev) => prev + 1) }
  const handlePrev = () => { if (!isAnimating && step > 0) setStep((prev) => prev - 1) }
  const handleSelectStep = (idx: number) => {
    if (!isAnimating) {
      setAutoPlay(false)
      setReflexMode('idle')
      setStep(idx)
    }
  }
  const handleReset = () => {
    if (!isAnimating) {
      setAutoPlay(false)
      setReflexMode('idle')
      setReactionMs(null)
      setStep(0)
      setSpeed(0)
    }
  }

  const activeGear = step === 0 ? 'D' : stepsInfo[step - 1].gear

  const getCarTransform = () => {
    switch (step) {
      case 1: return 'translate(130px, 88px)'
      case 2: return 'translate(220px, 88px)'
      case 3: return 'translate(310px, 88px)'
      case 4: return 'translate(345px, 88px)' // Front bumper at 457px, clear of zebra crossing (470px)
      case 0:
      default: return 'translate(20px, 88px)'
    }
  }

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#0c3b23] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={640} canvasHeight={285}>
          <div className="w-[640px] h-[285px] relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 285" fill="none">
              <defs>
                <linearGradient id={`ebVerge-${uid}`} x1="0" y1="0" x2="0" y2="285" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0f3d26" />
                  <stop offset="50%" stopColor="#14532d" />
                  <stop offset="100%" stopColor="#0f3d26" />
                </linearGradient>
                <linearGradient id={`ebAsphalt-${uid}`} x1="0" y1="62" x2="0" y2="238" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#262e3d" />
                  <stop offset="50%" stopColor="#1c222e" />
                  <stop offset="100%" stopColor="#262e3d" />
                </linearGradient>
              </defs>

              <rect width="640" height="285" fill={`url(#ebVerge-${uid})`} />

              {/* Highway W-Beam Steel Guardrail & Verge Detail */}
              <rect x="0" y="54" width="640" height="6" fill="#cbd5e1" opacity="0.7" />
              <rect x="0" y="240" width="640" height="6" fill="#cbd5e1" opacity="0.7" />
              <RoadTrafficSign kind="pedestrian" x={190} y={28} scale={1.1} />

              {/* Paved Two-Lane Carriageway */}
              <rect x="0" y="60" width="640" height="180" fill={`url(#ebAsphalt-${uid})`} />
              <line x1="0" y1="62" x2="640" y2="62" stroke="#f8fafc" strokeWidth="2.5" />
              <line x1="0" y1="238" x2="640" y2="238" stroke="#f8fafc" strokeWidth="2.5" />

              {/* Painted Pavement Direction Arrows */}
              <PavementChevron x={95} y={113} rotation={0} scale={1.05} />
              <PavementChevron x={575} y={193} rotation={180} scale={1.05} />

              {/* High-Contrast Zebra Crossing + Flashing Amber Pedestrian Beacons */}
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x="470" y={67 + i * 21} width="42" height="12" rx="1.5" fill="#f8fafc" fillOpacity="0.92" />
              ))}
              <circle cx="491" cy="54" r="5" fill={step >= 2 ? '#fbbf24' : '#78350f'} />
              <circle cx="491" cy="246" r="5" fill={step >= 2 ? '#fbbf24' : '#78350f'} />

              {/* Cohesive Bird's-Eye Overhead Pedestrian Crossing Zebra */}
              {step >= 2 && (
                <g transform="translate(486, 112)">
                  {/* Ground shadow */}
                  <ellipse cx="4" cy="4" rx="12" ry="8" fill="rgba(0,0,0,0.45)" />
                  {/* Shoulders */}
                  <ellipse cx="0" cy="0" rx="7" ry="12" fill="#ef4444" stroke="#0f172a" strokeWidth="1.2" />
                  {/* Striding Arms */}
                  <circle cx="-2" cy="-11" r="3" fill="#fcd34d" />
                  <circle cx="3" cy="11" r="3" fill="#fcd34d" />
                  {/* Head overhead */}
                  <circle cx="0" cy="0" r="6" fill="#0f172a" stroke="#f8fafc" strokeWidth="1" />
                </g>
              )}

              {/* Stopping Distance Scale Ruler Rail cleanly along top edge */}
              <rect x="240" y="39" width="232" height="17" rx="4" fill="#090d16" fillOpacity="0.9" stroke="#334155" strokeWidth="1" />
              <text x="247" y="50.5" fill="#94a3b8" fontSize="8" fontFamily="monospace" fontWeight="bold">0m</text>
              <text x="452" y="50.5" fill="#10b981" fontSize="8" fontFamily="monospace" fontWeight="bold">40m</text>

              {step >= 2 && (
                <g>
                  <rect x="266" y="40.5" width="84" height="14" rx="2" fill="rgba(245, 158, 11, 0.25)" stroke="#fbbf24" strokeWidth="1" />
                  <text x="308" y="50" textAnchor="middle" fill="#fde68a" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                    {t.reaction}
                  </text>
                </g>
              )}
              {step >= 3 && (
                <g>
                  <rect x="352" y="40.5" width="96" height="14" rx="2" fill="rgba(239, 68, 68, 0.28)" stroke="#f87171" strokeWidth="1" />
                  <text x="400" y="50" textAnchor="middle" fill="#fecaca" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                    {t.braking}
                  </text>
                </g>
              )}

              {/* Tire Brake Heat Trail behind rear tires during Step 3/4 */}
              {step >= 3 && (
                <g opacity="0.45" stroke="#090d16" strokeWidth="3.5" strokeDasharray="6 3">
                  <line x1="250" y1="92" x2="365" y2="92" />
                  <line x1="250" y1="134" x2="365" y2="134" />
                </g>
              )}
            </svg>

            {/* Animated Center Dashed Highway Divider */}
            <div className="absolute top-[150px] left-0 right-0 overflow-hidden h-[3px] -translate-y-1/2 pointer-events-none">
              <div
                className={`flex gap-[32px] h-full ${step === 1 || step === 2 ? 'animate-[ebSlide_0.34s_linear_infinite]' : ''}`}
                style={{ width: '200%' }}
              >
                {Array.from({ length: 24 }, (_, i) => (
                  <div key={i} className="w-[46px] h-full bg-amber-400/85 rounded-full flex-shrink-0" />
                ))}
              </div>
            </div>

            {/* Status Banners */}
            {step === 2 && (
              <div className="absolute top-2.5 left-3 z-30 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-mono font-extrabold shadow-lg animate-pulse">
                {t.hazardWarn}
              </div>
            )}
            {step === 3 && (
              <div
                className={`absolute top-2.5 left-3 z-30 px-3 py-1 rounded-full border text-[10px] font-mono font-extrabold shadow-lg transition-colors ${
                  absPulse ? 'bg-amber-400 border-amber-200 text-slate-950' : 'bg-red-600 border-red-400 text-white'
                }`}
              >
                {t.absActive}
              </div>
            )}
            {step === 4 && (
              <div className="absolute top-2.5 left-3 z-30 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-mono font-extrabold shadow-lg">
                {t.safeGap}
                {reactionMs !== null && ` • ${reactionMs}ms`}
              </div>
            )}

            {/* Interactive Reflex Action Trigger */}
            <div className="absolute top-2 right-14 z-30 flex items-center gap-2">
              {reflexMode === 'hazard' ? (
                <button
                  type="button"
                  onClick={triggerReflexBrake}
                  className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-[11px] font-mono font-extrabold shadow-lg animate-bounce border-2 border-white"
                >
                  {t.slamBrake}
                </button>
              ) : reflexMode === 'waiting' ? (
                <span className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-amber-400/50 text-amber-300 text-[10px] font-mono font-bold">
                  {t.reflexReady}
                </span>
              ) : (
                <button
                  type="button"
                  disabled={isAnimating}
                  onClick={startReflexTest}
                  className="px-2.5 py-1 rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-sky-400/40 text-sky-300 text-[10px] font-mono font-bold flex items-center gap-1 shadow disabled:opacity-40"
                >
                  <Zap className="w-3 h-3 text-amber-400" />
                  <span>{t.reflexBtn}</span>
                </button>
              )}
            </div>

            {/* Precision Corner Digital Speedometer */}
            <div className="absolute bottom-[46px] right-4 z-30 w-[64px] h-[64px] rounded-full bg-slate-950/95 border-[2.5px] border-slate-700 flex flex-col items-center justify-center shadow-xl">
              <span className={`text-lg font-black font-mono leading-none ${speed >= 50 ? 'text-red-400' : speed > 15 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {speed}
              </span>
              <span className="text-[8px] font-mono text-slate-400 mt-0.5">{t.kmh}</span>
            </div>

            {/* Player Car */}
            <div
              className="absolute z-20 transition-all duration-[950ms] ease-out top-0 left-0"
              style={{ transform: getCarTransform() }}
            >
              <RealisticCarSVG
                colorClass="cobalt"
                showLights={true}
                step={step}
                activeGear={activeGear}
                braking={step >= 3}
                absActive={step === 3}
                hazardLights={step === 4}
              />
            </div>
          </div>
        </ScaledCanvas>
      </div>

      <SimControlBar
        step={step}
        maxStep={4}
        speed={speed}
        gear={activeGear}
        gears={['R', 'N', 'D']}
        wheelAngle={0}
        isAnimating={isAnimating}
        autoPlay={autoPlay}
        onToggleAutoPlay={() => setAutoPlay((v) => !v)}
        onSelectStep={handleSelectStep}
        onPrev={handlePrev}
        onNext={handleNext}
        onReset={handleReset}
        title={step === 0 ? t.initialTitle : t.steps[step - 1].t}
        desc={step === 0 ? t.initialDesc : t.steps[step - 1].d}
        doneLabel={t.stopped}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.kmh}
        telemetryLabel={t.telemetry}
      />

      <style>{`@keyframes ebSlide { from { transform: translateX(0); } to { transform: translateX(-78px); } }`}</style>
    </div>
  )
}
