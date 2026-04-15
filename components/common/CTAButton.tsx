import Link from 'next/link'

interface Props {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'outline'
}

export function CTAButton({ href, children, variant = 'primary' }: Props) {
  const baseClass =
    'inline-flex items-center gap-2 px-8 py-3 text-sm tracking-wider transition-colors duration-200 font-medium'

  const variantClass =
    variant === 'primary'
      ? 'bg-keio-gold-500 text-keio-navy-900 hover:bg-keio-gold-400'
      : 'border border-keio-gold-500 text-keio-gold-500 hover:bg-keio-gold-500/10'

  return (
    <Link href={href} className={`${baseClass} ${variantClass}`}>
      {children}
      <span aria-hidden>→</span>
    </Link>
  )
}

export default CTAButton
