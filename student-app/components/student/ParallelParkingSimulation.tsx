"use client"

import React, { useEffect, useState } from 'react'
import { useLanguageStore } from '@/store/languageStore'
import {
  PavementChevron,
  RealisticCarSVG,
  ScaledCanvas,
  SimControlBar,
} from './sim-kit/AutomotivePrimitives'

export interface ParallelParkingSimulationProps {
  onComplete?: () => void
}

const SIM_T = {
  EN: {
    telemetry: 'Telemetry Status',
    begin: 'Begin',
    next: 'Next',
    kmh: 'km/h',
    initialTitle: 'Initial Positioning',
    initialDesc: "Prepare to parallel park. Click 'Begin' to start.",
    parked: 'Parked OK',
    vacant: 'Vacant Spot',
    steps: [
      { t: '1. Pull Up Alongside', d: 'Position your car parallel beside the lead red vehicle.' },
      { t: '2. Full Lock Left', d: 'Turn steering full left, check mirrors & reverse to a 40° angle.' },
      { t: '3. Full Lock Right', d: 'Turn steering full right to swing the front neatly inside the bay.' },
      { t: '4. Straighten Up', d: 'Center the wheel, leave equal clearance front & rear, shift to Park.' },
    ],
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    initialTitle: 'प्रारंभिक स्थिति',
    initialDesc: "समानांतर पार्क करने के लिए 'शुरू करें' पर क्लिक करें।",
    parked: 'पार्क पूर्ण',
    vacant: 'खाली स्थान',
    steps: [
      { t: '1. बगल में रुकें', d: 'अपनी कार को आगे खड़ी लाल कार के समानांतर लाएँ।' },
      { t: '2. पूरा बाएँ मोड़ें', d: 'पहिया पूरा बाएँ घुमाएँ और 40° कोण तक धीरे से पीछे जाएँ।' },
      { t: '3. पूरा दाएँ मोड़ें', d: 'सामने का हिस्सा अंदर लाने के लिए पूरा दाएँ घुमाएँ।' },
      { t: '4. सीधा करें', d: 'पहिया सीधा करें, बराबर दूरी रखें और पार्क गियर लगाएँ।' },
    ],
  },
  TE: {
    telemetry: 'టెలిమెట్రీ స్థితి',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    initialTitle: 'ప్రారంభ స్థానం',
    initialDesc: "సమాంతర పార్కింగ్ కోసం 'ప్రారంభించండి' క్లిక్ చేయండి.",
    parked: 'పార్కింగ్ ఓకే',
    vacant: 'ఖాళీ స్థలం',
    steps: [
      { t: '1. పక్కకు ఆపండి', d: 'ముందు ఉన్న కారుకు సమాంతరంగా మీ కారును నిలపండి.' },
      { t: '2. పూర్తిగా ఎడమవైపు', d: 'స్టీరింగ్ పూర్తిగా ఎడమవైపు తిప్పి 40° కోణంలో రివర్స్ చేయండి.' },
      { t: '3. పూర్తిగా కుడివైపు', d: 'కారు ముందు భాగాన్ని లోపలికి తీసుకురావడానికి కుడివైపు తిప్పండి.' },
      { t: '4. నేరుగా చేయండి', d: 'వీల్ నేరుగా చేసి రెండు వైపులా సమాన దూరం ఉంచి పార్క్ చేయండి.' },
    ],
  },
} as const

export const ParallelParkingSimulation: React.FC<ParallelParkingSimulationProps> = ({
  onComplete,
}) => {
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = SIM_T[lang]

  const [step, setStep] = useState<number>(0)
  const [speed, setSpeed] = useState<number>(0)
  const [isAnimating, setIsAnimating] = useState<boolean>(false)

  const stepsInfo = [
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 8 },
    { gear: 'R', wheelAngle: -450, tireSteer: -38, targetSpeed: 5 },
    { gear: 'R', wheelAngle: 450, tireSteer: 38, targetSpeed: 4 },
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 2 },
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
      case 1: return 'translate(380px, 108px) rotate(0deg)'
      case 2: return 'translate(300px, 68px) rotate(35deg)'
      case 3: return 'translate(222px, 50px) rotate(5deg)'
      case 4: return 'translate(230px, 44px) rotate(0deg)'
      case 0:
      default: return 'translate(28px, 108px) rotate(0deg)'
    }
  }

  const activeGear = step === 0 ? 'P' : step === 4 && !isAnimating ? 'P' : stepsInfo[step - 1].gear
  const activeWheelAngle = step === 0 ? 0 : stepsInfo[step - 1].wheelAngle
  const activeTireSteer = step === 0 ? 0 : stepsInfo[step - 1].tireSteer

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full min-h-[260px] bg-[#14532d] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={600} canvasHeight={240}>
          <div className="w-[600px] h-[240px] relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 240" fill="none">
              <rect width="600" height="240" fill="#1e2430" />
              {/* Top Green Verge + Stone Kerb */}
              <rect x="0" y="0" width="600" height="32" fill="#14532d" />
              <line x1="0" y1="32" x2="600" y2="32" stroke="#cbd5e1" strokeWidth="4" />

              {/* Bay Dividers */}
              <line x1="200" y1="32" x2="200" y2="100" stroke="#f8fafc" strokeWidth="2" strokeOpacity="0.6" />
              <line x1="360" y1="32" x2="360" y2="100" stroke="#f8fafc" strokeWidth="2" strokeOpacity="0.6" />
              <line x1="40" y1="100" x2="520" y2="100" stroke="#94a3b8" strokeWidth="2" strokeDasharray="8 6" strokeOpacity="0.5" />
              <line x1="0" y1="194" x2="600" y2="194" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="16 12" opacity="0.7" />
              <PavementChevron x={100} y={145} rotation={0} scale={0.95} />

              {/* Swept Ackermann Parking Trajectory */}
              {step >= 2 && (
                <path
                  d="M 410 132 C 365 132, 345 78, 280 69"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  fill="none"
                  opacity="0.75"
                />
              )}

              {/* Rear Ultrasonic Sensor Waves when Reversing */}
              {(step === 2 || step === 3) && (
                <g stroke="#fbbf24" strokeWidth="2" fill="none" opacity="0.8">
                  <path d="M 214 58 A 14 14 0 0 0 214 82" />
                  <path d="M 207 52 A 22 22 0 0 0 207 88" />
                </g>
              )}
            </svg>

            {/* Lead & Rear Parked Cars + Vacant Target Spot */}
            <div className="absolute left-[50px] top-[34px] w-[150px] h-[64px] flex items-center justify-center">
              <RealisticCarSVG colorClass="slate" showLights={true} activeGear="P" step={1} />
            </div>

            <div
              className={`absolute left-[200px] top-[34px] w-[160px] h-[66px] border-b-2 transition-colors duration-500 flex items-center justify-center ${
                step === 4 ? 'bg-emerald-500/20 border-emerald-400' : 'bg-sky-500/10 border-sky-400/50'
              }`}
            >
              <span className={`text-[11px] font-mono uppercase tracking-wider font-bold ${step === 4 ? 'text-emerald-400' : 'text-sky-300/80'}`}>
                {step === 4 ? t.parked : t.vacant}
              </span>
            </div>

            <div className="absolute left-[360px] top-[34px] w-[150px] h-[64px] flex items-center justify-center">
              <RealisticCarSVG colorClass="red" showLights={true} activeGear="P" step={1} />
            </div>

            {/* Player Cobalt Car */}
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
