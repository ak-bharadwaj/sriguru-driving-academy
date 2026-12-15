import { db } from '@/lib/db'
import { getCourses, getBranding } from '@/lib/data/academyStore'
import LandingClient from './LandingClient'

// Revalidate landing page periodically instead of writing to DB on every request
export const revalidate = 300

export default async function PublicAcademyLandingPage() {
  // 1. Fetch courses and branding from the local JSON store
  const courses = getCourses()
  const branding = getBranding()

  const defaultImages = [
    {
      id: 'default-1',
      imageKey: '/images/hero-highway.jpg',
      caption: 'Dual-Control Highway & City Fleet',
    },
    {
      id: 'default-2',
      imageKey: '/images/cockpit-training.jpg',
      caption: '1-on-1 Calm Cockpit Coaching',
    },
    {
      id: 'default-3',
      imageKey: '/academy-hero.png',
      caption: 'RTO Track & Parallel Parking Practice',
    }
  ]

  // Fetch gallery images from DB without write-on-read amplification
  let gallery: { id: string; imageKey: string; caption: string | null }[] = defaultImages
  try {
    const dbGallery = await db.galleryImage.findMany({
      orderBy: { uploadedAt: 'desc' },
      take: 12,
      select: { id: true, imageKey: true, caption: true }
    })
    if (dbGallery.length > 0) {
      gallery = dbGallery
    }
  } catch (error) {
    console.error("Failed to fetch gallery from DB:", error)
  }

  return (
    <LandingClient 
      courses={courses} 
      branding={branding}
      gallery={gallery}
    />
  )
}
