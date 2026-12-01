import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  tone?: 'light' | 'dark'
}

export default function SectionLabel({ children, tone = 'light' }: Props) {
  const isDark = tone === 'dark'

  return (
    <div className={`flex items-center justify-center gap-2.5 sm:gap-3 ${isDark ? 'text-brand-200' : 'text-brand-700'}`}>
      <span className={`h-px w-6 sm:w-8 ${isDark ? 'bg-brand-400/60' : 'bg-brand-300'}`} />
      <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em]">{children}</span>
      <span className={`h-px w-6 sm:w-8 ${isDark ? 'bg-brand-400/60' : 'bg-brand-300'}`} />
    </div>
  )
}
