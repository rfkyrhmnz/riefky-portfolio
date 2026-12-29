export type LanguageId = 'javascript' | 'typescript' | 'python' | 'html' | 'css'

interface LanguageIconProps {
  id: LanguageId
  className?: string
}

/** Crisp official brand vector logos for programming languages */
export function LanguageIcon({ id, className = 'w-5 h-5' }: LanguageIconProps) {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="12" fill="#F7DF1E" />
          <path
            d="M36.8 49.4c1.3 2.1 2.9 3.6 5.8 3.6 2.5 0 4.1-1.2 4.1-2.9 0-2-1.6-2.7-4.3-3.9l-1.5-.6c-4.3-1.8-7.1-4.1-7.1-8.9 0-4.4 3.4-7.8 8.7-7.8 3.8 0 6.5 1.3 8.5 4.8l-4.6 3c-1-1.8-2.1-2.5-3.9-2.5-1.8 0-2.9 1.1-2.9 2.5 0 1.8 1.1 2.5 3.7 3.6l1.5.6c5.1 2.2 7.9 4.4 7.9 9.4 0 5.4-4.2 8.3-9.9 8.3-5.5 0-9.1-2.6-10.9-6.1l5-3.1zm-19.6.5c.9 1.7 1.8 3.1 3.9 3.1 2 0 3.2-.8 3.2-3.8V29.6h6v19.8c0 6-3.5 8.7-8.6 8.7-4.6 0-7.3-2.4-8.7-5.3l4.2-2.9z"
            fill="#111111"
          />
        </svg>
      )

    case 'typescript':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="12" fill="#3178C6" />
          <path
            d="M27.6 33.4h-6.8v23.4h-5.6V33.4H8.4v-4.7h19.2v4.7zm14.9 24.1c-4.5 0-7.7-1.6-9.8-4.4l3.9-3.1c1.4 1.9 3.3 3 5.9 3 2.5 0 4.1-1.1 4.1-2.8 0-1.8-1.2-2.5-4.4-3.7l-1.8-.7c-4.1-1.5-6.6-3.7-6.6-8.1 0-4.4 3.4-7.6 8.6-7.6 3.7 0 6.5 1.3 8.5 4l-3.7 3c-1.2-1.5-2.6-2.4-4.7-2.4-2.1 0-3.3 1-3.3 2.5 0 1.6 1.1 2.3 3.8 3.3l1.8.7c4.9 1.8 7.5 4 7.5 8.7 0 5-3.9 7.6-9.6 7.6z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'python':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="12" fill="#181226" />
          <path
            d="M31.8 11c-9.9 0-9.3 4.3-9.3 4.3l.01 4.45h9.46v1.34H18.75S12.5 20.38 12.5 30.4c0 10.02 5.45 9.67 5.45 9.67h3.25v-4.65s-.18-5.45 5.36-5.45h9.23s5.19.08 5.19-5.02v-8.44S41.76 11 31.8 11zm-5.13 3.16a1.72 1.72 0 1 1 0 3.44 1.72 1.72 0 0 1 0-3.44z"
            fill="#3776AB"
          />
          <path
            d="M32.2 53c9.9 0 9.3-4.3 9.3-4.3l-.01-4.45h-9.46v-1.34h13.22s6.25.71 6.25-9.31c0-10.02-5.45-9.67-5.45-9.67h-3.25v4.65s.18 5.45-5.36 5.45h-9.23s-5.19-.08-5.19 5.02v8.44S22.24 53 32.2 53zm5.13-3.16a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44z"
            fill="#FFD43B"
          />
        </svg>
      )

    case 'html':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M10 6h44l-4 45-18 5-18-5L10 6z" fill="#E34F26" />
          <path d="M32 10v42.2l14.6-4.1L49.8 10H32z" fill="#EF652A" />
          <path
            d="M32 25.5H23.2l-.6-6.2H32V13.2H15.8l1.6 18.4H32v-6.1zm0 16l-.1.03-6.8-1.8-.4-4.8h-6.1l.8 9.5 12.5 3.5.1-.03V41.5z"
            fill="#EBEBEB"
          />
          <path
            d="M32 25.5v6.1h8l-.8 8.1-7.2 1.9v6.4l12.5-3.5 1.7-19H32zm0-12.3v6.1h15.6l.5-6.1H32z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'css':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M10 6h44l-4 45-18 5-18-5L10 6z" fill="#1572B6" />
          <path d="M32 10v42.2l14.6-4.1L49.8 10H32z" fill="#33A9DC" />
          <path
            d="M32 25.5H17l.6 6.1H32v-6.1zm0-12.3H15.8l.6 6.1H32v-6.1zm0 28.3l-.1.03-6.8-1.8-.4-4.8h-6.1l.8 9.5 12.5 3.5.1-.03V41.5z"
            fill="#EBEBEB"
          />
          <path
            d="M32 25.5v6.1h8l-.8 8.1-7.2 1.9v6.4l12.5-3.5 2.2-25.2H32v-6.1h15.6l-.5 6.1H32v6.2z"
            fill="#FFFFFF"
          />
        </svg>
      )
  }
}
