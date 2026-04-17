import type { Metadata } from 'next'
import LeadershipGrid from '@/components/members/LeadershipGrid'
import MemberGrid from '@/components/members/MemberGrid'
import CTAButton from '@/components/common/CTAButton'
import PageHero from '@/components/layout/PageHero'

export const metadata: Metadata = {
  title: 'メンバー紹介 | 慶應経済研究会',
  description: '慶應経済研究会の代表・幹部・メンバーを紹介します。行動する学生たちの、現在地。',
}

export default function MembersPage() {
  return (
    <>
      <PageHero
        en="MEMBERS"
        jp="メンバー紹介"
        description="行動する学生たちの、現在地。"
        variant="centered"
      />

      {/* Leadership Grid */}
      <LeadershipGrid />

      {/* Member Grid */}
      <MemberGrid />

      {/* CTA Section — インライン実装 */}
      <section
        className="relative z-10 border-t border-keio-line text-center"
        style={{
          padding: '120px 0',
          background:
            'radial-gradient(ellipse at center, rgba(201,168,76,0.08), transparent 60%), #0a1628',
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2
            className="font-serif-jp text-keio-ink-100 mb-6"
            style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.4 }}
          >
            あなたも、<span className="text-keio-gold-300">この中に。</span>
          </h2>
          <p className="text-keio-ink-200 text-sm mb-10" style={{ lineHeight: 2 }}>
            審査制サークルだからこそ、ここにいる仲間は本気の人間だけ。
          </p>
          <CTAButton href="/join" variant="primary">入会案内を見る</CTAButton>
        </div>
      </section>
    </>
  )
}
