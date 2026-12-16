"use client"

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, Ban, Info, Phone, Plus, SquareParking as ParkingSquare,
  ArrowRight, ArrowLeft, ArrowUp, HelpCircle as Question, TriangleAlert,
  CircleSlash, Hand, AlertCircle, Check
} from 'lucide-react'

import * as RoadSigns from '@/lib/icons/road-signs'
import { useXPStore } from '@/lib/stores/xp-store'
import { getSignExplanation } from '@/lib/data/sign-explanations'

interface SignCardProps {
  signKey?: string
  name: string
  category: string
  meaning: string
  rule?: string
  steps?: string[]
  limit?: number
  lightState?: 'red' | 'amber' | 'green'
  imagePath?: string
  fallbackShape?: 'circle' | 'triangle' | 'octagon' | 'square'
  fallbackColor?: 'red' | 'blue' | 'yellow' | 'green'
  onStartQuiz?: () => void
}

const FallbackComponent = () => null

export const SignCard: React.FC<SignCardProps> = ({
  signKey,
  name,
  category,
  meaning,
  rule,
  steps,
  limit = 50,
  lightState = 'red',
  imagePath,
  fallbackShape,
  fallbackColor,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const { addXP, addToast } = useXPStore()

  useEffect(() => {
    if (signKey) {
      const saved = localStorage.getItem('completed_signs')
      let isComp = false
      if (saved) {
        try {
          const completedList = JSON.parse(saved)
          isComp = completedList.includes(signKey)
          setIsCompleted(isComp)
        } catch {}
      } else {
        setIsCompleted(false)
      }

      if (isOpen && !isComp) {
        const savedList = localStorage.getItem('completed_signs')
        let completedList: string[] = []
        if (savedList) {
          try {
            completedList = JSON.parse(savedList)
          } catch {}
        }
        if (!completedList.includes(signKey)) {
          completedList.push(signKey)
          localStorage.setItem('completed_signs', JSON.stringify(completedList))
          setIsCompleted(true)
          addXP(5)
          addToast({
            title: 'Sign Mastered!',
            description: 'Gained +5 XP for learning this road sign.',
            type: 'xp'
          })
        }
      }
    }
  }, [signKey, isOpen, addXP, addToast])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const SVGIcon = (signKey && RoadSigns[signKey as keyof typeof RoadSigns])
    ? (RoadSigns[signKey as keyof typeof RoadSigns] as React.ComponentType<{ size: number; glow?: boolean; limit?: number; state?: 'red' | 'amber' | 'green' }>)
    : FallbackComponent

  const renderShape = (size: number) => {
    if (imagePath) {
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src={imagePath}
            alt={name}
            fill
            className="object-contain p-1"
          />
        </div>
      )
    }
    if (signKey) {
      if (signKey === 'SPEED_LIMIT') return <SVGIcon size={size} limit={limit} />
      if (signKey === 'TRAFFIC_LIGHT') return <SVGIcon size={size} state={lightState} />
      return <SVGIcon size={size} />
    }

    const colorMap = {
      red: 'bg-[#dc2626] border-[#b91c1c]',
      blue: 'bg-[#2563eb] border-[#1d4ed8]',
      yellow: 'bg-[#fbbf24] border-[#d97706]',
      green: 'bg-[#059669] border-[#047857]'
    }
    const colorClass = colorMap[fallbackColor || 'red']
    const iconSize = size * 0.45

    let IconToUse = Question
    const lowerName = name.toLowerCase()

    if (fallbackShape === 'octagon' || lowerName.includes('stop')) IconToUse = Hand
    else if (lowerName.includes('prohibited') || lowerName.includes('no ')) IconToUse = Ban
    else if (lowerName.includes('hospital') || lowerName.includes('first aid')) IconToUse = Plus
    else if (lowerName.includes('telephone') || lowerName.includes('sos')) IconToUse = Phone
    else if (lowerName.includes('park') || lowerName.includes('stand')) IconToUse = ParkingSquare
    else if (lowerName.includes('curve') || lowerName.includes('bend')) IconToUse = AlertCircle
    else if (lowerName.includes('left')) IconToUse = ArrowLeft
    else if (lowerName.includes('right')) IconToUse = ArrowRight
    else if (lowerName.includes('ahead') || lowerName.includes('straight')) IconToUse = ArrowUp
    else if (fallbackShape === 'triangle') IconToUse = TriangleAlert
    else if (fallbackShape === 'square') IconToUse = Info
    else if (fallbackShape === 'circle') IconToUse = CircleSlash

    if (fallbackShape === 'octagon') {
      return (
        <div
          className={`flex items-center justify-center ${colorClass} text-white`}
          style={{
            width: size,
            height: size,
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
          }}
        >
          {lowerName.includes('stop') ? (
            <span className={`font-extrabold font-display uppercase ${size > 80 ? 'text-4xl' : 'text-xl'}`}>STOP</span>
          ) : (
            <IconToUse size={iconSize} strokeWidth={2.5} />
          )}
        </div>
      )
    }

    if (fallbackShape === 'triangle') {
      return (
        <div
          className="flex flex-col justify-end pb-[15%] items-center"
          style={{
            width: size,
            height: size,
            background: fallbackColor === 'red' ? '#ef4444' : '#3b82f6',
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }}
        >
          <div className="w-[85%] h-[85%] bg-white flex items-end justify-center pb-[10%] text-black" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
            <IconToUse size={iconSize} strokeWidth={3} className="mb-2" />
          </div>
        </div>
      )
    }

    if (fallbackShape === 'square') {
      return (
        <div
          className={`flex flex-col items-center justify-center ${colorClass} text-white rounded-lg relative overflow-hidden`}
          style={{ width: size, height: size, border: '4px solid white', outline: `4px solid ${fallbackColor === 'red' ? '#dc2626' : '#2563eb'}` }}
        >
          {lowerName.includes('park') || lowerName.includes('stand') ? (
            <span className={`font-extrabold font-display uppercase ${size > 80 ? 'text-6xl' : 'text-3xl'}`}>P</span>
          ) : (
            <IconToUse size={iconSize} strokeWidth={2.5} />
          )}
        </div>
      )
    }

    return (
      <div
        className="flex items-center justify-center bg-white text-black rounded-full border-[6px]"
        style={{ width: size, height: size, borderColor: fallbackColor === 'blue' ? '#2563eb' : '#dc2626' }}
      >
        {lowerName.includes('limit') ? (
          <span className={`font-extrabold font-display ${size > 80 ? 'text-5xl' : 'text-2xl'}`}>{limit}</span>
        ) : (
          <IconToUse size={iconSize} strokeWidth={2.5} className={fallbackColor === 'blue' ? 'text-blue-600' : 'text-red-600'} />
        )}
      </div>
    )
  }

  const resolvedExp = getSignExplanation(name, category, meaning, rule)
  const displayMeaning = resolvedExp.meaning
  const displaySteps = steps && steps.length > 0 ? steps : resolvedExp.steps

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full max-w-[188px] min-h-[204px] bg-surface border border-border hover:border-primary/50 rounded-2xl p-3 flex flex-col items-center justify-between gap-2 relative cursor-pointer select-none group shadow-flagship hover:shadow-flagship-hover transition-all duration-200 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
      >
        {/* Clean non-overlapping header row above sign image */}
        <div className="w-full flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-text-3 truncate">
            {category}
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold font-mono text-success bg-success/10 border border-success/25 px-1.5 py-0.5 rounded-md shrink-0">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
              Done
            </span>
          ) : (
            <span className="inline-flex items-center text-[10px] font-semibold font-mono text-text-3 bg-surface-2 border border-border px-1.5 py-0.5 rounded-md shrink-0">
              +5 XP
            </span>
          )}
        </div>

        {/* Unobstructed crisp road sign artwork */}
        <div className="w-[82px] h-[82px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-1.5 relative shrink-0 group-hover:scale-105 transition-transform duration-200">
          {renderShape(66)}
        </div>

        {/* Sign name + clear 1-line meaning preview */}
        <div className="w-full text-center flex flex-col gap-0.5">
          <span className="text-xs font-bold text-text-1 group-hover:text-primary text-center w-full line-clamp-1 transition-colors">
            {name}
          </span>
          <span className="text-[11px] text-text-2 leading-snug line-clamp-2">
            {displayMeaning}
          </span>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sign-card-modal-title"
            className="fixed inset-0 z-[500] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative w-full max-w-lg bg-surface border border-border rounded-3xl p-6 sm:p-8 overflow-hidden shadow-glass"
            >
              <button
                type="button"
                aria-label="Close sign details"
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 bg-surface-2 hover:bg-border/60 border border-border rounded-full text-text-2 hover:text-text-1 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center text-center gap-5 mt-2">
                <div className="w-[128px] h-[128px] rounded-3xl bg-white border border-slate-200 p-3 flex items-center justify-center relative shadow-sm">
                  {renderShape(104)}
                </div>

                <div className="w-full">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{category} Sign</span>
                  <h3 id="sign-card-modal-title" className="text-2xl font-bold text-text-1 font-display tracking-tight mt-1">
                    {name}
                  </h3>
                </div>

                <div className="w-full flex flex-col gap-4 text-left border-t border-border pt-5">
                  <div>
                    <h5 className="text-xs font-semibold uppercase tracking-wider text-primary">What This Sign Means</h5>
                    <p className="text-sm text-text-1 mt-1 font-body leading-relaxed">{displayMeaning}</p>
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold uppercase tracking-wider text-accent">What You Must Do</h5>
                    <div className="mt-2 flex flex-col gap-2">
                      {displaySteps.map((step, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start bg-void border border-border py-2.5 px-3.5 rounded-xl">
                          <span className="shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-sm text-text-2 leading-snug">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 w-full mt-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-colors"
                  >
                    Got It
                  </button>
                  <div className="flex-1 py-3 bg-success/10 border border-success/30 text-success font-semibold rounded-xl text-sm flex items-center justify-center gap-1.5">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Reviewed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
