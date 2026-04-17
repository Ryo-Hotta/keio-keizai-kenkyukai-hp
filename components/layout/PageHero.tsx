import ParticleBackground from './ParticleBackground'
import GoldDivider from '@/components/common/GoldDivider'

interface Props {
  en: string
  jp: string
  description?: string
  variant?: 'centered' | 'leftAligned'
}

export default function PageHero({ en, jp, description, variant = 'centered' }: Props) {
  if (variant === 'leftAligned') {
    return (
      <section
        className="relative z-10 bg-keio-navy-900 flex items-end overflow-hidden"
        style={{ paddingTop: '160px', paddingBottom: '80px' }}
      >
        <ParticleBackground />
        {/* Gold radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            background:
              'radial-gradient(ellipse at 30% 60%, rgba(201,168,76,0.10), transparent 60%)',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 w-full">
          {/* English large heading */}
          <p
            className="text-keio-gold-500 mb-4"
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: 'clamp(48px, 9vw, 96px)',
              fontWeight: 700,
              letterSpacing: '0.08em',
              lineHeight: 1,
            }}
          >
            {en}
          </p>
          {/* Japanese subtitle */}
          <h1
            className="font-serif-jp text-keio-ink-100 mb-4"
            style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700 }}
          >
            {jp}
          </h1>
          {/* Description */}
          {description && (
            <p
              className="text-keio-ink-200"
              style={{ fontSize: '14px', lineHeight: 2, letterSpacing: '0.04em' }}
            >
              {description}
            </p>
          )}
        </div>
      </section>
    )
  }

  // centered (default)
  return (
    <section className="relative flex items-center justify-center min-h-[40vh] md:min-h-[60vh] bg-keio-navy-900">
      <ParticleBackground />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p
          className="text-keio-gold-500 text-xs tracking-widest mb-4 uppercase"
          style={{ fontFamily: 'var(--font-inter)', fontSize: 'clamp(11px, 2vw, 14px)' }}
        >
          {en}
        </p>
        <h1
          className="font-serif-jp text-keio-ink-100 mb-6"
          style={{ fontSize: 'clamp(28px, 5vw, 40px)', lineHeight: 1.4 }}
        >
          {jp}
        </h1>
        {description && (
          <p className="text-keio-ink-200 text-sm md:text-base max-w-xl mx-auto">
            {description}
          </p>
        )}
        <div className="flex justify-center mt-8">
          <GoldDivider width="short" align="center" />
        </div>
      </div>
    </section>
  )
}
