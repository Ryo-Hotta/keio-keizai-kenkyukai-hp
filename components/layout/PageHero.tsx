import ParticleBackground from './ParticleBackground'
import GoldDivider from '@/components/common/GoldDivider'

interface Props {
  titleEn: string
  titleJp: string
  description?: string
}

export default function PageHero({ titleEn, titleJp, description }: Props) {
  return (
    <section className="particle-bg relative flex items-center justify-center min-h-[40vh] md:min-h-[60vh] bg-keio-navy-900">
      <ParticleBackground />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p
          className="text-keio-gold-500 text-xs tracking-widest mb-4"
          style={{ fontFamily: 'var(--font-inter)', fontSize: 'clamp(11px, 2vw, 14px)' }}
        >
          {titleEn}
        </p>
        <h1
          className="font-serif-jp text-keio-ink-100 mb-6"
          style={{ fontSize: 'clamp(28px, 5vw, 40px)', lineHeight: 1.4 }}
        >
          {titleJp}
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
