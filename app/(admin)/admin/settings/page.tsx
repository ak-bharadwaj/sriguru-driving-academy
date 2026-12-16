"use client"

import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Settings, Upload, Save, CheckCircle2, Building2, Image as ImageIcon } from 'lucide-react'
import { useSettingsStore } from '@/store/settingsStore'
import { useLanguageStore } from '@/store/languageStore'

const SETTINGS_DICT = {
  EN: {
    eyebrow: 'Admin Portal',
    title: 'Platform Settings',
    sub: 'Configure global branding, academy name, and platform-wide defaults reflected across the website and student certificates.',
    nameLabel: 'Academy Name',
    nameHint: 'This name appears in navigation bars and on official certificates.',
    logoLabel: 'Official Logo',
    change: 'Change',
    uploadBtn: 'Upload New Image',
    logoHint: 'Recommended size: 256x256px (PNG, JPG, SVG). Transparent PNG works best.',
    removeLogo: 'Remove Logo',
    socialLabel: 'Social Branding Channels',
    saved: 'Settings Saved',
    saveBtn: 'Save Changes'
  },
  HI: {
    eyebrow: 'एडमिन पोर्टल',
    title: 'प्लेटफ़ॉर्म सेटिंग्स',
    sub: 'स्कूल का नाम, लोगो और सोशल लिंक अपडेट करें जो पूरी वेबसाइट व प्रमाणपत्रों पर दिखेंगे।',
    nameLabel: 'अकादमी का नाम',
    nameHint: 'यह नाम नेविगेशन बार और आधिकारिक प्रमाणपत्रों पर दिखाई देगा।',
    logoLabel: 'आधिकारिक लोगो',
    change: 'बदलें',
    uploadBtn: 'नई छवि अपलोड करें',
    logoHint: 'अनुशंसित आकार: 256x256px (PNG, JPG, SVG)।',
    removeLogo: 'लोगो हटाएं',
    socialLabel: 'सोशल मीडिया लिंक',
    saved: 'सेटिंग्स सहेजी गईं',
    saveBtn: 'बदलाव सहेजें'
  },
  TE: {
    eyebrow: 'అడ్మిన్ పోర్టల్',
    title: 'ప్లాట్‌ఫారమ్ సెట్టింగ్స్',
    sub: 'అకాడమీ పేరు, లోగో మరియు సోషల్ మీడియా లింకులను ఇక్కడ అప్‌డేట్ చేయండి.',
    nameLabel: 'అకాడమీ పేరు',
    nameHint: 'ఈ పేరు నావిగేషన్ బార్ మరియు విద్యార్థి సర్టిఫికెట్లపై కనిపిస్తుంది.',
    logoLabel: 'అధికారిక లోగో',
    change: 'మార్చండి',
    uploadBtn: 'కొత్త చిత్రం అప్‌లోడ్',
    logoHint: 'సూచించిన పరిమాణం: 256x256px (PNG, JPG, SVG).',
    removeLogo: 'లోగో తొలగించండి',
    socialLabel: 'సోషల్ మీడియా లింకులు',
    saved: 'సెట్టింగ్స్ సేవ్ అయ్యాయి',
    saveBtn: 'మార్పులు సేవ్ చేయండి'
  }
} as const

export default function SettingsPage() {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof SETTINGS_DICT) || 'EN'
  const t = SETTINGS_DICT[lang] || SETTINGS_DICT.EN

  const {
    academyName,
    logoUrl,
    instagramUrl,
    facebookUrl,
    twitterUrl,
    setAcademyName,
    setLogoUrl,
    setInstagramUrl,
    setFacebookUrl,
    setTwitterUrl
  } = useSettingsStore()

  const [localName, setLocalName] = useState(academyName)
  const [localLogo, setLocalLogo] = useState<string | null>(logoUrl)
  const [localInstagram, setLocalInstagram] = useState(instagramUrl)
  const [localFacebook, setLocalFacebook] = useState(facebookUrl)
  const [localTwitter, setLocalTwitter] = useState(twitterUrl)
  const [isSaved, setIsSaved] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setLocalLogo(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    setAcademyName(localName)
    setLogoUrl(localLogo)
    setInstagramUrl(localInstagram)
    setFacebookUrl(localFacebook)
    setTwitterUrl(localTwitter)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-void text-text-1 font-body p-6 lg:p-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <header className="mb-10">
          <div className="flex items-center gap-3 text-primary mb-2">
            <Settings className="w-6 h-6" />
            <span className="text-xs font-mono uppercase tracking-widest font-bold">{t.eyebrow}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-1 font-display tracking-tight uppercase">
            {t.title}
          </h1>
          <p className="text-text-2 mt-2 text-sm max-w-xl">{t.sub}</p>
        </header>

        <div className="bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-flagship flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <label htmlFor="settings-academy-name" className="flex items-center gap-2 text-sm font-bold text-text-1 uppercase tracking-wider font-mono">
              <Building2 className="w-4 h-4 text-primary" />
              {t.nameLabel}
            </label>
            <input
              id="settings-academy-name"
              type="text"
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              placeholder="Sri Guru Driving School"
              className="bg-void border border-border rounded-xl px-5 py-3.5 text-text-1 focus:outline-none focus:border-primary/50 transition-colors"
            />
            <p className="text-[10px] text-text-3 font-mono">{t.nameHint}</p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="flex items-center gap-2 text-sm font-bold text-text-1 uppercase tracking-wider font-mono">
              <ImageIcon className="w-4 h-4 text-primary" />
              {t.logoLabel}
            </span>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-border bg-void flex items-center justify-center overflow-hidden shrink-0 relative group">
                {localLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={localLogo} alt="Academy Logo" className="w-full h-full object-contain p-2" />
                ) : (
                  <ImageIcon className="w-8 h-8 text-text-3 opacity-50" />
                )}

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-void/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer backdrop-blur-sm"
                >
                  <Upload className="w-6 h-6 text-primary mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-text-1">{t.change}</span>
                </div>
              </div>

              <div className="flex-1">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/png, image/jpeg, image/svg+xml"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-surface-2 hover:bg-void border border-border text-text-1 px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 mb-2"
                >
                  <Upload className="w-4 h-4" />
                  {t.uploadBtn}
                </button>
                <p className="text-[10px] text-text-3 font-mono leading-relaxed">{t.logoHint}</p>
                {localLogo && (
                  <button
                    onClick={() => setLocalLogo(null)}
                    className="text-[10px] text-danger font-mono mt-2 transition-colors uppercase tracking-wider font-bold"
                  >
                    {t.removeLogo}
                  </button>
                )}
              </div>
            </div>
          </div>

          <hr className="border-border my-2" />

          <div className="flex flex-col gap-6 text-left">
            <span className="flex items-center gap-2 text-sm font-bold text-text-1 uppercase tracking-wider font-mono">
              {t.socialLabel}
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="settings-ig" className="text-xs font-semibold text-text-2 font-mono">Instagram URL</label>
                <input
                  id="settings-ig"
                  type="text"
                  value={localInstagram}
                  onChange={(e) => setLocalInstagram(e.target.value)}
                  placeholder="https://instagram.com/yourhandle"
                  className="bg-void border border-border rounded-xl px-4 py-3 text-xs text-text-1 focus:outline-none focus:border-primary/50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="settings-fb" className="text-xs font-semibold text-text-2 font-mono">Facebook URL</label>
                <input
                  id="settings-fb"
                  type="text"
                  value={localFacebook}
                  onChange={(e) => setLocalFacebook(e.target.value)}
                  placeholder="https://facebook.com/yourhandle"
                  className="bg-void border border-border rounded-xl px-4 py-3 text-xs text-text-1 focus:outline-none focus:border-primary/50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="settings-tw" className="text-xs font-semibold text-text-2 font-mono">Twitter / X URL</label>
                <input
                  id="settings-tw"
                  type="text"
                  value={localTwitter}
                  onChange={(e) => setLocalTwitter(e.target.value)}
                  placeholder="https://x.com/yourhandle"
                  className="bg-void border border-border rounded-xl px-4 py-3 text-xs text-text-1 focus:outline-none focus:border-primary/50"
                />
              </div>
            </div>
          </div>

          <hr className="border-border my-2" />

          <div className="flex justify-end items-center gap-4">
            {isSaved && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-1.5 text-success text-xs font-bold uppercase tracking-wider"
              >
                <CheckCircle2 className="w-4 h-4" />
                {t.saved}
              </motion.span>
            )}
            <button
              onClick={handleSave}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3.5 rounded-xl font-bold transition-all flex items-center gap-2 shadow-flagship"
            >
              <Save className="w-5 h-5" />
              {t.saveBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
