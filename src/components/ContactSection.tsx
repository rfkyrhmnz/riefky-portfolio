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
      className="relative bg-[#050506] text-white pt-24 pb-12 sm:pt-32 sm:pb-14 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN (5 cols) */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                Contact
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.02] text-white">
                <MaskReveal>Let&apos;s work</MaskReveal>
                <MaskReveal delay={0.08} className="text-zinc-500">
                  together.
                </MaskReveal>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Available for web development projects, AMV/GMV motion editing, and event aftermovies. Send your brief directly and I will respond promptly.
              </p>
            </div>

            {/* Direct Email & Location */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  Email
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm sm:text-base font-semibold text-white hover:text-zinc-300 transition-colors truncate"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-zinc-300 hover:border-white hover:text-white transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3" />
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

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  Location
                </p>
                <p className="mt-1 text-sm text-zinc-300">{PROFILE.location}</p>
              </div>
            </div>

            {/* Clean Monochrome Social List */}
            <div className="divide-y divide-white/10 border-y border-white/10">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-3.5 transition-colors hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-400 group-hover:text-white transition-colors">
                      <SocialIcon id={s.id} className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                      {s.name}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {s.handle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT FORM COLUMN (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: MOTION_EASE }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0b0b0e] p-6 sm:p-9 panel-bevel"
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Send a message
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Share your project scope, references, and preferred timeline.
            </p>

            <form onSubmit={handleSendMessage} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-400 mb-2"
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
                    className="w-full rounded-xl border border-white/10 bg-[#050506] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:border-white/45 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-400 mb-2"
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
                    className="w-full rounded-xl border border-white/10 bg-[#050506] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:border-white/45 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium text-zinc-400 mb-2"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#050506] px-4 py-3 text-base sm:text-sm text-white focus:border-white/45 focus:outline-none transition-colors"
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
                  className="block text-xs font-medium text-zinc-400 mb-2"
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
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#050506] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:border-white/45 focus:outline-none transition-colors"
                />
              </div>

              <Magnetic strength={0.08} className="block w-full">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-semibold text-black transition-all hover:bg-zinc-200 active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed"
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
                    className="flex items-start gap-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 text-xs sm:text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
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
                    className="space-y-2 rounded-xl bg-rose-500/10 border border-rose-500/25 px-4 py-3 text-xs sm:text-sm text-rose-200"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                      <span>{errorDetail}</span>
                    </div>
                    <a
                      href={mailtoFallback}
                      className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
                    >
                      Open directly in your email app →
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>

        {/* Clean Minimal Footer */}
        <footer className="mt-20 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500">
          <p>
            © 2026 <strong className="font-semibold text-white">zrfkyyy</strong>. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </footer>
      </div>
    </section>
  )
}
