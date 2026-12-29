import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUp,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Radio,
  Send,
  User,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'
import { Magnetic } from './Magnetic'
import { HoloCard } from './HoloCard'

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
      className="relative z-10 bg-cyber-void/95 text-white pt-24 pb-12 sm:pt-32 sm:pb-14 border-t border-cyan-400/15 overflow-hidden"
    >
      {/* Volumetric Plasma Nebula Lighting */}
      <div className="pointer-events-none absolute top-16 left-[-8%] h-[420px] w-[420px] rounded-full bg-cyan-500/[0.11] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-10 right-[-8%] h-[420px] w-[420px] rounded-full bg-violet-600/[0.12] blur-[155px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COMMAND COLUMN (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                OPEN FOR PROJECTS
              </span>

              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.04]">
                <span className="text-chrome">Let&apos;s Build</span>{' '}
                <span className="text-solar-plasma">Something Bold.</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                Looking for a web developer or a motion VFX editor for AMV, GMV, or event aftermovies? Send your brief directly and I will respond promptly.
              </p>
            </div>

            {/* Direct Telemetry Contact Card */}
            <HoloCard tiltStrength={4} glowColor="rgba(34, 211, 238, 0.2)">
              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
                    Direct Email
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm sm:text-base font-bold text-white hover:text-cyan-300 transition-colors truncate"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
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

                <div className="pt-3.5 border-t border-white/10 flex items-center gap-3 text-sm text-slate-300">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="font-semibold text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </HoloCard>

            {/* Glowing Cyber Social Dock */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#080d1a]/85 px-4 py-3 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-cyan-400/[0.08] hover:shadow-[0_0_24px_rgba(34,211,238,0.16)]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white group-hover:border-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all">
                      <SocialIcon id={s.id} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">
                        {s.name}
                      </p>
                      <p className="font-mono text-[11px] text-slate-400 truncate">
                        {s.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT DARK LIQUID-GLASS INQUIRY DECK (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <HoloCard
              tiltStrength={2.5}
              glowColor="rgba(139, 92, 246, 0.22)"
              className="shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
            >
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-white">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-400">
                  Share your project goals, creative references, or timeline below.
                </p>

                <form onSubmit={handleSendMessage} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-cyan-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] py-3 pl-10 pr-4 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:bg-white/[0.07] focus:outline-none focus:ring-4 focus:ring-cyan-400/15 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-cyan-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] py-3 pl-10 pr-4 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:bg-white/[0.07] focus:outline-none focus:ring-4 focus:ring-cyan-400/15 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-cyan-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        id="contact-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-xl border border-white/12 bg-[#0b1121] py-3 pl-10 pr-4 text-base sm:text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-4 focus:ring-cyan-400/15 transition-all"
                      >
                        <option value="Web Development Project">Web Development Project</option>
                        <option value="Motion VFX Editing (AMV / GMV)">Motion VFX Editing (AMV / GMV)</option>
                        <option value="Event Recap & Aftermovie">Event Recap &amp; Aftermovie</option>
                        <option value="Web & Video Package">Web &amp; Video Package</option>
                        <option value="General Collaboration">General Collaboration</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Message
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-cyan-400/70 absolute left-3.5 top-3.5" />
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={senderMessage}
                        onChange={(e) => setSenderMessage(e.target.value)}
                        placeholder="Tell me about your project, goals, and preferred timeline..."
                        className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] py-3 pl-10 pr-4 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:bg-white/[0.07] focus:outline-none focus:ring-4 focus:ring-cyan-400/15 transition-all"
                      />
                    </div>
                  </div>

                  <Magnetic strength={0.1} className="block w-full">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.42)] transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Message...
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
                        className="flex items-start gap-2.5 rounded-xl bg-emerald-500/12 border border-emerald-400/35 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-200"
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
                        className="space-y-2 rounded-xl bg-rose-500/12 border border-rose-400/35 px-4 py-3 text-xs sm:text-sm text-rose-200"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                          <span>{errorDetail}</span>
                        </div>
                        <a
                          href={mailtoFallback}
                          className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:underline"
                        >
                          Open directly in your email app →
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </HoloCard>
          </motion.div>
        </div>

        {/* Sleek Futuristic Horizon Footer */}
        <footer className="mt-20 pt-7 border-t border-cyan-400/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p>
            © 2026 <strong className="font-semibold text-white">zrfkyyy</strong>. All rights reserved.
          </p>
          <Magnetic strength={0.25}>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-semibold text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-400/15 transition-all"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </Magnetic>
        </footer>
      </div>
    </section>
  )
}
