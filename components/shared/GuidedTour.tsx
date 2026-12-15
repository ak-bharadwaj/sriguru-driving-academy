"use client"

import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'

export const GuidedTour = () => {
  const pathname = usePathname()
  const isDashboard = pathname === '/student/dashboard'

  useEffect(() => {
    const hasSeen = localStorage.getItem('sgda_has_seen_tour')
    if (!hasSeen && isDashboard) {
      const timer = setTimeout(() => {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const steps = [
          {
            element: '#nav-home',
            popover: {
              title: '1. Your Home Page',
              description: 'See your course progress, upcoming class timings, and attendance code right here.',
              side: 'top' as const,
              align: 'center' as const
            }
          },
          {
            element: '#nav-learn',
            popover: {
              title: '2. Driving Lessons & Simulators',
              description: 'Practice parallel parking, clutch balance, and step-by-step driving lessons.',
              side: 'top' as const,
              align: 'center' as const
            }
          },
          {
            element: '#nav-rto',
            popover: {
              title: '3. RTO Mock Test',
              description: 'Take official-style 15-question RTO mock exams and review road signs anytime.',
              side: 'top' as const,
              align: 'center' as const
            }
          },
          {
            element: '#nav-profile',
            popover: {
              title: '4. Your Account',
              description: 'View your earned badges, change language (EN / HI / TE), or update your settings.',
              side: 'top' as const,
              align: 'center' as const
            }
          }
        ].filter((s) => {
          if (typeof document === 'undefined') return false
          const el = document.querySelector(s.element) as HTMLElement | null
          return !!el && el.offsetParent !== null
        })

        if (steps.length === 0) {
          localStorage.setItem('sgda_has_seen_tour', 'true')
          return
        }

        const driverObj = driver({
          showProgress: true,
          animate: !prefersReduced,
          allowClose: true,
          overlayColor: 'rgba(15, 23, 42, 0.72)',
          doneBtnText: 'Got it',
          nextBtnText: 'Next',
          prevBtnText: 'Back',
          steps,
          onDestroyStarted: () => {
            localStorage.setItem('sgda_has_seen_tour', 'true')
            driverObj.destroy()
          }
        })

        driverObj.drive()
      }, 1000)

      return () => clearTimeout(timer)
    }
  }, [isDashboard])

  return (
    <style dangerouslySetInnerHTML={{ __html: `
      .driver-popover {
        background-color: rgb(var(--color-surface)) !important;
        border: 1px solid rgb(var(--color-border)) !important;
        color: rgb(var(--color-text-1)) !important;
        border-radius: 16px !important;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.16) !important;
        padding: 20px !important;
        font-family: var(--font-body) !important;
      }
      .driver-popover-title {
        font-family: var(--font-display) !important;
        font-size: 18px !important;
        font-weight: 700 !important;
        margin-bottom: 6px !important;
        color: rgb(var(--color-text-1)) !important;
      }
      .driver-popover-description {
        color: rgb(var(--color-text-2)) !important;
        font-size: 14px !important;
        line-height: 1.5 !important;
      }
      .driver-popover-footer {
        margin-top: 16px !important;
      }
      .driver-popover-progress-text {
        color: rgb(var(--color-primary)) !important;
        font-weight: 700 !important;
        font-size: 12px !important;
      }
      .driver-popover-next-btn, .driver-popover-done-btn {
        background-color: rgb(var(--color-primary)) !important;
        color: #ffffff !important;
        border: none !important;
        border-radius: 10px !important;
        padding: 8px 14px !important;
        font-weight: 600 !important;
        font-size: 13px !important;
        text-shadow: none !important;
      }
      .driver-popover-prev-btn {
        background-color: rgb(var(--color-surface-2)) !important;
        color: rgb(var(--color-text-1)) !important;
        border: 1px solid rgb(var(--color-border)) !important;
        border-radius: 10px !important;
        padding: 8px 14px !important;
        font-weight: 600 !important;
        font-size: 13px !important;
        text-shadow: none !important;
      }
    ` }} />
  )
}
