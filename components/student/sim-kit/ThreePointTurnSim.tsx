"use client"

import React, { useEffect, useId, useState } from 'react'
import { useLanguageStore } from '@/store/languageStore'
import {
  PavementChevron,
  RealisticCarSVG,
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
    turnDone: 'Turn Complete',
    street: 'NARROW 2-WAY STREET • KEEP LEFT',
    initialTitle: 'Three-Point Turn Setup',
    initialDesc: 'Prepare to turn around safely on a narrow two-way Indian street.',
    steps: [
      { t: '1. Pull Left & Signal Right', d: 'Stop on the left lane, check mirrors & blind spots, signal right.' },
      { t: '2. Full Right Lock — Cross', d: 'Steer full right lock slowly toward the opposite kerb and stop short.' },
      { t: '3. Full Left Lock — Reverse', d: 'Shift to Reverse, full left lock, look over left shoulder as rear swings.' },
      { t: '4. Drive Off Opposite Way', d: 'Shift to Drive/1st, straighten wheel and drive smoothly on the left lane.' },
    ],
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    turnDone: 'मोड़ पूर्ण',
    street: 'संकरी सड़क • बाएँ रहें',
    initialTitle: 'थ्री-पॉइंट टर्न तैयारी',
    initialDesc: 'संकरी सड़क पर सुरक्षित यू-टर्न करने के लिए तैयार हों।',
    steps: [
      { t: '1. बाएँ रुकें व दायां संकेत दें', d: 'अपनी बाईं लेन में रुकें, दर्पण देखें और दायां इंडिकेटर चालू करें।' },
      { t: '2. पूरा दाएँ मोड़ें — आगे जाएँ', d: 'स्टीयरिंग को पूरा दाएँ घुमाकर धीरे-धीरे सामने वाले किनारे के पास रुकें।' },
      { t: '3. पूरा बाएँ मोड़ें — रिवर्स करें', d: 'रिवर्स गियर डालें, पूरा बाएँ मोड़ें और पीछे देखते हुए गाड़ी घुमाएँ।' },
      { t: '4. सीधी दिशा में आगे बढ़ें', d: 'ड्राइव/1st गियर में लाएँ, स्टीयरिंग सीधा करें और बाईं लेन में चलें।' },
    ],
  },
  TE: {
    telemetry: 'టెలిమెట్రీ స్థితి',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    turnDone: 'టర్న్ పూర్తయింది',
    street: 'ఇరుకైన రోడ్డు • ఎడమవైపు ఉండండి',
    initialTitle: 'త్రీ-పాయింట్ టర్న్ సిద్ధత',
    initialDesc: 'ఇరుకైన రెండు-మార్గాల రోడ్డులో సురక్షితంగా కారును వెనుకకు తిప్పడానికి సిద్ధమవ్వండి.',
    steps: [
      { t: '1. ఎడమవైపు ఆగి కుడి సిగ్నల్ ఇవ్వండి', d: 'ఎడమ లేన్‌లో ఆగి, అద్దాలు చూసి కుడి ఇండికేటర్ వేయండి.' },
      { t: '2. పూర్తిగా కుడికి తిప్పి ముందుకు', d: 'స్టీరింగ్ పూర్తిగా కుడికి తిప్పి ఎదురు అంచుకు దగ్గరగా ఆపండి.' },
      { t: '3. పూర్తిగా ఎడమకు తిప్పి రివర్స్', d: 'రివర్స్ గేర్ వేసి పూర్తిగా ఎడమకు తిప్పి వెనుకకు చూడండి.' },
      { t: '4. వ్యతిరేక దిశలో వెళ్లండి', d: 'డ్రైవ్ గేర్ వేసి స్టీరింగ్ సరిచేసి ఎడమ లేన్‌లో సురక్షితంగా వెళ్లండి.' },
    ],
  },
} as const

export const ThreePointTurnSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const uid = useId().replace(/:/g, '')
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = DICT[lang]

  const [step, setStep] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  const stepsInfo = [
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 0 },
    { gear: 'D', wheelAngle: 450, tireSteer: 36, targetSpeed: 5 },
    { gear: 'R', wheelAngle: -450, tireSteer: -38, targetSpeed: 4 },
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 12 },
  ]

  useEffect(() => {
    if (step === 0) {
      setSpeed(0)
      return
    }
    const targetSpeed = stepsInfo[step - 1].targetSpeed
    setIsAnimating(true)

    let currentSpeed = speed
    const interval = setInterval(() => {
      if (currentSpeed < targetSpeed) {
        currentSpeed += 1
        setSpeed(currentSpeed)
      } else if (currentSpeed > targetSpeed) {
        currentSpeed -= 1
        setSpeed(currentSpeed)
      }
    }, 80)

    const timer = setTimeout(() => {
      clearInterval(interval)
      setSpeed(targetSpeed)
      setIsAnimating(false)
      if (step === 4 && onComplete) onComplete()
    }, 1450)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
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

  const handleNext = () => { if (!isAnimating && step < 4) setStep((prev) => prev + 1) }
  const handlePrev = () => { if (!isAnimating && step > 0) setStep((prev) => prev - 1) }
  const handleSelectStep = (idx: number) => {
    if (!isAnimating) {
      setAutoPlay(false)
      setStep(idx)
    }
  }
  const handleReset = () => {
    if (!isAnimating) {
      setAutoPlay(false)
      setStep(0)
      setSpeed(0)
    }
  }

  const activeGear = step === 0 ? 'P' : stepsInfo[step - 1].gear
  const activeWheelAngle = step === 0 ? 0 : stepsInfo[step - 1].wheelAngle
  const activeTireSteer = step === 0 ? 0 : stepsInfo[step - 1].tireSteer

  // Keeps car safely inside top kerb (y=50) and bottom kerb (y=230) across every maneuver!
  const getCarTransform = () => {
    switch (step) {
      case 1: return 'translate(84px, 68px) rotate(0deg)'
      case 2: return 'translate(230px, 140px) rotate(72deg)'
      case 3: return 'translate(310px, 86px) rotate(142deg)'
      case 4: return 'translate(70px, 160px) rotate(180deg)'
      case 0:
      default: return 'translate(22px, 68px) rotate(0deg)'
    }
  }

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#114228] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={640} canvasHeight={280}>
          <div className="w-[640px] h-[280px] relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 280" fill="none">
              <defs>
                <linearGradient id={`tptVerge-${uid}`} x1="0" y1="0" x2="0" y2="280" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0f3d26" />
                  <stop offset="50%" stopColor="#14532d" />
                  <stop offset="100%" stopColor="#0f3d26" />
                </linearGradient>
                <linearGradient id={`tptRoad-${uid}`} x1="0" y1="50" x2="0" y2="230" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#262e3d" />
                  <stop offset="50%" stopColor="#1e2430" />
                  <stop offset="100%" stopColor="#262e3d" />
                </linearGradient>
                <marker id={`tptArrow-${uid}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
                </marker>
              </defs>

              <rect width="640" height="280" fill={`url(#tptVerge-${uid})`} />

              {/* Top & Bottom Verge Tree Canopies (Bird's Eye) */}
              {[55, 220, 445, 595].map((tx, idx) => (
                <g key={tx} opacity="0.85">
                  <circle cx={tx} cy={idx % 2 === 0 ? 18 : 262} r="22" fill="#0b2e1c" />
                  <circle cx={tx - 3} cy={idx % 2 === 0 ? 16 : 260} r="16" fill="#166534" />
                </g>
              ))}

              {/* Concrete Roadside Kerb Bases + Red/White Indian Curb Blocks */}
              <rect x="0" y="42" width="640" height="9" fill="#f8fafc" />
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324, 360, 396, 432, 468, 504, 540, 576, 612].map((kx) => (
                <g key={kx}>
                  <rect x={kx} y="42" width="18" height="9" fill="#dc2626" />
                  <rect x={kx} y="229" width="18" height="9" fill="#dc2626" />
                </g>
              ))}
              <rect x="0" y="229" width="640" height="9" fill="#f8fafc" fillOpacity="0.92" />
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324, 360, 396, 432, 468, 504, 540, 576, 612].map((kx) => (
                <rect key={`b-${kx}`} x={kx + 18} y="229" width="18" height="9" fill="#f8fafc" />
              ))}

              {/* Paved Street Asphalt + Storm Drains */}
              <rect x="0" y="51" width="640" height="178" fill={`url(#tptRoad-${uid})`} />
              {[130, 390, 540].map((dx) => (
                <g key={dx} opacity="0.55">
                  <rect x={dx} y="53" width="16" height="6" rx="1" fill="#0f172a" stroke="#64748b" strokeWidth="0.6" />
                  <rect x={dx} y="221" width="16" height="6" rx="1" fill="#0f172a" stroke="#64748b" strokeWidth="0.6" />
                </g>
              ))}

              {/* Dashed Center Divider */}
              <line x1="0" y1="140" x2="640" y2="140" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="16 12" opacity="0.82" />

              {/* Crisp Painted SVG Pavement Chevrons (No Unicode glyphs!) */}
              <PavementChevron x={560} y={94} rotation={0} scale={1.15} />
              <PavementChevron x={490} y={94} rotation={0} scale={1.15} />
              <PavementChevron x={560} y={186} rotation={180} scale={1.15} />
              <PavementChevron x={490} y={186} rotation={180} scale={1.15} />

              {/* Swept Tire-Track Turning Ribbons & Stage Waypoints */}
              {step >= 2 && (
                <>
                  <path d="M 140 84 Q 254 84 294 158" stroke="rgba(56,189,248,0.22)" strokeWidth="14" fill="none" />
                  <path d="M 140 92 Q 245 92 285 164" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 5" fill="none" />
                </>
              )}
              {step >= 3 && (
                <>
                  <path d="M 285 172 Q 345 154 373 114" stroke="rgba(245,158,11,0.22)" strokeWidth="14" fill="none" />
                  <path d="M 285 164 Q 335 148 365 110" stroke="#f59e0b" strokeWidth="3" strokeDasharray="8 5" fill="none" />
                </>
              )}
              {step >= 4 && (
                <path d="M 365 110 Q 290 184 125 184" stroke="#10b981" strokeWidth="3.5" fill="none" markerEnd={`url(#tptArrow-${uid})`} />
              )}

              {step >= 2 && (
                <g>
                  <circle cx="140" cy="92" r="10.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.5" />
                  <text x="140" y="96" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">1</text>
                </g>
              )}
              {step >= 2 && (
                <g>
                  <circle cx="285" cy="164" r="10.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
                  <text x="285" y="168" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">2</text>
                </g>
              )}
              {step >= 3 && (
                <g>
                  <circle cx="365" cy="110" r="10.5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
                  <text x="365" y="114" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">3</text>
                </g>
              )}
            </svg>

            {/* Header Pill */}
            <div className="absolute z-10 text-[10px] font-mono font-bold bg-slate-950/90 border border-white/15 px-3 py-1 rounded-full text-amber-300 left-3.5 top-2.5 tracking-wider shadow">
              {t.street}
            </div>

            {/* Player Car with articulated front tires */}
            <div
              className="absolute z-20 transition-all duration-[1450ms] ease-in-out top-0 left-0"
              style={{ transform: getCarTransform(), transformOrigin: '56px 25px' }}
            >
              <RealisticCarSVG
                colorClass="cobalt"
                showLights={true}
                step={step}
                activeGear={activeGear}
                wheelSteerDeg={activeTireSteer}
                rightBlinker={step === 1 || step === 2}
                braking={step === 1}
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
        wheelAngle={activeWheelAngle}
        isAnimating={isAnimating}
        autoPlay={autoPlay}
        onToggleAutoPlay={() => setAutoPlay((v) => !v)}
        onSelectStep={handleSelectStep}
        onPrev={handlePrev}
        onNext={handleNext}
        onReset={handleReset}
        title={step === 0 ? t.initialTitle : t.steps[step - 1].t}
        desc={step === 0 ? t.initialDesc : t.steps[step - 1].d}
        doneLabel={t.turnDone}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.kmh}
        telemetryLabel={t.telemetry}
      />
    </div>
  )
}
