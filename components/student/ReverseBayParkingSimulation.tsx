"use client"

import React, { useEffect, useState } from 'react'
import { useLanguageStore } from '@/store/languageStore'
import {
  PavementChevron,
  RealisticCarSVG,
  ScaledCanvas,
  SimControlBar,
} from './sim-kit/AutomotivePrimitives'

export interface ReverseBayParkingSimulationProps {
  onComplete?: () => void
}

const SIM_T = {
  EN: {
    telemetry: 'Telemetry Status',
    begin: 'Begin',
    next: 'Next',
    kmh: 'km/h',
    initialTitle: 'Initial Positioning',
    initialDesc: "Position before reversing into the bay. Click 'Begin'.",
    parked: 'Parked',
    bay12: 'BAY 12',
    steps: [
      { t: '1. Position Past Bay', d: 'Drive forward roughly 2 bays past your target bay on the left.' },
      { t: '2. Full Lock Left', d: 'Turn steering wheel full lock left, check blind spots and reverse.' },
      { t: '3. Guide Into Bay', d: 'Sweep smoothly into Bay 12 watching both wing mirrors equally.' },
      { t: '4. Straighten & Park', d: 'Center the steering wheel, align evenly with white bay lines, shift to P.' },
    ],
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    initialTitle: 'प्रारंभिक स्थिति',
    initialDesc: "बे में रिवर्स करने से पहले पोज़िशन लें। 'शुरू करें' पर क्लिक करें।",
    parked: 'पार्क पूर्ण',
    bay12: 'बे 12',
    steps: [
      { t: '1. बे के आगे रुकें', d: 'बाएँ लक्ष्य बे से लगभग 2 स्थान आगे बढ़ें।' },
      { t: '2. पूरा बाएँ मोड़ें', d: 'स्टीयरिंग पूरा बाएँ घुमाएँ और शीशे देखकर पीछे हटें।' },
      { t: '3. बे के अंदर लाएँ', d: 'दोनों साइड मिरर देखते हुए कार को 90° कोण पर बे में लाएँ।' },
      { t: '4. सीधा करें व पार्क करें', d: 'पहिया सीधा करें, सफेद लाइनों के बीच बराबर रखें और P में डालें।' },
    ],
  },
  TE: {
    telemetry: 'టెలిమెట్రీ స్థితి',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    initialTitle: 'ప్రారంభ స్థానం',
    initialDesc: "బేలోకి రివర్స్ చేయడానికి ముందు 'ప్రారంభించండి' క్లిక్ చేయండి.",
    parked: 'పార్క్ అయింది',
    bay12: 'బే 12',
    steps: [
      { t: '1. బే దాటి ఆపండి', d: 'ఎడమ బేను దాటి సుమారు 2 స్థానాలు ముందుకు నడపండి.' },
      { t: '2. పూర్తిగా ఎడమవైపు', d: 'స్టీరింగ్ వీల్‌ను పూర్తిగా ఎడమకు తిప్పి వెనుకకు చూడండి.' },
      { t: '3. బే లోకి మార్గనిర్దేశం', d: 'రెండు అద్దాలు చూస్తూ కారును 90° కోణంలో బేలోకి తీసుకెళ్ళండి.' },
      { t: '4. నేరుగా చేసి పార్క్', d: 'వీల్ నేరుగా చేసి తెల్ల లైన్ల మధ్య సమానంగా ఉంచి పార్క్ చేయండి.' },
    ],
  },
} as const

export const ReverseBayParkingSimulation: React.FC<ReverseBayParkingSimulationProps> = ({
  onComplete,
}) => {
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = SIM_T[lang]

  const [step, setStep] = useState<number>(0)
  const [speed, setSpeed] = useState<number>(0)
  const [isAnimating, setIsAnimating] = useState<boolean>(false)

  const stepsInfo = [
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 6 },
    { gear: 'R', wheelAngle: -450, tireSteer: -38, targetSpeed: 3 },
    { gear: 'R', wheelAngle: -180, tireSteer: -18, targetSpeed: 3 },
    { gear: 'P', wheelAngle: 0, tireSteer: 0, targetSpeed: 2 },
  ]

  useEffect(() => {
    if (step === 0) {
      setSpeed(0)
      return
    }
    const targetSpeed = stepsInfo[step - 1].targetSpeed
    setIsAnimating(true)

    let currentSpeed = 0
    const interval = setInterval(() => {
      if (currentSpeed < targetSpeed) {
        currentSpeed += 1
        setSpeed(currentSpeed)
      } else {
        clearInterval(interval)
        setTimeout(() => {
          let decelSpeed = targetSpeed
          const decelInterval = setInterval(() => {
            if (decelSpeed > 0) {
              decelSpeed -= 1
              setSpeed(decelSpeed)
            } else {
              clearInterval(decelInterval)
              setIsAnimating(false)
              if (step === 4 && onComplete) onComplete()
            }
          }, 120)
        }, 1050)
      }
    }, 90)

    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const handleNext = () => { if (!isAnimating && step < 4) setStep((prev) => prev + 1) }
  const handleReset = () => { if (!isAnimating) { setStep(0); setSpeed(0) } }

  const getCarTransform = () => {
    switch (step) {
      case 1: return 'translate(305px, 184px) rotate(0deg)'
      case 2: return 'translate(222px, 148px) rotate(45deg)'
      case 3: return 'translate(185px, 68px) rotate(90deg)'
      case 4: return 'translate(185px, 32px) rotate(90deg)'
      case 0:
      default: return 'translate(28px, 184px) rotate(0deg)'
    }
  }

  const activeGear = step === 0 ? 'P' : step === 4 && !isAnimating ? 'P' : stepsInfo[step - 1].gear
  const activeWheelAngle = step === 0 ? 0 : stepsInfo[step - 1].wheelAngle
  const activeTireSteer = step === 0 ? 0 : stepsInfo[step - 1].tireSteer

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full min-h-[280px] bg-[#14532d] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={600} canvasHeight={280}>
          <div className="w-[600px] h-[280px] relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 280" fill="none">
              <rect width="600" height="280" fill="#1e2430" />
              {/* Top Parking Kerb & Green Strip */}
              <rect x="0" y="0" width="600" height="20" fill="#14532d" />
              <line x1="0" y1="20" x2="600" y2="20" stroke="#cbd5e1" strokeWidth="4" />

              {/* Clean Stenciled Bay Stripes */}
              <line x1="65" y1="20" x2="65" y2="148" stroke="#f8fafc" strokeWidth="2.5" strokeOpacity="0.65" />
              <line x1="160" y1="20" x2="160" y2="148" stroke="#f8fafc" strokeWidth="2.5" strokeOpacity="0.65" />
              <line x1="250" y1="20" x2="250" y2="148" stroke="#f8fafc" strokeWidth="2.5" strokeOpacity="0.65" />
              <line x1="345" y1="20" x2="345" y2="148" stroke="#f8fafc" strokeWidth="2.5" strokeOpacity="0.65" />

              <line x1="0" y1="252" x2="600" y2="252" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="16 12" opacity="0.7" />
              <PavementChevron x={120} y={208} rotation={0} scale={0.95} />

              {/* Swept Ackermann Bay Reverse Trajectory */}
              {step >= 2 && (
                <path
                  d="M 325 208 Q 205 208 205 56"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  fill="none"
                  opacity="0.75"
                />
              )}

              {/* Rear Ultrasonic Proximity Arcs inside Bay */}
              {(step === 2 || step === 3) && (
                <g stroke="#fbbf24" strokeWidth="2" fill="none" opacity="0.85">
                  <path d="M 190 50 A 16 16 0 0 1 220 50" />
                  <path d="M 183 42 A 24 24 0 0 1 227 42" />
                </g>
              )}
            </svg>

            {/* Left Parked Sedan */}
            <div className="absolute left-[68px] top-[22px] w-[88px] h-[126px] flex justify-center items-center">
              <div style={{ transform: 'rotate(90deg)' }}>
                <RealisticCarSVG colorClass="red" showLights={true} activeGear="P" step={1} />
              </div>
            </div>

            {/* Target Bay 12 */}
            <div
              className={`absolute left-[162px] top-[22px] w-[86px] h-[126px] border-t-2 transition-colors duration-500 flex items-end justify-center pb-2 ${
                step === 4 ? 'bg-emerald-500/20 border-emerald-400' : 'bg-sky-500/10 border-sky-400/50'
              }`}
            >
              <span className={`text-[10px] font-mono uppercase tracking-wider font-bold ${step === 4 ? 'text-emerald-400' : 'text-sky-300/80'}`}>
                {step === 4 ? t.parked : t.bay12}
              </span>
            </div>

            {/* Right Parked Sedan */}
            <div className="absolute left-[252px] top-[22px] w-[90px] h-[126px] flex justify-center items-center">
              <div style={{ transform: 'rotate(90deg)' }}>
                <RealisticCarSVG colorClass="slate" showLights={true} activeGear="P" step={1} />
              </div>
            </div>

            {/* Player Cobalt Sedan */}
            <div
              className="absolute z-20 transition-all duration-[1350ms] ease-in-out top-0 left-0"
              style={{ transform: getCarTransform(), transformOrigin: '20px 25px' }}
            >
              <RealisticCarSVG
                colorClass="cobalt"
                showLights={true}
                activeGear={activeGear}
                wheelSteerDeg={activeTireSteer}
                leftBlinker={step === 2 || step === 3}
                step={step}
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
        onSelectStep={(idx) => { if (!isAnimating) setStep(idx) }}
        onPrev={() => { if (!isAnimating && step > 0) setStep((s) => s - 1) }}
        onNext={handleNext}
        onReset={handleReset}
        title={step === 0 ? t.initialTitle : t.steps[step - 1].t}
        desc={step === 0 ? t.initialDesc : t.steps[step - 1].d}
        doneLabel={t.parked}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.kmh}
        telemetryLabel={t.telemetry}
      />
    </div>
  )
}
