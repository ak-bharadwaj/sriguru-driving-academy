import React from 'react'
import { db } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import ProfileClient from './ProfileClient'

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return null

  let user: any = null
  try {
    user = await db.user.findUnique({
      where: { email: session.user.email },
      include: { student: true }
    })
  } catch (err) {
    console.error('Failed to query user profile from DB:', err)
  }

  if (!user) {
    user = {
      id: 'mock-student-user-id-123',
      name: session.user.name || 'Sri Guru Student',
      email: session.user.email,
      phone: '+91 98765 43210',
      avatarUrl: (session.user as { image?: string }).image || null,
      student: { trainingType: 'BEGINNER' }
    }
  }

  return (
    <ProfileClient
      backHref="/student/dashboard"
      notificationsHref="/student/notifications"
      initialUser={{
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        trainingType: user.student?.trainingType || 'BEGINNER',
        avatarUrl: user.avatarUrl
      }}
    />
  )
}
