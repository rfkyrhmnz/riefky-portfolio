import type { ReactNode } from 'react'

interface RollingTextProps {
  children: ReactNode
  className?: string
}

/**
 * Kinetic vertical text roll on hover (add `group/roll` to parent button/link).
 * Pure GPU transform with smooth motion-studio easing.
 */
export function RollingText({ children, className = '' }: RollingTextProps) {
  return (
    <span className={`relative inline-flex overflow-hidden align-middle ${className}`}>
      <span className="inline-flex items-center justify-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:-translate-y-[120%]">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 inline-flex items-center justify-center gap-2 translate-y-[120%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:translate-y-0"
      >
        {children}
      </span>
    </span>
  )
}
