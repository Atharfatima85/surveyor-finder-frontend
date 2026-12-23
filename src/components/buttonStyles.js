const base = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-4 text-center font-semibold leading-tight transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-70'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  secondary: 'border border-brand bg-paper text-brand hover:bg-[#f0f7f0]',
  danger: 'bg-danger text-white hover:bg-[#b71c1c]',
  dangerQuiet: 'border border-[#ffcdd2] bg-danger-soft text-[#b71c1c] hover:bg-[#ffcdd2]',
}

export const buttonClass = (variant = 'primary', extra = '') => `${base} ${variants[variant]} ${extra}`
export const linkClass = 'font-semibold text-brand underline-offset-4 hover:underline'
