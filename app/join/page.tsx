import type { Metadata } from 'next'
import WhoSection from '@/components/join/WhoSection'
import ConditionsSection from '@/components/join/ConditionsSection'
import FiveStepsSection from '@/components/join/FiveStepsSection'
import FAQSection from '@/components/join/FAQSection'
import CTAButton from '@/components/common/CTAButton'
import PageHero from '@/components/layout/PageHero'
import { siteConfig } from '@/data/siteConfig'

export const metadata: Metadata = {
  title: '入会案内 | 慶應経済研究会',
  description: '慶應経済研究会への入会案内。審査制の先にある、仲間たち。応募条件・選考フロー・よくある質問をご確認ください。',
}

export default function JoinPage() {
  const lineUrl = siteConfig.contact.line.startsWith('[') ? '#' : siteConfig.contact.line

  return (
    <>
      <PageHero
        en="JOIN"
        jp="入会案内"
        description="審査制の先にある、仲間たち。"
        variant="centered"
      />

      {/* Who We're Looking For */}
      <WhoSection />

      {/* Conditions */}
      <ConditionsSection />

      {/* 5 Steps */}
      <FiveStepsSection />

      {/* FAQ */}
      <FAQSection />

      {/* CTA Section — インライン実装 */}
      <section
        className="relative z-10 border-t border-keio-line text-center"
        style={{
          padding: '140px 0',
          background:
            'radial-gradient(ellipse at center, rgba(201,168,76,0.12), transparent 60%), #0d2145',
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2
            className="font-serif-jp text-keio-ink-100 mb-6"
            style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 700, lineHeight: 1.4 }}
          >
            動き出すのは、<span className="text-keio-gold-300">今だ。</span>
          </h2>
          <p className="text-keio-ink-200 text-sm mb-12" style={{ lineHeight: 2 }}>
            まずは公式LINEを追加して、最新の募集情報を受け取ってください。
          </p>

          {/* Primary CTA — LINE */}
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-keio-gold-500 text-keio-navy-900 text-sm tracking-wider font-medium hover:bg-keio-gold-400 transition-colors duration-200"
          >
            公式LINEを追加する
            <span aria-hidden>→</span>
          </a>

          {/* Sub CTA — Contact */}
          <div className="mt-6">
            <CTAButton href="/contact" variant="outline">お問い合わせはこちら</CTAButton>
          </div>
        </div>
      </section>
    </>
  )
}
