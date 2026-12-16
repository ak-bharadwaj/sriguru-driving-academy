"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Edit2, Save, X, Loader2, Camera, Shield, User, LogOut, Upload, Bell, ArrowLeft } from 'lucide-react'
import { updateProfile, updateAvatar, changePassword } from './actions'
import { signOut } from 'next-auth/react'
import toast from 'react-hot-toast'
import { useUploadThing } from '@/lib/uploadthing'
import { useLanguageStore } from '@/store/languageStore'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { LanguageToggle } from '@/components/shared/LanguageToggle'

interface ProfileClientProps {
  initialUser: {
    id: string
    name: string
    email: string
    phone: string | null
    trainingType: string
    avatarUrl?: string | null
  }
  backHref?: string
  notificationsHref?: string
}

const PROFILE_DICT = {
  EN: {
    settings: 'Profile & Settings',
    userId: 'User ID:',
    userInfo: 'User Information',
    pic: 'Profile Picture',
    picHint: 'Visible to instructors & admins',
    name: 'Name:',
    email: 'Email:',
    phone: 'Phone:',
    notProvided: 'Not provided',
    course: 'Course:',
    regNo: 'Reg No:',
    trainingSuffix: 'Training',
    updatePic: 'Update Profile Picture',
    uploading: 'Uploading to cloud...',
    clickUpload: 'Click to upload new photo',
    fileHint: 'Max 4MB. PNG, JPG or WEBP.',
    security: 'Security',
    changePass: 'Change Password',
    newPass: 'New Password:',
    newPassPh: 'Enter new password',
    confirmPass: 'Confirm Password:',
    confirmPassPh: 'Confirm new password',
    logout: 'Logout',
    privacy: 'Privacy Policy',
    toastSaved: 'Profile saved successfully!',
    toastSaveErr: 'Failed to save profile.',
    toastPicOk: 'Profile picture updated!',
    toastPassMismatch: 'Passwords do not match!',
    toastPassLen: 'Password must be at least 6 characters!',
    toastPassOk: 'Password changed successfully!',
    trainingTypes: { BEGINNER: 'Beginner', ADVANCED: 'Advanced', RTO_FAST_TRACK: 'RTO Fast Track' }
  },
  HI: {
    settings: 'प्रोफ़ाइल और सेटिंग्स',
    userId: 'यूजर आईडी:',
    userInfo: 'व्यक्तिगत जानकारी',
    pic: 'प्रोफ़ाइल फोटो',
    picHint: 'प्रशिक्षकों और एडमिन को दिखाई देती है',
    name: 'नाम:',
    email: 'ईमेल:',
    phone: 'फ़ोन:',
    notProvided: 'उपलब्ध नहीं',
    course: 'कोर्स:',
    regNo: 'रजि. नं:',
    trainingSuffix: 'प्रशिक्षण',
    updatePic: 'प्रोफ़ाइल फोटो बदलें',
    uploading: 'अपलोड हो रहा है...',
    clickUpload: 'नई फोटो चुनने के लिए टैप करें',
    fileHint: 'अधिकतम 4MB • PNG, JPG या WEBP',
    security: 'सुरक्षा',
    changePass: 'पासवर्ड बदलें',
    newPass: 'नया पासवर्ड:',
    newPassPh: 'नया पासवर्ड लिखें',
    confirmPass: 'पासवर्ड की पुष्टि:',
    confirmPassPh: 'नया पासवर्ड दोबारा लिखें',
    logout: 'लॉग आउट',
    privacy: 'गोपनीयता नीति',
    toastSaved: 'प्रोफ़ाइल सफलतापूर्वक सहेजी गई!',
    toastSaveErr: 'प्रोफ़ाइल सहेजने में विफल।',
    toastPicOk: 'प्रोफ़ाइल फोटो अपडेट हो गई!',
    toastPassMismatch: 'दोनों पासवर्ड मेल नहीं खाते!',
    toastPassLen: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए!',
    toastPassOk: 'पासवर्ड सफलतापूर्वक बदल दिया गया!',
    trainingTypes: { BEGINNER: 'शुरुआती', ADVANCED: 'एडवांस्ड', RTO_FAST_TRACK: 'RTO फास्ट ट्रैक' }
  },
  TE: {
    settings: 'ప్రొఫైల్ & సెట్టింగ్స్',
    userId: 'యూజర్ ID:',
    userInfo: 'వినియోగదారు సమాచారం',
    pic: 'ప్రొఫైల్ ఫోటో',
    picHint: 'శిక్షకులు మరియు అడ్మిన్లకు కనిపిస్తుంది',
    name: 'పేరు:',
    email: 'ఇమెయిల్:',
    phone: 'ఫోన్:',
    notProvided: 'అందించలేదు',
    course: 'కోర్సు:',
    regNo: 'రిజి. నం:',
    trainingSuffix: 'శిక్షణ',
    updatePic: 'ప్రొఫైల్ ఫోటో మార్చండి',
    uploading: 'అప్‌లోడ్ అవుతోంది...',
    clickUpload: 'కొత్త ఫోటో అప్‌లోడ్ చేయండి',
    fileHint: 'గరిష్టంగా 4MB • PNG, JPG లేదా WEBP',
    security: 'భద్రత',
    changePass: 'పాస్‌వర్డ్ మార్చండి',
    newPass: 'కొత్త పాస్‌వర్డ్:',
    newPassPh: 'కొత్త పాస్‌వర్డ్ నమోదు చేయండి',
    confirmPass: 'పాస్‌వర్డ్ నిర్ధారణ:',
    confirmPassPh: 'పాస్‌వర్డ్ మళ్ళీ నమోదు చేయండి',
    logout: 'లాగ్ అవుట్',
    privacy: 'గోప్యతా విధానం',
    toastSaved: 'ప్రొఫైల్ సేవ్ చేయబడింది!',
    toastSaveErr: 'ప్రొఫైల్ సేవ్ చేయడం విఫలమైంది.',
    toastPicOk: 'ప్రొఫైల్ ఫోటో అప్‌డేట్ చేయబడింది!',
    toastPassMismatch: 'పాస్‌వర్డ్‌లు సరిపోలడం లేదు!',
    toastPassLen: 'పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి!',
    toastPassOk: 'పాస్‌వర్డ్ విజయవంతంగా మార్చబడింది!',
    trainingTypes: { BEGINNER: 'బిగినర్', ADVANCED: 'అడ్వాన్స్‌డ్', RTO_FAST_TRACK: 'RTO ఫాస్ట్ ట్రాక్' }
  }
} as const

export default function ProfileClient({
  initialUser,
  backHref = '/student/dashboard',
  notificationsHref = '/student/notifications'
}: ProfileClientProps) {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof PROFILE_DICT) || 'EN'
  const t = PROFILE_DICT[lang] || PROFILE_DICT.EN

  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: initialUser.name,
    phone: initialUser.phone || ''
  })
  const [avatarUrl, setAvatarUrl] = useState(initialUser.avatarUrl || null)
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false)

  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ newPassword: '', confirmPassword: '' })
  const [isPasswordSaving, setIsPasswordSaving] = useState(false)

  const { startUpload } = useUploadThing('profilePicture', {
    onClientUploadComplete: async (res) => {
      const url = res?.[0]?.url
      if (url) {
        try {
          const updateRes = await updateAvatar(url)
          if (updateRes.success) {
            setAvatarUrl(url)
            toast.success(t.toastPicOk)
          } else {
            toast.error(t.toastSaveErr)
          }
        } catch {
          toast.error(t.toastSaveErr)
        }
      }
      setIsUploadingAvatar(false)
    },
    onUploadError: (err) => {
      toast.error(err.message)
      setIsUploadingAvatar(false)
    }
  })

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsUploadingAvatar(true)
    await startUpload([file])
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const res = await updateProfile(formData)
      if (res.success) {
        setIsEditing(false)
        toast.success(t.toastSaved)
      } else {
        toast.error(res.error || t.toastSaveErr)
      }
    } catch {
      toast.error(t.toastSaveErr)
    } finally {
      setIsSaving(false)
    }
  }

  const handlePasswordSave = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error(t.toastPassMismatch)
      return
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error(t.toastPassLen)
      return
    }

    setIsPasswordSaving(true)
    try {
      const res = await changePassword(passwordForm.newPassword)
      if (res.success) {
        toast.success(t.toastPassOk)
        setIsChangingPassword(false)
        setPasswordForm({ newPassword: '', confirmPassword: '' })
      } else {
        toast.error(res.error || t.toastSaveErr)
      }
    } catch {
      toast.error(t.toastSaveErr)
    } finally {
      setIsPasswordSaving(false)
    }
  }

  const courseLabel =
    t.trainingTypes[initialUser.trainingType as keyof typeof t.trainingTypes] || initialUser.trainingType

  return (
    <div className="min-h-screen bg-[rgb(var(--color-void))] font-body text-[rgb(var(--color-text-1))] pb-28">
      <div className="bg-[rgb(var(--color-primary))] rounded-b-[40px] pt-10 pb-32 px-6 relative overflow-hidden text-white shadow-md">
        <div className="max-w-md mx-auto relative z-10">
          <div className="flex justify-between items-center mb-8 relative z-50">
            <Link href={backHref} aria-label="Back to dashboard" className="p-2 hover:bg-white/10 rounded-xl transition">
              <ArrowLeft className="w-6 h-6 text-white" />
            </Link>
            <h1 className="text-lg font-bold font-display">{t.settings}</h1>
            <div className="flex items-center gap-1.5 p-1 bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg">
              <ThemeToggle />
              <LanguageToggle dropdownDirection="down" />
              <Link href={notificationsHref} aria-label="Notifications" className="p-2 hover:bg-white/20 rounded-xl transition cursor-pointer flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full overflow-hidden border-[4px] border-white/30 shadow-lg relative">
              {avatarUrl ? (
                <Image src={avatarUrl} alt={formData.name} fill sizes="96px" className="object-cover" />
              ) : (
                <div className="w-full h-full bg-white/20 flex items-center justify-center text-white text-3xl font-bold">
                  {formData.name.charAt(0)}
                </div>
              )}
            </div>

            <h2 className="text-xl font-bold font-display mt-4">{formData.name}</h2>
            <p className="text-white/80 text-sm font-medium mt-0.5">{t.userId} {initialUser.id.substring(0, 8)}</p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-5 -mt-16 relative z-10 flex flex-col gap-6">
        <div className="bg-[rgb(var(--color-surface))] rounded-[28px] shadow-app p-6 border border-[rgb(var(--color-border))] relative z-10 transition-colors duration-300">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold font-display text-[rgb(var(--color-text-1))]">{t.userInfo}</h3>

            {isEditing ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Cancel profile editing"
                  onClick={() => {
                    setIsEditing(false)
                    setFormData({ name: initialUser.name, phone: initialUser.phone || '' })
                  }}
                  disabled={isSaving}
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center border-2 border-[rgb(var(--color-text-3))] rounded-full text-[rgb(var(--color-text-3))] hover:bg-[rgb(var(--color-text-3))]/10 transition disabled:opacity-50"
                >
                  <X className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Save profile changes"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center border-2 border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary))] rounded-full text-white hover:bg-[rgb(var(--color-primary))]/90 transition disabled:opacity-50"
                >
                  {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-label="Edit profile information"
                onClick={() => setIsEditing(true)}
                className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center border-2 border-[rgb(var(--color-primary))] rounded-full text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary))]/10 transition"
              >
                <Edit2 className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4 mb-2">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt="Profile"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[rgb(var(--color-primary))]"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-[rgb(var(--color-void))] border-2 border-dashed border-[rgb(var(--color-border))] flex items-center justify-center text-[rgb(var(--color-text-3))]">
                  <User className="w-6 h-6" />
                </div>
              )}
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[rgb(var(--color-text-1))]">{t.pic}</span>
                <span className="text-[10px] text-[rgb(var(--color-text-3))] font-mono">{t.picHint}</span>
              </div>
            </div>

            <div className="flex justify-between items-center border-b border-[rgb(var(--color-border))] pb-4">
              <span className="text-sm font-semibold text-[rgb(var(--color-text-2))]">{t.name}</span>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="text-sm text-[rgb(var(--color-text-1))] font-medium text-right bg-[rgb(var(--color-void))] border border-[rgb(var(--color-border))] rounded-lg px-3 py-1 outline-none focus:border-[rgb(var(--color-primary))]"
                />
              ) : (
                <span className="text-sm text-[rgb(var(--color-text-1))] font-medium">{formData.name}</span>
              )}
            </div>

            <div className="flex justify-between items-center border-b border-[rgb(var(--color-border))] pb-4">
              <span className="text-sm font-semibold text-[rgb(var(--color-text-2))]">{t.email}</span>
              <span className="text-sm text-[rgb(var(--color-text-3))] font-medium truncate max-w-[200px]">{initialUser.email}</span>
            </div>

            <div className="flex justify-between items-center border-b border-[rgb(var(--color-border))] pb-4">
              <span className="text-sm font-semibold text-[rgb(var(--color-text-2))]">{t.phone}</span>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={t.notProvided}
                  className="text-sm text-[rgb(var(--color-text-1))] font-medium text-right bg-[rgb(var(--color-void))] border border-[rgb(var(--color-border))] rounded-lg px-3 py-1 outline-none focus:border-[rgb(var(--color-primary))]"
                />
              ) : (
                <span className="text-sm text-[rgb(var(--color-text-1))] font-medium">{formData.phone || t.notProvided}</span>
              )}
            </div>

            <div className="flex justify-between items-center border-b border-[rgb(var(--color-border))] pb-4">
              <span className="text-sm font-semibold text-[rgb(var(--color-text-2))]">{t.course}</span>
              <span className="text-sm text-[rgb(var(--color-text-1))] font-medium text-right max-w-[180px] truncate">{courseLabel} {t.trainingSuffix}</span>
            </div>

            <div className="flex justify-between items-center pb-4 border-b border-[rgb(var(--color-border))]">
              <span className="text-sm font-semibold text-[rgb(var(--color-text-2))]">{t.regNo}</span>
              <span className="text-sm text-[rgb(var(--color-text-1))] font-medium">{initialUser.id.substring(0, 8)}</span>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <span className="text-sm font-semibold text-[rgb(var(--color-text-2))] flex items-center gap-2">
                <Camera className="w-4 h-4" /> {t.updatePic}
              </span>
              <label
                className={`flex items-center justify-center gap-3 w-full py-3 px-4 rounded-2xl cursor-pointer border-2 border-dashed transition-all ${
                  isUploadingAvatar
                    ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary))]/10 cursor-wait'
                    : 'border-[rgb(var(--color-border))] bg-[rgb(var(--color-void))] hover:border-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary))]/5'
                }`}
              >
                {isUploadingAvatar ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-[rgb(var(--color-primary))]" />
                    <span className="text-sm text-[rgb(var(--color-primary))] font-semibold">{t.uploading}</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 text-[rgb(var(--color-text-3))]" />
                    <span className="text-sm text-[rgb(var(--color-text-2))] font-medium">{t.clickUpload}</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handleAvatarUpload} disabled={isUploadingAvatar} className="hidden" />
              </label>
              <p className="text-[10px] text-[rgb(var(--color-text-3))] font-mono">{t.fileHint}</p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[rgb(var(--color-border))]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-display text-[rgb(var(--color-text-1))] flex items-center gap-2">
                <Shield className="w-5 h-5 text-[rgb(var(--color-primary))]" /> {t.security}
              </h3>

              {isChangingPassword ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Cancel password change"
                    onClick={() => {
                      setIsChangingPassword(false)
                      setPasswordForm({ newPassword: '', confirmPassword: '' })
                    }}
                    disabled={isPasswordSaving}
                    className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center border-2 border-[rgb(var(--color-text-3))] rounded-full text-[rgb(var(--color-text-3))] hover:bg-[rgb(var(--color-text-3))]/10 transition disabled:opacity-50"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Save new password"
                    onClick={handlePasswordSave}
                    disabled={isPasswordSaving}
                    className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center border-2 border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary))] rounded-full text-white hover:bg-[rgb(var(--color-primary))]/90 transition disabled:opacity-50"
                  >
                    {isPasswordSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsChangingPassword(true)}
                  className="px-4 py-2 text-sm font-bold border-2 border-[rgb(var(--color-primary))] rounded-full text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary))]/10 transition"
                >
                  {t.changePass}
                </button>
              )}
            </div>

            {isChangingPassword && (
              <div className="flex flex-col gap-4 bg-[rgb(var(--color-void))] border border-[rgb(var(--color-border))] rounded-2xl p-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="profile-new-password" className="text-sm font-semibold text-[rgb(var(--color-text-2))]">{t.newPass}</label>
                  <input
                    id="profile-new-password"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    placeholder={t.newPassPh}
                    className="text-sm text-[rgb(var(--color-text-1))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg px-4 py-2.5 outline-none focus:border-[rgb(var(--color-primary))]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="profile-confirm-password" className="text-sm font-semibold text-[rgb(var(--color-text-2))]">{t.confirmPass}</label>
                  <input
                    id="profile-confirm-password"
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    placeholder={t.confirmPassPh}
                    className="text-sm text-[rgb(var(--color-text-1))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg px-4 py-2.5 outline-none focus:border-[rgb(var(--color-primary))]"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-[rgb(var(--color-border))] flex flex-col items-center gap-4">
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-full font-bold transition-colors"
            >
              <LogOut className="w-5 h-5" /> {t.logout}
            </button>
            <Link href="/privacy" className="text-xs text-text-3 hover:text-primary font-medium transition-colors">
              {t.privacy}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
