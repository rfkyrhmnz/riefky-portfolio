import { metric } from '@vercel/functions'
import nodemailer from 'nodemailer'

const TARGET_EMAIL = 'riefkyrahmana35@gmail.com'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ContactPayload {
  name?: string
  email?: string
  inquiry_type?: string
  message?: string
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildHtmlEmail(data: {
  name: string
  email: string
  inquiryType: string
  message: string
}): string {
  const safeName = escapeHtml(data.name)
  const safeEmail = escapeHtml(data.email)
  const safeType = escapeHtml(data.inquiryType)
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br/>')

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
      <div style="background: #060913; padding: 24px 28px; color: #ffffff;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #60a5fa;">New Portfolio Inquiry</p>
        <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">${safeType}</h2>
      </div>
      <div style="padding: 24px 28px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #64748b; width: 110px;">Name</td>
            <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #0f172a;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #64748b;">Email</td>
            <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #2563eb;">
              <a href="mailto:${safeEmail}" style="color: #2563eb; text-decoration: none;">${safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #64748b;">Inquiry Type</td>
            <td style="padding: 8px 0; font-size: 14px; color: #0f172a;">${safeType}</td>
          </tr>
        </table>
        <div style="padding: 16px 18px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.65; color: #1e293b;">
          ${safeMessage}
        </div>
        <p style="margin: 20px 0 0; font-size: 12px; color: #94a3b8;">
          Sent via riefky-portfolio.vercel.app · Click Reply to respond directly to ${safeName}.
        </p>
      </div>
    </div>
  `
}

export async function POST(request: Request): Promise<Response> {
  const startedAt = performance.now()
  let provider = 'none'

  try {
    const body = (await request.json().catch(() => null)) as ContactPayload | null
    if (!body) {
      metric('contact.submission', 1, { outcome: 'invalid', provider })
      return Response.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
    }

    const name = (body.name ?? '').trim()
    const email = (body.email ?? '').trim()
    const inquiryType = (body.inquiry_type ?? 'General Inquiry').trim()
    const message = (body.message ?? '').trim()

    if (!name || !email || !message) {
      metric('contact.submission', 1, { outcome: 'invalid', provider })
      return Response.json(
        { ok: false, error: 'Please complete your name, email, and message.' },
        { status: 400 }
      )
    }

    if (!EMAIL_REGEX.test(email)) {
      metric('contact.submission', 1, { outcome: 'invalid', provider })
      return Response.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    if (name.length > 120 || inquiryType.length > 120 || message.length > 5000) {
      metric('contact.submission', 1, { outcome: 'invalid', provider })
      return Response.json(
        { ok: false, error: 'Message exceeds the maximum allowed length.' },
        { status: 400 }
      )
    }

    const recipient = process.env.CONTACT_TO_EMAIL || TARGET_EMAIL
    const emailSubject = `[Portfolio] ${inquiryType} — ${name}`
    const html = buildHtmlEmail({ name, email, inquiryType, message })
    const plainText = `New Portfolio Inquiry\n\nName: ${name}\nEmail: ${email}\nInquiry Type: ${inquiryType}\n\nMessage:\n${message}`

    // Provider 1: Resend API (recommended, fastest)
    const resendKey = process.env.RESEND_API_KEY
    if (resendKey) {
      provider = 'resend'
      const fromAddress =
        process.env.RESEND_FROM_EMAIL || 'Riefky Portfolio <onboarding@resend.dev>'
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: email,
          subject: emailSubject,
          html,
          text: plainText,
        }),
      })

      if (!res.ok) {
        const errText = await res.text().catch(() => 'Resend API error')
        console.error('[api/contact] Resend error:', res.status, errText)
        metric('contact.submission', 1, { outcome: 'error', provider })
        return Response.json(
          { ok: false, error: 'Failed to deliver message via mail server.' },
          { status: 502 }
        )
      }

      metric('contact.submission', 1, { outcome: 'success', provider })
      return Response.json({ ok: true, provider })
    }

    // Provider 2: Direct Gmail SMTP (using 16-char Google App Password)
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '')
    if (gmailAppPassword) {
      provider = 'gmail_smtp'
      const gmailUser = process.env.GMAIL_USER || TARGET_EMAIL
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      })

      await transporter.sendMail({
        from: `"${name.replace(/"/g, '')} via Portfolio" <${gmailUser}>`,
        to: recipient,
        replyTo: email,
        subject: emailSubject,
        text: plainText,
        html,
      })

      metric('contact.submission', 1, { outcome: 'success', provider })
      return Response.json({ ok: true, provider })
    }

    // Provider 3: Web3Forms Access Key (server-side relay)
    const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY
    if (web3formsKey) {
      provider = 'web3forms'
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          subject: emailSubject,
          message: `Inquiry Type: ${inquiryType}\n\n${message}`,
          from_name: 'Riefky Portfolio',
        }),
      })

      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null
      if (!res.ok || !data?.success) {
        console.error('[api/contact] Web3Forms error:', res.status, data)
        metric('contact.submission', 1, { outcome: 'error', provider })
        return Response.json(
          { ok: false, error: data?.message || 'Failed to deliver message.' },
          { status: 502 }
        )
      }

      metric('contact.submission', 1, { outcome: 'success', provider })
      return Response.json({ ok: true, provider })
    }

    // No email provider env var configured yet
    console.error('[api/contact] No mail provider configured (set GMAIL_APP_PASSWORD, RESEND_API_KEY, or WEB3FORMS_ACCESS_KEY).')
    metric('contact.submission', 1, { outcome: 'unconfigured', provider })
    return Response.json(
      {
        ok: false,
        code: 'MAIL_NOT_CONFIGURED',
        error:
          'Email delivery is not activated yet. Please configure GMAIL_APP_PASSWORD, RESEND_API_KEY, or WEB3FORMS_ACCESS_KEY in Vercel Environment Variables, or email directly.',
      },
      { status: 503 }
    )
  } catch (err) {
    console.error('[api/contact] Unexpected error:', err)
    metric('contact.submission', 1, { outcome: 'error', provider })
    return Response.json(
      { ok: false, error: 'Unable to send your message right now. Please try emailing directly.' },
      { status: 500 }
    )
  } finally {
    metric('contact.duration_ms', Math.round(performance.now() - startedAt), { provider })
  }
}
