import React from 'react'
import { db } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { NotificationsClient, type NotificationItem } from '@/components/student/NotificationsClient'

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    title: 'Upcoming Session Alert',
    titleHI: 'आगामी ड्राइविंग क्लास सूचना',
    titleTE: 'రాబోయే డ్రైవింగ్ క్లాస్ సమాచారం',
    message: 'Your dual-control driving session starts in 30 minutes at Nandyal Training Ground.',
    messageHI: 'आपकी डुअल-कंट्रोल ड्राइविंग क्लास नंद्याल ट्रेनिंग ग्राउंड में 30 मिनट में शुरू होगी।',
    messageTE: 'మీ డ్యూయల్-కంట్రోల్ డ్రైవింగ్ సెషన్ నంద్యాల ట్రైనింగ్ గ్రౌండ్‌లో 30 నిమిషాల్లో ప్రారంభమవుతుంది.',
    type: 'SCHEDULE',
    isRead: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Achievement Unlocked!',
    titleHI: 'नया बैज अनलॉक हुआ!',
    titleTE: 'కొత్త బ్యాడ్జ్ సాధించారు!',
    message: 'You earned the "Smooth Operator" badge for clutch bite control.',
    messageHI: 'बेहतर क्लच कंट्रोल के लिए आपको "स्मूथ ऑपरेटर" बैज मिला है।',
    messageTE: 'క్లచ్ బైట్ కంట్రోల్‌లో ప్రతిభ చూపినందుకు "స్మూత్ ఆపరేటర్" బ్యాడ్జ్ గెలుచుకున్నారు.',
    type: 'GAMIFICATION',
    isRead: false,
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: '3',
    title: 'RTO Mock Exam Passed',
    titleHI: 'RTO मॉक परीक्षा पास',
    titleTE: 'RTO మాక్ టెస్ట్ పాస్',
    message: 'Congratulations! You scored 95% on your RTO mock exam.',
    messageHI: 'बधाई हो! आपने अपने RTO मॉक टेस्ट में 95% अंक प्राप्त किए।',
    messageTE: 'అభినందనలు! మీరు RTO మాక్ టెస్ట్‌లో 95% మార్కులు సాధించారు.',
    type: 'ACADEMIC',
    isRead: true,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: '4',
    title: 'Course Fee Received',
    titleHI: 'कोर्स फीस रसीद प्राप्त',
    titleTE: 'కోర్సు ఫీజు అందింది',
    message: 'We have received your course fee of ₹5,000. Receipt #48291.',
    messageHI: 'आपकी ₹5,000 की कोर्स फीस प्राप्त हो गई है। रसीद #48291।',
    messageTE: 'మీ ₹5,000 కోర్సు ఫీజు అందింది. రసీదు #48291.',
    type: 'SYSTEM',
    isRead: true,
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
]

export default async function NotificationsPage() {
  const session = await getServerSession(authOptions)
  let notifications: NotificationItem[] = []

  try {
    if (session?.user?.email) {
      const user = await db.user.findUnique({
        where: { email: session.user.email }
      })

      if (user) {
        const dbNotifs = await db.notification.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: 'desc' },
          take: 50
        })

        notifications = dbNotifs.map((n) => ({
          id: n.id,
          title: n.title,
          message: n.message,
          type: n.type,
          isRead: n.isRead,
          createdAt: n.createdAt.toISOString()
        }))

        await db.notification.updateMany({
          where: { userId: user.id, isRead: false },
          data: { isRead: true }
        })
      }
    }
  } catch (err) {
    console.error('Failed to query notifications from DB:', err)
  }

  if (notifications.length === 0) {
    notifications = MOCK_NOTIFICATIONS
  }

  return <NotificationsClient notifications={notifications} backHref="/student/dashboard" />
}
