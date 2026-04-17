import CTAButton from '@/components/common/CTAButton'
import ImagePlaceholder from '@/components/common/ImagePlaceholder'
import GoldDivider from '@/components/common/GoldDivider'

export default function WhatIsSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-18 items-center">
          {/* Text block */}
          <div>
            <p
              className="text-keio-gold-400 text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              What is Keio Econ Lab?
            </p>
            <GoldDivider width="short" />
            <h2
              className="font-serif-jp text-keio-ink-100 mt-6 mb-8"
              style={{ fontSize: 'clamp(24px, 4vw, 40px)', lineHeight: 1.4 }}
            >
              経済・ビジネスに、<br />本気で向き合う場所。
            </h2>

            <div className="space-y-5 text-keio-ink-200 text-sm leading-loose" style={{ lineHeight: 2.1 }}>
              <p>
                慶應経済研究会は、経済やビジネスに関心のある慶應義塾大学の学生メンバーで構成される、審査制の研究会です。
              </p>
              <p>
                「楽しみたい」「遊びたい」より、「努力したい」「成長したい」──そんな想いを持つ学生が集まる、切磋琢磨できる環境を大切にしています。
              </p>
              <p>
                ここでしか得られない繋がりと経験を通して、あなたの学生生活を、より充実したものに。
              </p>
            </div>

            <div className="mt-8">
              <CTAButton href="/about" variant="outline">研究会について詳しく</CTAButton>
            </div>
          </div>

          {/* Image block */}
          <div>
            <ImagePlaceholder
              aspectRatio="portrait"
              label="活動風景 / ミーティングシーン"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
