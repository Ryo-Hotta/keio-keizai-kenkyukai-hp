import type { Metadata } from 'next'
import CTAButton from '@/components/common/CTAButton'
import ActivityCards from '@/components/activities/ActivityCards'
import TimelineSection from '@/components/activities/TimelineSection'
import PartnersSection from '@/components/activities/PartnersSection'
import PageHero from '@/components/layout/PageHero'

export const metadata: Metadata = {
  title: '活動内容 | 慶應経済研究会',
  description:
    '慶應経済研究会の活動内容（起業体験ワークショップ・経営シミュレーション・ハッカソン・勉強会）と年間スケジュール、コミュニティパートナーをご紹介します。',
}

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        en="ACTIVITIES"
        jp="活動内容"
        description="起業家マインドを醸成する、実践プログラム。"
        variant="leftAligned"
      />

      {/* Sections */}
      <ActivityCards />
      <TimelineSection />
      <PartnersSection />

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
            Recruitment Open
          </p>
          <h2
            className="font-serif-jp text-keio-ink-100 mb-6"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.4,
            }}
          >
            参加者募集中
          </h2>
          <p
            className="text-keio-ink-200 text-sm mb-10 mx-auto"
            style={{ maxWidth: '440px', lineHeight: 2 }}
          >
            これらのプログラムを通じて、起業家としての素地を磨きたい方を歓迎します。
          </p>
          <CTAButton href="/join" variant="primary">
            入会案内を見る
          </CTAButton>
        </div>
      </section>
    </>
  )
}
