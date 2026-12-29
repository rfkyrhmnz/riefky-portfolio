import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  User,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'
import { Magnetic } from './Magnetic'

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

export function ContactSection() {
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('Web Development Project')
  const [senderMessage, setSenderMessage] = useState('')
  const [status, setStatus] = useState<SubmitState>('idle')
  const [errorDetail, setErrorDetail] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      // Ignore clipboard failure
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) return

    setStatus('submitting')
    setErrorDetail('')

    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
        '017ead9e-b2e9-41b4-aa2b-b70c0b228efc'

      // Primary: Direct Web3Forms submission (official browser-safe endpoint)
      let delivered = false
      let lastError = 'Unable to send your message right now. Please try email directly.'

      try {
        const w3fRes = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[Portfolio] ${subject}: ${senderName.trim()}`,
            from_name: 'zrfkyyy Portfolio',
            name: senderName.trim(),
            email: senderEmail.trim(),
            replyto: senderEmail.trim(),
            inquiry_type: subject,
            message: senderMessage.trim(),
            botcheck: '',
          }),
        })

        const w3fData = (await w3fRes.json().catch(() => null)) as {
          success?: boolean
          message?: string
        } | null

        if (w3fRes.ok && w3fData?.success) {
          delivered = true
        } else if (w3fData?.message) {
          lastError = w3fData.message
        }
      } catch {
        // Fall back to same-origin Vercel serverless endpoint
      }

      // Fallback: Same-origin Vercel serverless /api/contact
      if (!delivered) {
        const apiRes = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: senderName.trim(),
            email: senderEmail.trim(),
            inquiry_type: subject,
            message: senderMessage.trim(),
          }),
        })

        const apiData = (await apiRes.json().catch(() => null)) as {
          ok?: boolean
          error?: string
        } | null

        if (apiRes.ok && apiData?.ok) {
          delivered = true
        } else if (apiData?.error) {
          lastError = apiData.error
        }
      }

      if (!delivered) {
        throw new Error(lastError)
      }

      setStatus('success')
      setSenderName('')
      setSenderEmail('')
      setSenderMessage('')
    } catch (err) {
      setStatus('error')
      setErrorDetail(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please reach out directly via email.'
      )
    }
  }

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry: ${subject}`
  )}&body=${encodeURIComponent(
    `Name: ${senderName}\nEmail: ${senderEmail}\n\n${senderMessage}`
  )}`

  return (
    <section
      id="contact"
      className="relative bg-topo-light text-slate-900 pt-20 pb-14 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-600">
            Have a web development project or video editing inquiry? Send a message directly below and I will respond promptly.
          </p>
        </motion.div>

        {/* Clean 2-Column Client Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT COLUMN (7 cols): Real Working Inquiry Form -> riefkyrahmana35@gmail.com */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80"
          >
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              Send a Message
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Share your project scope, timeline, or collaboration details.
            </p>

            <form onSubmit={handleSendMessage} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-200/80 bg-slate-50/90 py-3 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-200/80 bg-slate-50/90 py-3 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Inquiry Type
                </label>
                <div className="relative">
                  <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select
                    name="inquiry_type"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200/80 bg-slate-50/90 py-3 pl-10 pr-4 text-base sm:text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  >
                    <option value="Web Development Project">Web Development Project</option>
                    <option value="Motion VFX Editing (AMV / GMV)">Motion VFX Editing (AMV / GMV)</option>
                    <option value="Full-Stack & Motion Collaboration">Full-Stack &amp; Motion Collaboration</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Message
                </label>
                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <textarea
                    name="message"
                    rows={5}
                    required
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Tell me about your project, goals, and preferred timeline..."
                    className="w-full resize-none rounded-xl border border-slate-200/80 bg-slate-50/90 py-3 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>
              </div>

              <Magnetic strength={0.1} className="block w-full">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.38)] transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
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
                      className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline"
                    >
                      Open directly in your email app →
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* RIGHT COLUMN (5 cols): Direct Contact + Social Channels (No photo card!) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold text-slate-900">
                  Direct Contact
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors truncate"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 border border-slate-200 hover:border-blue-400 hover:text-blue-600 transition-colors"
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

                <div className="flex items-center gap-3 px-1 text-sm text-slate-600">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="font-semibold text-slate-800">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Social Links Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80"
            >
              <h3 className="font-display text-xl font-extrabold text-slate-900">
                Connect
              </h3>

              <div className="mt-4 divide-y divide-slate-100">
                {PROFILE.socials.map((s) => {
                  const iconBox =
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
                      className="group flex items-center justify-between py-3.5 transition-colors hover:bg-slate-50/80 -mx-2 px-2 rounded-xl"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105 ${iconBox}`}
                        >
                          <SocialIcon id={s.id} className="w-5 h-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {s.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {s.handle} · {s.label}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-slate-200/80 text-center">
          <p className="text-xs sm:text-sm text-slate-500">
            © 2026 <strong className="font-semibold text-slate-800">zrfkyyy</strong>. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  )
}
