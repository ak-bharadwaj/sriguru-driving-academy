import React from 'react'
import { db } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { LeaderboardClient, type LeaderboardEntry } from '@/components/student/LeaderboardClient'

export default async function LeaderboardPage() {
  const session = await getServerSession(authOptions)
  const studentEmail = session?.user?.email

  let topStudents: LeaderboardEntry[] = []
  let myRank = -1
  let myStudent: { id: string; xp: number; level: number } | null = null

  try {
    const dbTop = await db.student.findMany({
      take: 10,
      orderBy: { xp: 'desc' },
      include: { user: true }
    })
    topStudents = dbTop.map((s) => ({
      id: s.id,
      xp: s.xp,
      level: s.level,
      user: { name: s.user.name, email: s.user.email }
    }))

    if (studentEmail) {
      const me = await db.user.findUnique({ where: { email: studentEmail }, include: { student: true } })
      if (me?.student) {
        myStudent = { id: me.student.id, xp: me.student.xp, level: me.student.level }
        const higherXPCount = await db.student.count({ where: { xp: { gt: me.student.xp } } })
        myRank = higherXPCount + 1
      }
    }
  } catch (err) {
    console.error('Failed to query leaderboard from DB:', err)
  }

  if (topStudents.length === 0) {
    topStudents = [
      { id: 'm-1', xp: 950, level: 7, user: { name: 'Aditya Vardhan', email: 'aditya@demo.com' } },
      { id: 'm-2', xp: 820, level: 6, user: { name: 'Priya Sharma', email: 'priya@demo.com' } },
      { id: 'm-3', xp: 780, level: 5, user: { name: 'Nikhil Reddy', email: 'nikhil@demo.com' } },
      { id: 'm-4', xp: 640, level: 4, user: { name: 'Sneha Rao', email: 'sneha@demo.com' } },
      { id: 'm-5', xp: 580, level: 4, user: { name: 'Amit Verma', email: 'amit@demo.com' } },
      { id: 'm-6', xp: 490, level: 3, user: { name: 'Meera Nair', email: 'meera@demo.com' } },
      { id: 'm-7', xp: 420, level: 3, user: { name: 'Vikramjit Rathore', email: 'vikram@demo.com' } },
      { id: 'm-8', xp: 350, level: 2, user: { name: session?.user?.name || 'Gaurav Singh', email: studentEmail || 'student@demo.com' } },
      { id: 'm-9', xp: 290, level: 2, user: { name: 'Rohan Gupta', email: 'rohan@demo.com' } },
      { id: 'm-10', xp: 210, level: 1, user: { name: 'Divya Teja', email: 'divya@demo.com' } },
    ]
    myRank = 8
    myStudent = { id: 'm-8', xp: 350, level: 2 }
  }

  return (
    <LeaderboardClient
      topStudents={topStudents}
      myRank={myRank}
      myStudent={myStudent}
      studentEmail={studentEmail}
    />
  )
}
