import { siteConfig } from '@/data/siteConfig'
import CTAButton from '@/components/common/CTAButton'

export default function FinalCTA() {
  const lineUrl = siteConfig.contact.line.startsWith('[') ? '#' : siteConfig.contact.line
  const instagramUrl = siteConfig.contact.instagram.startsWith('[') ? '#' : siteConfig.contact.instagram

  return (
    <section
      className="relative z-10 border-t border-b border-keio-line text-center"
      style={{
        padding: '140px 0',
        background:
          'radial-gradient(ellipse at center, rgba(201,168,76,0.12), transparent 60%), #0d2145',
      }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <h2
          className="font-serif-jp text-keio-ink-100 mb-6"
          style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, lineHeight: 1.4 }}
        >
          動ける子は、<br />
          <span className="text-keio-gold-300">4月の時点で動いている。</span>
        </h2>

        <p className="text-keio-ink-200 text-base mb-12" style={{ lineHeight: 2 }}>
          1年の差を埋めるためには、今から行動するしかない。
        </p>

        <CTAButton href="/join" variant="primary">今すぐ応募する</CTAButton>

        {/* SNS links */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-keio-line text-keio-ink-200 hover:border-keio-gold-500 hover:text-keio-gold-500 transition-colors text-xs tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            LINE / 公式
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-keio-line text-keio-ink-200 hover:border-keio-gold-500 hover:text-keio-gold-500 transition-colors text-xs tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Instagram
          </a>
          <a
            href="/contact"
            className="px-6 py-3 border border-keio-line text-keio-ink-200 hover:border-keio-gold-500 hover:text-keio-gold-500 transition-colors text-xs tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            お問い合わせ
          </a>
        </div>
      </div>
    </section>
  )
}
