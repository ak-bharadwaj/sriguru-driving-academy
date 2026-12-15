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
      imageKey: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop',
      caption: 'Advanced Simulators',
    },
    {
      id: 'default-2',
      imageKey: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1000&auto=format&fit=crop',
      caption: 'One-on-One Coaching',
    },
    {
      id: 'default-3',
      imageKey: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop',
      caption: 'Late-Model Fleet',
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
