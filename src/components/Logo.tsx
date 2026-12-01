type Props = {
  inverted?: boolean
}

export default function Logo({ inverted = false }: Props) {
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      <span className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-md shadow-brand-600/25">
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c3.6 4.2 6 7.2 6 10a6 6 0 1 1-12 0c0-2.8 2.4-5.8 6-10Z" />
          <path d="M12 16.5a2.5 2.5 0 0 0 2.5-2.5" />
        </svg>
      </span>
      <span className={`text-left text-lg sm:text-[21px] font-extrabold leading-none tracking-tight ${inverted ? 'text-white' : 'text-brand-900'}`}>
        Plumb<span className="text-brand-500">Pro</span>
        <span className={`mt-0.5 sm:mt-1 block text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] ${inverted ? 'text-brand-200' : 'text-slate-500'}`}>
          Plumbing Solutions
        </span>
      </span>
    </span>
  )
}
