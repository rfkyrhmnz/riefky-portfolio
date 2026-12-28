import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Mail,
  MessageSquare,
  Send,
  User,
} from 'lucide-react'
import {
  INITIAL_COMMENTS,
  PROFILE,
  type GuestComment,
} from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'

const STORAGE_KEY = 'riefky_portfolio_comments_v1'

export function ContactSection() {
  // Contact message form state
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [senderMessage, setSenderMessage] = useState('')
  const [contactToast, setContactToast] = useState(false)

  // Guestbook / Komentar state (persisted in localStorage)
  const [comments, setComments] = useState<GuestComment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_COMMENTS
  })

  const [commentName, setCommentName] = useState('')
  const [commentText, setCommentText] = useState('')
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(undefined)
  const [commentToast, setCommentToast] = useState(false)
  const avatarInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments))
    } catch {
      // Ignore quota errors
    }
  }, [comments])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!senderName.trim() || !senderMessage.trim()) return
    setContactToast(true)
    setSenderName('')
    setSenderEmail('')
    setSenderMessage('')
    window.setTimeout(() => setContactToast(false), 3200)
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || file.size > 5 * 1024 * 1024) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarPreview(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentName.trim() || !commentText.trim()) return

    const now = new Date()
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })

    const next: GuestComment = {
      id: `c-${Date.now()}`,
      name: commentName.trim(),
      message: commentText.trim(),
      date: formattedDate,
      avatarUrl: avatarPreview,
    }

    setComments((prev) => [next, ...prev])
    setCommentName('')
    setCommentText('')
    setAvatarPreview(undefined)
    if (avatarInputRef.current) avatarInputRef.current.value = ''
    setCommentToast(true)
    window.setTimeout(() => setCommentToast(false), 2600)
  }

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
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-blue-600">
            03 // CONNECT &amp; COLLABORATE
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-600">
            Tertarik kolaborasi di project web development atau video editing? Kirim pesan langsung atau terhubung lewat sosial mediaku di bawah.
          </p>
        </motion.div>

        {/* Exact Reference Two-Column Bento Grid (#19-#20) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT COLUMN (5 cols): Contact Form + Find Me Social Card */}
          <div className="lg:col-span-5 space-y-7">
            {/* 1. Kirim Pesan Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80"
            >
              <h3 className="font-display text-xl font-extrabold text-slate-900">
                Hubungi Saya
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Ada ide project web atau video edit? Tinggalkan pesan aja ya..!
              </p>

              <form onSubmit={handleSendMessage} className="mt-5 space-y-3.5">
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-slate-200/80 bg-slate-50/90 py-3 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Email Anda"
                    className="w-full rounded-xl border border-slate-200/80 bg-slate-50/90 py-3 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>

                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <textarea
                    rows={4}
                    required
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Pesan Anda"
                    className="w-full resize-none rounded-xl border border-slate-200/80 bg-slate-50/90 py-3 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.38)] transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  Kirim Pesan
                </button>

                <AnimatePresence>
                  {contactToast && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-700"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Pesan terkirim! Terima kasih sudah menghubungi Riefky.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>

            {/* 2. Find Me Social Links + Featured Portrait Card (Reference #20!) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80"
            >
              <h3 className="font-display text-xl font-extrabold text-slate-900">
                Find Me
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

              {/* Rounded Bottom Featured Identity Photo Card (matching reference #20!) */}
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#060913] aspect-[16/10]">
                <img
                  src={PROFILE.images.heroBackground}
                  alt="Sunset beach backdrop"
                  className="absolute inset-0 h-full w-full object-cover opacity-75"
                />
                <img
                  src={PROFILE.images.portraitMain}
                  alt={PROFILE.fullName}
                  className="relative z-10 h-full w-full object-contain object-bottom transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#060913]/92 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 z-30 flex items-end justify-between text-white">
                  <div>
                    <p className="font-display text-sm font-bold leading-tight">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[10px] text-blue-300">
                      {PROFILE.headlineRole}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[9px] backdrop-blur-md">
                    OPEN TO COLLAB
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (7 cols): Interactive Guestbook Form + Komentar Feed */}
          <div className="lg:col-span-7 space-y-7">
            {/* 1. Komentar Submission Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80"
            >
              <form onSubmit={handleAddComment} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nama
                  </label>
                  <input
                    type="text"
                    required
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder="Masukkan nama kamu"
                    className="w-full rounded-xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Komentar
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Tulis komentar atau kesan kamu di sini..."
                    className="w-full resize-none rounded-xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Foto Profil <span className="font-normal text-slate-400">(opsional)</span>
                  </label>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/90 py-3 px-4 text-xs sm:text-sm font-semibold text-slate-600 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-600 transition-all"
                  >
                    {avatarPreview ? (
                      <>
                        <img
                          src={avatarPreview}
                          alt="Avatar preview"
                          className="h-6 w-6 rounded-full object-cover"
                        />
                        Foto dipilih · Klik untuk ganti
                      </>
                    ) : (
                      <>
                        <ImagePlus className="w-4 h-4" />
                        Choose Profile Photo
                      </>
                    )}
                  </button>
                  <p className="mt-1.5 text-center text-[11px] text-slate-400">
                    Max file size: 5MB
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.38)] transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  Kirim Komentar
                </button>

                <AnimatePresence>
                  {commentToast && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-200 px-3.5 py-2 text-xs font-semibold text-blue-700"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Komentar kamu berhasil ditambahkan!
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>

            {/* 2. Komentar Feed Card (Reference #20!) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80"
            >
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
                  Komentar{' '}
                  <span className="text-blue-600">({comments.length})</span>
                </h3>
              </div>

              <div className="mt-4 divide-y divide-slate-100 max-h-[360px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {comments.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start justify-between gap-4 py-4"
                    >
                      <div className="flex items-start gap-3">
                        {item.avatarUrl ? (
                          <img
                            src={item.avatarUrl}
                            alt={item.name}
                            className="h-9 w-9 shrink-0 rounded-full object-cover border border-slate-200"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 border border-slate-200">
                            {item.name.slice(0, 1).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {item.message}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">
                        {item.date}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-slate-200/80 text-center">
          <p className="text-xs sm:text-sm text-slate-500">
            © 2026 <strong className="font-semibold text-slate-800">{PROFILE.fullName}</strong>. All Rights Reserved.
          </p>
        </footer>
      </div>
    </section>
  )
}
