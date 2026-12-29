import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  MapPin,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'
import { Magnetic } from './Magnetic'
import { MaskReveal, MOTION_EASE } from './MotionReveal'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

const WEB3FORMS_PUBLIC_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
  '017ead9e-b2e9-41b4-aa2b-b70c0b228efc'

export function ContactSection() {
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [projectType, setProjectType] = useState('Web Development Project')
  const [senderMessage, setSenderMessage] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorDetail, setErrorDetail] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Ignore clipboard failure
    }
  }

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault()
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) return

    setStatus('submitting')
    setErrorDetail('')

    const payload = {
      name: senderName.trim(),
      email: senderEmail.trim(),
      projectType,
      message: senderMessage.trim(),
    }

    try {
      const w3fRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_PUBLIC_KEY,
          subject: `[Portfolio Inquiry] ${payload.projectType} from ${payload.name}`,
          from_name: payload.name,
          replyto: payload.email,
          name: payload.name,
          email: payload.email,
          project_type: payload.projectType,
          message: payload.message,
        }),
      })

      const w3fData = (await w3fRes.json().catch(() => ({}))) as {
        success?: boolean
        message?: string
      }

      if (w3fRes.ok && w3fData.success) {
        setStatus('success')
        setSenderName('')
        setSenderEmail('')
        setSenderMessage('')
        return
      }
    } catch {
      // Fall back to same-origin Vercel serverless endpoint
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean
        error?: string
      }

      if (response.ok && data.success) {
        setStatus('success')
        setSenderName('')
        setSenderEmail('')
        setSenderMessage('')
        return
      }

      setStatus('error')
      setErrorDetail(
        data.error ||
          'We could not deliver your message automatically right now. Please email directly using the link below.'
      )
    } catch {
      setStatus('error')
      setErrorDetail(
        'Network error while sending your message. Please try again or email directly below.'
      )
    }
  }

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${projectType} Inquiry from ${senderName || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${senderName}\nEmail: ${senderEmail}\n\n${senderMessage}`
  )}`

  return (
    <section
      id="contact"
      className="relative bg-[#faf8f5] text-slate-950 pt-20 pb-12 sm:pt-28 sm:pb-14 border-t border-slate-900/10 overflow-hidden"
    >
      {/* Subtle Warm Sunlit Blushes */}
      <div className="pointer-events-none absolute top-10 right-[-8%] h-[360px] w-[360px] rounded-full bg-orange-400/12 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 left-[-8%] h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for Projects
              </span>

              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.02] text-slate-950">
                <MaskReveal>Let&apos;s create</MaskReveal>
                <MaskReveal delay={0.08} className="text-orange-500">
                  together.
                </MaskReveal>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Have a web project, AMV/GMV commission, or event aftermovie in mind? Send a message directly and I will respond promptly.
              </p>
            </div>

            {/* Direct Contact Card */}
            <div className="rounded-3xl border border-slate-900/[0.08] bg-white p-5 sm:p-6 shadow-[0_10px_32px_rgba(15,23,42,0.05)] space-y-4">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Direct Email
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm sm:text-base font-bold text-slate-950 hover:text-orange-600 transition-colors truncate"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center gap-3 text-sm text-slate-700">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="font-semibold text-slate-900">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            {/* Brand-Colored Social Channels */}
            <div className="space-y-2.5">
              {PROFILE.socials.map((s) => {
                const iconStyle =
                  s.id === 'github'
                    ? 'bg-slate-900 text-white'
                    : s.id === 'instagram'
                      ? 'bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white'
                      : 'bg-black text-white'
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-slate-900/[0.08] bg-white px-4 py-3 shadow-[0_6px_18px_rgba(15,23,42,0.04)] transition-all hover:border-orange-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconStyle}`}
                      >
                        <SocialIcon id={s.id} className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-950">{s.name}</p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {s.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-500" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* RIGHT FORM COLUMN (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: MOTION_EASE }}
            className="lg:col-span-7 rounded-3xl border border-slate-900/[0.08] bg-white p-6 sm:p-9 shadow-[0_18px_50px_rgba(15,23,42,0.07)]"
          >
            <h3 className="font-display text-2xl font-extrabold text-slate-950">
              Send a Message
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Share your project scope, references, and preferred timeline.
            </p>

            <form onSubmit={handleSendMessage} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-[#faf8f5] px-4 py-3 text-base sm:text-sm text-slate-950 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-[#faf8f5] px-4 py-3 text-base sm:text-sm text-slate-950 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#faf8f5] px-4 py-3 text-base sm:text-sm text-slate-950 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all"
                >
                  <option value="Web Development Project">Web Development Project</option>
                  <option value="Motion VFX Editing (AMV / GMV)">Motion VFX Editing (AMV / GMV)</option>
                  <option value="Event Recap & Aftermovie">Event Recap &amp; Aftermovie</option>
                  <option value="Web & Video Package">Web &amp; Video Package</option>
                  <option value="General Collaboration">General Collaboration</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Tell me about your project, goals, and timeline..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-[#faf8f5] px-4 py-3 text-base sm:text-sm text-slate-950 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all"
                />
              </div>

              <Magnetic strength={0.08} className="block w-full">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(249,115,22,0.32)] transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </Magnetic>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                    <span>
                      Message sent successfully. Thank you for reaching out. I will reply to your email shortly.
                    </span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-800"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <span>{errorDetail}</span>
                    </div>
                    <a
                      href={mailtoFallback}
                      className="inline-flex items-center gap-1.5 font-semibold text-orange-600 hover:underline"
                    >
                      Open directly in your email app →
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>

        {/* Clean Studio Footer */}
        <footer className="mt-20 pt-7 border-t border-slate-900/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p>
            © 2026 <strong className="font-semibold text-slate-900">zrfkyyy</strong>. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-orange-600 transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </footer>
      </div>
    </section>
  )
}
