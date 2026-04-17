import type { Metadata } from 'next'
import VoiceGrid from '@/components/voices/VoiceGrid'
import CTAButton from '@/components/common/CTAButton'
import PageHero from '@/components/layout/PageHero'

export const metadata: Metadata = {
  title: '参加者の声 | 慶應経済研究会',
  description: '慶應経済研究会に参加したメンバーの声を紹介します。ここに入って、何が変わったか。',
}

export default function VoicesPage() {
  return (
    <>
      <PageHero
        en="VOICES"
        jp="参加者の声"
        description="ここに入って、何が変わったか。"
        variant="centered"
      />

      {/* Voice Cards Grid */}
      <VoiceGrid />

      {/* CTA Section — インライン実装 */}
      <section
        className="relative z-10 border-t border-keio-line text-center"
        style={{
          padding: '120px 0',
          background:
            'radial-gradient(ellipse at center, rgba(201,168,76,0.08), transparent 60%), #0d2145',
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2
            className="font-serif-jp text-keio-ink-100 mb-6"
            style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.4 }}
          >
            次に語るのは、<span className="text-keio-gold-300">あなたかもしれない。</span>
          </h2>
          <p className="text-keio-ink-200 text-sm mb-10" style={{ lineHeight: 2 }}>
            行動した人間だけが、変わることができる。
          </p>
          <CTAButton href="/join" variant="primary">入会案内を見る</CTAButton>
        </div>
      </section>
    </>
  )
}
