"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Image as ImageIcon, Camera, ArrowRight, Car } from 'lucide-react'
import Link from 'next/link'
import { useLanguageStore } from '@/store/languageStore'

interface GalleryImage {
  id: string
  imageKey: string
  caption: string | null
  uploadedAt: string
}

interface Vehicle {
  id: string
  name: string
  type: string
  features: string[] | null
}

const DEMO_IMAGES = [
  {
    id: '1',
    captionEN: 'Student mastering parallel parking',
    captionHI: 'छात्र समानांतर पार्किंग सीखते हुए',
    captionTE: 'సమాంతర పార్కింగ్ ప్రాక్టీస్ చేస్తున్న విద్యార్థి',
    gradient: 'from-blue-500 to-cyan-400'
  },
  {
    id: '2',
    captionEN: 'Our fleet of dual-control vehicles',
    captionHI: 'हमारी डुअल-कंट्रोल प्रशिक्षण कारें',
    captionTE: 'మా డ్యూయల్-కంట్రోల్ శిక్షణ కార్లు',
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    id: '3',
    captionEN: 'RTO Exam preparation session',
    captionHI: 'RTO परीक्षा तैयारी सत्र',
    captionTE: 'RTO పరీక్ష తయారీ సెషన్',
    gradient: 'from-emerald-400 to-teal-500'
  },
  {
    id: '4',
    captionEN: 'Night driving safety course',
    captionHI: 'रात में सुरक्षित ड्राइविंग प्रशिक्षण',
    captionTE: 'రాత్రి డ్రైవింగ్ భద్రతా శిక్షణ',
    gradient: 'from-slate-800 to-slate-900'
  },
  {
    id: '5',
    captionEN: 'Highway navigation training',
    captionHI: 'हाईवे लेन और मर्जिंग प्रशिक्षण',
    captionTE: 'హైవే డ్రైవింగ్ మరియు లేన్ శిక్షణ',
    gradient: 'from-amber-400 to-orange-500'
  },
  {
    id: '6',
    captionEN: 'Celebrating successful license test',
    captionHI: 'सफल ड्राइविंग लाइसेंस टेस्ट की खुशी',
    captionTE: 'డ్రైవింగ్ టెస్ట్ విజయవంతంగా పాస్ అయిన విద్యార్థులు',
    gradient: 'from-pink-500 to-rose-500'
  },
]

const GALLERY_DICT = {
  EN: {
    badge: 'Explore our academy',
    titlePre: 'Inside',
    titleHighlight: 'Sri Guru',
    subtitle: 'Get a glimpse of our training sessions, modern dual-control vehicles, and successful students passing their driving tests.',
    tabGallery: 'Gallery',
    tabFleet: 'Our Fleet',
    noFleet: 'Fleet details coming soon!',
    ctaTitle: 'Ready to hit the road?',
    ctaSub: 'Join thousands of confident drivers who started their journey with Sri Guru Driving School.',
    ctaBtn: 'Book Your Lesson'
  },
  HI: {
    badge: 'हमारी अकादमी देखें',
    titlePre: 'श्री गुरु',
    titleHighlight: 'स्कूल के अंदर',
    subtitle: 'हमारे प्रशिक्षण सत्र, आधुनिक डुअल-कंट्रोल कारें और ड्राइविंग टेस्ट पास करने वाले सफल छात्रों की झलक देखें।',
    tabGallery: 'गैलरी',
    tabFleet: 'हमारी कारें',
    noFleet: 'कारों की जानकारी जल्द उपलब्ध होगी!',
    ctaTitle: 'गाड़ी चलाने के लिए तैयार हैं?',
    ctaSub: 'श्री गुरु ड्राइविंग स्कूल से जुड़े हजारों आत्मविश्वासपूर्ण ड्राइवरों में शामिल हों।',
    ctaBtn: 'क्लास बुक करें'
  },
  TE: {
    badge: 'మా అకాడమీ చూడండి',
    titlePre: 'శ్రీ గురు',
    titleHighlight: 'క్యాంపస్ & కార్లు',
    subtitle: 'మా డ్రైవింగ్ క్లాసులు, ఆధునిక డ్యూయల్-కంట్రోల్ కార్లు మరియు లైసెన్స్ సాధించిన విద్యార్థుల చిత్రాలను చూడండి.',
    tabGallery: 'గ్యాలరీ',
    tabFleet: 'మా కార్లు',
    noFleet: 'కార్ల వివరాలు త్వరలో వస్తాయి!',
    ctaTitle: 'రోడ్డుపై నడపడానికి సిద్ధమా?',
    ctaSub: 'శ్రీ గురు డ్రైవింగ్ స్కూల్‌తో నమ్మకంగా డ్రైవింగ్ నేర్చుకున్న వేలాది మందిలో చేరండి.',
    ctaBtn: 'క్లాస్ బుక్ చేయండి'
  }
} as const

export default function PublicGalleryPage() {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof GALLERY_DICT) || 'EN'
  const t = GALLERY_DICT[lang] || GALLERY_DICT.EN

  const [tab, setTab] = useState<'gallery' | 'fleet'>('gallery')
  const [images, setImages] = useState<GalleryImage[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/public/gallery')
      .then(res => res.json())
      .then(data => {
        setImages(data.images || [])
        setVehicles(data.vehicles || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const displayImages = images.length > 0 ? images : DEMO_IMAGES

  return (
    <div className="min-h-screen bg-transparent text-text-1 font-body selection:bg-primary/30">
      <section className="relative pt-24 md:pt-28 pb-16 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-bold mb-6 border border-blue-200/50 dark:border-blue-800/50">
            <Camera className="w-4 h-4" /> {t.badge}
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-black text-[rgb(var(--color-text-1))] tracking-tight mb-6">
            {t.titlePre} <span className="text-[rgb(var(--color-primary))]">{t.titleHighlight}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-[rgb(var(--color-text-2))] max-w-2xl mb-12">
            {t.subtitle}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex p-1.5 bg-[rgb(var(--color-surface))]/50 backdrop-blur-md rounded-2xl border border-[rgb(var(--color-border))]">
            <button onClick={() => setTab('gallery')} className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === 'gallery' ? 'bg-surface text-primary shadow-flagship' : 'text-text-2 hover:text-text-1'}`}>
              {t.tabGallery}
            </button>
            <button onClick={() => setTab('fleet')} className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === 'fleet' ? 'bg-surface text-primary shadow-flagship' : 'text-text-2 hover:text-text-1'}`}>
              {t.tabFleet}
            </button>
          </motion.div>
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="py-32 flex justify-center"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>
          ) : tab === 'gallery' ? (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {displayImages.map((img: GalleryImage & { captionHI?: string; captionTE?: string; gradient?: string }, idx) => {
                const localizedCaption = img.caption || (lang === 'HI' ? img.captionHI : lang === 'TE' ? img.captionTE : img.captionEN)
                return (
                  <motion.div
                    key={img.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx % 3) * 0.1 }}
                    className="break-inside-avoid relative group rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
                  >
                    {img.imageKey && (img.imageKey.startsWith('data:image') || img.imageKey.startsWith('http')) ? (
                      <div className="relative overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.imageKey}
                          alt={localizedCaption || 'Gallery image'}
                          className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                          style={{ minHeight: '200px' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        {localizedCaption && (
                          <div className="absolute bottom-0 inset-x-0 p-5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <p className="text-white font-bold text-base leading-snug drop-shadow">{localizedCaption}</p>
                            {img.uploadedAt && <p className="text-white/60 text-xs mt-1">{new Date(img.uploadedAt).toLocaleDateString()}</p>}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="aspect-[4/5] md:aspect-[3/4]">
                        <div className={`absolute inset-0 bg-gradient-to-br ${img.gradient || 'from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900'} group-hover:scale-105 transition-transform duration-700`} />
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                          <ImageIcon className="w-20 h-20 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                        <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <p className="text-white font-bold text-lg sm:text-xl leading-snug">{localizedCaption}</p>
                          {img.uploadedAt && <p className="text-white/60 text-xs mt-2">{new Date(img.uploadedAt).toLocaleDateString()}</p>}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {vehicles.length > 0 ? vehicles.map((v, idx) => (
                <motion.div key={v.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }} className="bg-[rgb(var(--color-surface))] rounded-3xl border border-[rgb(var(--color-border))] overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                  <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-slate-900 relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0,transparent_100%)]" />
                    <Car className="w-24 h-24 text-blue-600/20 dark:text-blue-400/20 group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg mb-4 uppercase tracking-wider">{v.type}</div>
                    <h3 className="text-2xl font-bold mb-4">{v.name}</h3>
                    {v.features && (
                      <ul className="space-y-2">
                        {v.features.map((f: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-[rgb(var(--color-text-2))]">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full py-20 text-center text-[rgb(var(--color-text-3))]">{t.noFleet}</div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 px-6 bg-blue-600 dark:bg-blue-900 text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-6">{t.ctaTitle}</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">{t.ctaSub}</p>
          <Link href="/booking" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-flagship">
            {t.ctaBtn} <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
