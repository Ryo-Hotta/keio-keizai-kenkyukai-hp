import type { Metadata } from 'next'
import CTAButton from '@/components/common/CTAButton'
import StorySection from '@/components/about/StorySection'
import FeaturesSection from '@/components/about/FeaturesSection'
import PillarsSection from '@/components/about/PillarsSection'
import LeaderMessage from '@/components/about/LeaderMessage'
import PageHero from '@/components/layout/PageHero'

export const metadata: Metadata = {
  title: '研究会について | 慶應経済研究会',
  description:
    '慶應経済研究会の成り立ち・理念・5つの特徴・3つの柱・代表挨拶をご紹介します。',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        en="ABOUT"
        jp="研究会について"
        description="すべての起点となる、私たちの想い。"
        variant="leftAligned"
      />

      {/* Sections */}
      <StorySection />
      <FeaturesSection />
      <PillarsSection />
      <LeaderMessage />

      {/* CTA（インライン） */}
      <section
        className="relative z-10 border-t border-b border-keio-line text-center"
        style={{
          padding: '120px 0',
          background:
            'radial-gradient(ellipse at center, rgba(201,168,76,0.10), transparent 60%), #0d2145',
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <p
            className="text-keio-gold-500 text-xs tracking-widest uppercase mb-6"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Join Us
          </p>
          <h2
            className="font-serif-jp text-keio-ink-100 mb-6"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.4,
            }}
          >
            次は、行動の番だ。
          </h2>
          <p
            className="text-keio-ink-200 text-sm mb-10 mx-auto"
            style={{ maxWidth: '440px', lineHeight: 2 }}
          >
            想いを持ちながら、まだ動けていないなら——今がその瞬間だ。
          </p>
          <CTAButton href="/join" variant="primary">
            入会案内を見る
          </CTAButton>
        </div>
      </section>
    </>
  )
}
