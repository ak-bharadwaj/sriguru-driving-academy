"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, Edit3, X, CheckCircle, Clock, FileWarning } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useLanguageStore } from '@/store/languageStore'

interface DrivingTest {
  id: string
  testDate: string
  testCenter: string | null
  result: 'SCHEDULED' | 'PASS' | 'FAIL'
  attemptNo: number
  notes: string | null
}

const TIMELINE_DICT = {
  EN: {
    eyebrow: 'Exam Tracking',
    title: 'Your Test Timeline',
    sub: 'Track your upcoming driving tests, theoretical exams, and previous attempts. You can reschedule upcoming tests if needed.',
    loading: 'Loading timeline...',
    emptyTitle: 'No Tests Scheduled',
    emptySub: "You don't have any RTO or Driving tests scheduled yet.",
    attempt: 'Attempt',
    examTitle: 'Driving Test Exam',
    noCenter: 'RTO Center Not Assigned',
    rescheduleBtn: 'Reschedule Test',
    modalTitle: 'Reschedule Exam',
    modalSub: 'Select a new date and time for your driving test.',
    newDateLabel: 'New Date & Time',
    updating: 'Updating...',
    confirmBtn: 'Confirm Reschedule',
    toastSuccess: 'Exam rescheduled successfully!',
    toastFail: 'Failed to reschedule',
    statusMap: { SCHEDULED: 'Scheduled', PASS: 'Pass', FAIL: 'Fail' }
  },
  HI: {
    eyebrow: 'परीक्षा ट्रैकिंग',
    title: 'आपकी परीक्षा समय-सारणी',
    sub: 'अपनी आगामी ड्राइविंग और RTO परीक्षाएं देखें। आवश्यकता होने पर आगामी टेस्ट का समय बदलें।',
    loading: 'समय-सारणी लोड हो रही है...',
    emptyTitle: 'कोई परीक्षा निर्धारित नहीं है',
    emptySub: 'अभी तक कोई RTO या ड्राइविंग टेस्ट निर्धारित नहीं है।',
    attempt: 'प्रयास',
    examTitle: 'ड्राइविंग टेस्ट परीक्षा',
    noCenter: 'RTO केंद्र अभी तय नहीं है',
    rescheduleBtn: 'समय बदलें',
    modalTitle: 'परीक्षा समय बदलें',
    modalSub: 'अपनी ड्राइविंग परीक्षा के लिए नई तारीख और समय चुनें।',
    newDateLabel: 'नई तारीख व समय',
    updating: 'अपडेट हो रहा है...',
    confirmBtn: 'बदलाव की पुष्टि करें',
    toastSuccess: 'परीक्षा का समय सफलतापूर्वक बदल दिया गया!',
    toastFail: 'समय बदलने में विफल',
    statusMap: { SCHEDULED: 'निर्धारित', PASS: 'पास', FAIL: 'असफल' }
  },
  TE: {
    eyebrow: 'పరీక్ష ట్రాకింగ్',
    title: 'మీ టెస్ట్ టైమ్‌లైన్',
    sub: 'మీ రాబోయే డ్రైవింగ్ టెస్టులు మరియు గత ప్రయత్నాలను చూడండి. అవసరమైతే రాబోయే పరీక్ష తేదీని మార్చుకోండి.',
    loading: 'వివరాలు లోడ్ అవుతున్నాయి...',
    emptyTitle: 'పరీక్షలు షెడ్యూల్ కాలేదు',
    emptySub: 'ఇప్పటివరకు మీకు ఎలాంటి RTO లేదా డ్రైవింగ్ పరీక్ష షెడ్యూల్ కాలేదు.',
    attempt: 'ప్రయత్నం',
    examTitle: 'డ్రైవింగ్ టెస్ట్ పరీక్ష',
    noCenter: 'RTO కేంద్రం ఇంకా కేటాయించబడలేదు',
    rescheduleBtn: 'తేదీ మార్చండి',
    modalTitle: 'పరీక్ష తేదీ మార్చండి',
    modalSub: 'మీ డ్రైవింగ్ టెస్ట్ కోసం కొత్త తేదీ మరియు సమయం ఎంచుకోండి.',
    newDateLabel: 'కొత్త తేదీ & సమయం',
    updating: 'అప్‌డేట్ అవుతోంది...',
    confirmBtn: 'మార్పును నిర్ధారించండి',
    toastSuccess: 'పరీక్ష తేదీ విజయవంతంగా మార్చబడింది!',
    toastFail: 'మార్చడం విఫలమైంది',
    statusMap: { SCHEDULED: 'షెడ్యూల్', PASS: 'పాస్', FAIL: 'ఫెయిల్' }
  }
}

export default function StudentTimelinePage() {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof TIMELINE_DICT) || 'EN'
  const t = TIMELINE_DICT[lang] || TIMELINE_DICT.EN

  const [tests, setTests] = useState<DrivingTest[]>([])
  const [loading, setLoading] = useState(true)

  const [editTest, setEditTest] = useState<DrivingTest | null>(null)
  const [newDate, setNewDate] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchTests()
  }, [])

  const fetchTests = async () => {
    try {
      const res = await fetch('/api/student/timeline')
      if (res.ok) {
        const data = await res.json()
        setTests(data)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleReschedule = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editTest || !newDate) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/student/timeline', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testId: editTest.id, newDate })
      })
      if (res.ok) {
        await fetchTests()
        setEditTest(null)
        toast.success(t.toastSuccess)
      } else {
        const err = await res.json()
        toast.error(err.error || t.toastFail)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-void text-text-1 font-body px-4 sm:px-6 pt-8 pb-28 md:pt-12">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <span className="text-xs font-mono tracking-widest uppercase text-accent">{t.eyebrow}</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold mt-2 mb-3 text-text-1">{t.title}</h1>
          <p className="text-text-2 text-sm max-w-lg">{t.sub}</p>
        </header>

        {loading ? (
          <div className="text-center text-text-3 py-20">{t.loading}</div>
        ) : tests.length === 0 ? (
          <div className="text-center py-20 border border-border border-dashed rounded-2xl bg-surface/50">
            <Calendar className="w-10 h-10 text-text-3 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-bold">{t.emptyTitle}</h3>
            <p className="text-sm text-text-3 mt-2">{t.emptySub}</p>
          </div>
        ) : (
          <div className="relative border-l border-border/60 ml-4 md:ml-6 pl-6 md:pl-10 space-y-12">
            {tests.map((test, idx) => {
              const dateObj = new Date(test.testDate)
              return (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  <div className={`absolute -left-[35px] md:-left-[51px] w-6 h-6 rounded-full border-4 border-void flex items-center justify-center ${
                    test.result === 'PASS' ? 'bg-success' :
                    test.result === 'FAIL' ? 'bg-danger' :
                    'bg-primary'
                  }`}>
                    {test.result === 'PASS' && <CheckCircle className="w-3 h-3 text-white" />}
                    {test.result === 'FAIL' && <FileWarning className="w-3 h-3 text-white" />}
                    {test.result === 'SCHEDULED' && <Clock className="w-3 h-3 text-white" />}
                  </div>

                  <div className={`bg-surface border ${
                    test.result === 'SCHEDULED' ? 'border-primary/50' : 'border-border'
                  } rounded-2xl p-6 shadow-lg`}>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                            test.result === 'PASS' ? 'bg-success/20 text-success' :
                            test.result === 'FAIL' ? 'bg-danger/20 text-danger' :
                            'bg-primary/20 text-primary'
                          }`}>
                            {t.statusMap[test.result] || test.result}
                          </span>
                          <span className="text-xs text-text-3 font-mono">{t.attempt} #{test.attemptNo}</span>
                        </div>
                        <h3 className="text-xl font-bold font-display text-text-1">{t.examTitle}</h3>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-xl font-bold text-accent">{dateObj.toLocaleDateString()}</div>
                        <div className="text-sm text-text-3">{dateObj.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-text-2 mb-4 bg-void/50 p-3 rounded-lg border border-border/50">
                      <MapPin className="w-4 h-4 text-text-3" />
                      <span>{test.testCenter || t.noCenter}</span>
                    </div>

                    {test.notes && (
                      <p className="text-sm text-text-3 mb-4 italic">&ldquo;{test.notes}&rdquo;</p>
                    )}

                    {test.result === 'SCHEDULED' && (
                      <button
                        onClick={() => {
                          setEditTest(test)
                          setNewDate(new Date(test.testDate).toISOString().slice(0, 16))
                        }}
                        className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                        {t.rescheduleBtn}
                      </button>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {editTest && (
          <div className="fixed inset-0 z-[500] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-surface border border-border rounded-[24px] p-8 max-w-md w-full relative"
            >
              <button
                onClick={() => setEditTest(null)}
                className="absolute top-4 right-4 text-text-3 hover:text-text-1"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold font-display mb-2">{t.modalTitle}</h2>
              <p className="text-sm text-text-2 mb-6">{t.modalSub}</p>

              <form onSubmit={handleReschedule} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="reschedule-datetime" className="text-xs font-bold uppercase text-text-3">{t.newDateLabel}</label>
                  <input
                    id="reschedule-datetime"
                    type="datetime-local"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="bg-surface-2 border border-border rounded-xl p-3 text-text-1 focus:outline-none focus:border-primary"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 disabled:opacity-50"
                >
                  {submitting ? t.updating : t.confirmBtn}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
