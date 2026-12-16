"use client"

import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Bot, User, Loader2 } from 'lucide-react'
import { useSettingsStore } from '@/store/settingsStore'
import { useLanguageStore } from '@/store/languageStore'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const HIDE_ON_PREFIXES = ['/student', '/instructor', '/admin', '/dashboard', '/rto', '/learn', '/flashcards']

const CHAT_DICT = {
  EN: {
    welcome: 'Hi! Ask me about course fees, batch timings in Nandyal, or RTO mock tests.',
    helpTitle: 'Help',
    online: 'Online',
    closeAria: 'Close help assistant',
    openAria: 'Open help assistant',
    inputAria: 'Ask a question',
    inputPh: 'Ask about fees, RTO test, timings...',
    sendAria: 'Send message',
    errReply: 'Please call +91 96425 89121 or try again shortly.'
  },
  HI: {
    welcome: 'नमस्ते! कोर्स फीस, नंद्याल बैच समय या RTO मॉक टेस्ट के बारे में पूछें।',
    helpTitle: 'सहायता',
    online: 'ऑनलाइन',
    closeAria: 'सहायता चैट बंद करें',
    openAria: 'सहायता चैट खोलें',
    inputAria: 'अपना प्रश्न लिखें',
    inputPh: 'फीस, RTO टेस्ट या समय के बारे में पूछें...',
    sendAria: 'संदेश भेजें',
    errReply: 'कृपया +91 96425 89121 पर कॉल करें या थोड़ी देर बाद प्रयास करें।'
  },
  TE: {
    welcome: 'నమస్కారం! కోర్సు ఫీజులు, నంద్యాల బ్యాచ్ సమయాలు లేదా RTO టెస్టుల గురించి అడగండి.',
    helpTitle: 'సహాయం',
    online: 'ఆన్‌లైన్',
    closeAria: 'సహాయ చాట్ మూసివేయండి',
    openAria: 'సహాయ చాట్ తెరవండి',
    inputAria: 'మీ ప్రశ్న రాయండి',
    inputPh: 'ఫీజు, RTO టెస్ట్, సమయాల గురించి అడగండి...',
    sendAria: 'సందేశం పంపండి',
    errReply: 'దయచేసి +91 96425 89121 కు కాల్ చేయండి లేదా కొద్దిసేపటి తర్వాత ప్రయత్నించండి.'
  }
} as const

export function AIChatbot() {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof CHAT_DICT) || 'EN'
  const ct = CHAT_DICT[lang] || CHAT_DICT.EN

  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { academyName } = useSettingsStore()
  const pathname = usePathname()

  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim() || isLoading) return

    const userMsg = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: 'user', content: userMsg }])
    setIsLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      })
      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: data.reply || ct.errReply }
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: ct.errReply }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const renderMessageContent = (content: string) => {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
    const parts = []
    let lastIndex = 0
    let match

    while ((match = linkRegex.exec(content)) !== null) {
      if (match.index > lastIndex) parts.push(content.substring(lastIndex, match.index))
      parts.push(
        <Link
          key={match.index}
          href={match[2]}
          onClick={() => setIsOpen(false)}
          className="inline-block mt-2 px-3 py-1.5 bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary font-semibold rounded-lg text-xs transition-colors"
        >
          {match[1]}
        </Link>
      )
      lastIndex = linkRegex.lastIndex
    }
    if (lastIndex < content.length) parts.push(content.substring(lastIndex))
    return parts.length > 0 ? parts : content
  }

  const shouldHide = HIDE_ON_PREFIXES.some((p) => pathname.startsWith(p))
  if (shouldHide) return null

  const displayMessages = messages.length > 0 ? messages : [{ id: 'welcome', role: 'assistant' as const, content: ct.welcome }]

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[380px] h-[480px] max-h-[78vh] bg-surface border border-border shadow-xl rounded-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-surface-2 border-b border-border p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-text-1 text-sm tracking-tight">{academyName} {ct.helpTitle}</h3>
                  <p className="text-[11px] text-success font-semibold">{ct.online}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label={ct.closeAria}
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 flex items-center justify-center hover:bg-border/40 rounded-full text-text-2 hover:text-text-1 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {displayMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center ${
                    msg.role === 'user' ? 'bg-primary text-white' : 'bg-surface-2 text-text-2 border border-border'
                  }`}>
                    {msg.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-tr-none'
                      : 'bg-surface-2 border border-border text-text-1 rounded-tl-none'
                  }`}>
                    {renderMessageContent(msg.content)}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-start gap-2 max-w-[85%]">
                  <div className="w-6 h-6 shrink-0 rounded-full bg-surface-2 text-text-2 flex items-center justify-center border border-border">
                    <Bot className="w-3 h-3" />
                  </div>
                  <div className="p-4 rounded-2xl rounded-tl-none bg-surface-2 border border-border flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-text-3 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-text-3 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-text-3 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-surface-2 border-t border-border shrink-0">
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  aria-label={ct.inputAria}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={ct.inputPh}
                  className="flex-1 bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  aria-label={ct.sendAria}
                  disabled={!input.trim() || isLoading}
                  className="w-11 h-11 shrink-0 bg-primary hover:bg-primary/90 text-white rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4 ml-0.5" />}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <button
          type="button"
          aria-label={ct.openAria}
          onClick={() => setIsOpen(true)}
          className="w-12 h-12 sm:w-14 sm:h-14 bg-primary hover:bg-primary/90 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
        >
          <Bot className="w-6 h-6" />
        </button>
      )}
    </div>
  )
}
