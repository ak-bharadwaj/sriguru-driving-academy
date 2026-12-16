"use client"

import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'

export const GuidedTour = () => {
  const pathname = usePathname()
  const isDashboard = pathname === '/dashboard'

  useEffect(() => {
    const hasSeen = localStorage.getItem('sgda_has_seen_tour')
    if (!hasSeen && isDashboard) {
      // Small delay to let the UI mount
      const timer = setTimeout(() => {
        const driverObj = driver({
          showProgress: true,
          animate: true,
          allowClose: true,
          overlayColor: 'rgba(5, 5, 5, 0.85)', // Darker, premium backdrop
          doneBtnText: 'Finish',
          nextBtnText: 'Next',
          prevBtnText: 'Back',
          steps: [
            {
              element: '#nav-home',
              popover: {
                title: 'Your Command Center',
                description: 'Welcome! This is your main dashboard. Track your upcoming sessions, view your roadmap progress, and check for RTO exam dates here.',
                side: 'top',
                align: 'center'
              }
            },
            {
              element: '#nav-learn',
              popover: {
                title: 'Driving Practice & Simulators',
                description: 'Tap here to open step-by-step driving lessons, interactive parking simulators, and road sign guides.',
                side: 'top',
                align: 'center'
              }
            },
            {
              element: '#nav-rto',
              popover: {
                title: 'RTO Mock Test',
                description: 'Take realistic timed mock exams matching Indian RTO rules and spot topics you need to practice.',
                side: 'top',
                align: 'center'
              }
            },
            {
              element: '#nav-analysis',
              popover: {
                title: 'Rankings & Progress',
                description: 'See how your learning progress and practice XP compare with other learners.',
                side: 'top',
                align: 'center'
              }
            },
            {
              element: '#nav-profile',
              popover: {
                title: 'Your Profile',
                description: 'Manage your account settings, earned badges, and language or theme preferences.',
                side: 'top',
                align: 'center'
              }
            }
          ],
          onDestroyStarted: () => {
            localStorage.setItem('sgda_has_seen_tour', 'true')
            driverObj.destroy()
          },
        })

        driverObj.drive()
      }, 1000)

      return () => {
        clearTimeout(timer)
      }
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
    `}} />
  )
}
