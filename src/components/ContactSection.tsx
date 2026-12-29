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
import { MotionReveal } from './MotionReveal'
import { RollingText } from './RollingText'
import { SurfaceCard } from './SurfaceCard'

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
      className="relative bg-velvet-dark bg-velvet-grid text-white pt-20 pb-12 sm:pt-28 sm:pb-14 border-t border-purple-300/12 overflow-hidden"
    >
      {/* Living Purple Aurora Depth */}
      <div className="pointer-events-none absolute top-10 right-[-8%] h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[150px] animate-aurora-drift" />
      <div className="pointer-events-none absolute bottom-10 left-[-8%] h-[380px] w-[380px] rounded-full bg-fuchsia-600/15 blur-[150px] animate-aurora-drift-alt" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN (5 cols) */}
          <MotionReveal className="lg:col-span-5 space-y-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-purple-300">
                Contact
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.04]">
                <span className="text-white">Let&apos;s work</span>{' '}
                <span className="text-amethyst">together.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                Have a web project, AMV/GMV edit, or event aftermovie in mind? Send a message directly and I will respond promptly.
              </p>
            </div>

            {/* Direct Email Card */}
            <SurfaceCard tilt={3}>
              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-purple-300">
                    Direct Email
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm sm:text-base font-semibold text-white hover:text-purple-300 transition-colors truncate"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full border border-purple-300/25 bg-purple-500/15 px-3 py-1 text-[11px] font-semibold text-purple-100 hover:bg-purple-600 hover:text-white transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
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

                <div className="pt-3.5 border-t border-white/10 flex items-center gap-3 text-sm text-zinc-200">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Location
                    </p>
                    <p className="font-semibold text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </SurfaceCard>

            {/* Social Channels */}
            <div className="space-y-2.5">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-purple-300/15 bg-[#110c1d]/85 px-4 py-3 backdrop-blur-md transition-all hover:border-purple-400/55 hover:bg-purple-500/15"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-white group-hover:bg-purple-600 transition-colors">
                      <SocialIcon id={s.id} className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{s.name}</p>
                      <p className="font-mono text-[11px] text-zinc-400">
                        {s.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
                </a>
              ))}
            </div>
          </MotionReveal>

          {/* RIGHT FORM COLUMN (7 cols) */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <SurfaceCard tilt={2}>
              <div className="p-6 sm:p-9">
                <h3 className="font-display text-2xl font-bold text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  Share your project scope, references, and preferred timeline.
                </p>

                <form onSubmit={handleSendMessage} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-300 mb-1.5"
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
                        className="w-full rounded-xl border border-purple-300/15 bg-[#090612] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-500/20 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-300 mb-1.5"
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
                        className="w-full rounded-xl border border-purple-300/15 bg-[#090612] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full rounded-xl border border-purple-300/15 bg-[#090612] px-4 py-3 text-base sm:text-sm text-white focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-500/20 transition-all"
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
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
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
                      className="w-full resize-none rounded-xl border border-purple-300/15 bg-[#090612] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-500/20 transition-all"
                    />
                  </div>

                  <Magnetic strength={0.08} className="block w-full">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group/roll w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(147,51,234,0.42)] transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <RollingText>
                          <Send className="w-4 h-4" />
                          Send Message
                        </RollingText>
                      )}
                    </button>
                  </Magnetic>

                  <AnimatePresence>
                    {status === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-start gap-2.5 rounded-xl bg-emerald-500/12 border border-emerald-400/30 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-200"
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
                        className="space-y-2 rounded-xl bg-rose-500/12 border border-rose-400/30 px-4 py-3 text-xs sm:text-sm text-rose-200"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                          <span>{errorDetail}</span>
                        </div>
                        <a
                          href={mailtoFallback}
                          className="inline-flex items-center gap-1.5 font-semibold text-purple-300 hover:underline"
                        >
                          Open directly in your email app →
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </SurfaceCard>
          </MotionReveal>
        </div>

        {/* Clean Footer */}
        <footer className="mt-20 pt-7 border-t border-purple-300/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-400">
          <p>
            © 2026 <strong className="font-semibold text-white">zrfkyyy</strong>. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-200 hover:text-white transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </footer>
      </div>
    </section>
  )
}
