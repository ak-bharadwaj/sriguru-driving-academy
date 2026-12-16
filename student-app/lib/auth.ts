import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import { db as prisma } from '@/lib/db'
import bcrypt from 'bcryptjs'

// Simple in-memory rate limiting map
const loginAttempts = new Map<string, { count: number; timestamp: number }>()
const MAX_ATTEMPTS = 5
const LOCKOUT_MINUTES = 15

export const authOptions: NextAuthOptions = {
  providers: [
    // Google OAuth Provider - users auto-created as STUDENT on first sign-in
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      authorization: {
        params: {
          prompt: 'select_account'
        }
      }
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'student@sriguru.com' },
        password: { label: 'Password', type: 'password' },
        name: { label: 'Name', type: 'text' },
        avatarUrl: { label: 'AvatarUrl', type: 'text' },
        isGoogleNative: { label: 'IsGoogleNative', type: 'text' },
        idToken: { label: 'IdToken', type: 'text' }
      },
      async authorize(credentials) {
        if (credentials?.isGoogleNative === 'true' && credentials?.email && credentials?.idToken) {
          const email = credentials.email.trim().toLowerCase()
          try {
            const tokenRes = await fetch(
              `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credentials.idToken)}`
            )
            if (!tokenRes.ok) throw new Error('Invalid Google ID token')
            const tokenData = await tokenRes.json()
            if (tokenData.email?.toLowerCase() !== email || tokenData.email_verified !== 'true') {
              throw new Error('Google email mismatch')
            }

            let dbUser = await prisma.user.findUnique({ where: { email } })
            if (!dbUser) {
              dbUser = await prisma.user.create({
                data: {
                  email,
                  name: credentials.name || tokenData.name || email.split('@')[0],
                  passwordHash: '',
                  role: 'STUDENT',
                  avatarUrl: credentials.avatarUrl || tokenData.picture || null
                }
              })
              await prisma.student.create({
                data: {
                  userId: dbUser.id,
                  trainingType: 'RTO_FAST_TRACK',
                  status: 'ACTIVE',
                  regNo: `RTO-LEAD-${dbUser.id}`
                }
              })
            }
            return {
              id: dbUser.id,
              email: dbUser.email,
              name: dbUser.name,
              role: dbUser.role
            }
          } catch (e) {
            console.error("Native Google Login Error", e)
            throw new Error('Google authentication verification failed')
          }
        }

        if (!credentials?.email || !credentials?.password) {
          throw new Error('Missing credentials')
        }

        const email = credentials.email.trim().toLowerCase()
        const now = Date.now()
        const attempt = loginAttempts.get(email)

        if (attempt) {
          if (attempt.count >= MAX_ATTEMPTS) {
            if (now - attempt.timestamp < LOCKOUT_MINUTES * 60 * 1000) {
              throw new Error(`Too many login attempts. Please try again after ${LOCKOUT_MINUTES} minutes.`)
            } else {
              // Reset after lockout period
              loginAttempts.set(email, { count: 0, timestamp: now })
            }
          }
        }

        const recordFailedAttempt = () => {
          const current = loginAttempts.get(email)?.count || 0
          loginAttempts.set(email, { count: current + 1, timestamp: now })
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email }
          })

          if (user && user.passwordHash) {
            const isPasswordValid = await bcrypt.compare(credentials.password, user.passwordHash)
            if (isPasswordValid) {
              loginAttempts.delete(email)
              return {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
              }
            }
          }
        } catch (dbError) {
          console.error("Database connection error during login:", dbError)
          throw new Error('Authentication service unavailable')
        }

        recordFailedAttempt()
        throw new Error('Invalid credentials')
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    // Fires on every sign-in; handles Google users by creating them in the DB
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        try {
          const email = user.email?.toLowerCase()
          if (!email) return false

          let dbUser = await prisma.user.findUnique({ where: { email } })

          if (!dbUser) {
            // Create new Google user with STUDENT role by default
            dbUser = await prisma.user.create({
              data: {
                email,
                name: user.name || email.split('@')[0],
                passwordHash: '', // No password for OAuth users
                role: 'STUDENT',
                avatarUrl: user.image || null,
              }
            })
             // Auto-create a Student record linked to this user
             await prisma.student.create({
               data: {
                 userId: dbUser.id,
                 trainingType: 'RTO_FAST_TRACK',
                 status: 'ACTIVE',
                 regNo: `RTO-LEAD-${dbUser.id}`
               }
             })
          }

          // Attach db id and role to the user object for the jwt callback
          user.id = dbUser.id
          ;(user as any).role = dbUser.role
        } catch (err) {
          console.error('Google sign-in DB error:', err)
          // Allow sign-in even if DB is offline (role will be STUDENT by default)
          ;(user as any).role = 'STUDENT'
        }
      }
      return true
    },

    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
        token.role = (user as any).role || 'STUDENT'
      }
      // For Google logins after initial token creation, fetch role from DB
      if (account?.provider === 'google' && token.email && !token.role) {
        try {
          const dbUser = await prisma.user.findUnique({
            where: { email: token.email as string }
          })
          if (dbUser) {
            token.id = dbUser.id
            token.role = dbUser.role
          }
        } catch {}
      }
      return token
    },

    async session({ session, token }) {
      if (token && session.user) {
        const userWithRole = session.user as { id?: string; role?: string; name?: string | null; email?: string | null; image?: string | null }
        userWithRole.id = token.id as string
        userWithRole.role = token.role as string
      }
      return session
    }
  },
  pages: {
    signIn: '/login',
    error: '/login'
  },
  secret: process.env.NEXTAUTH_SECRET || 'srigurusecretkey1234567890'
}
