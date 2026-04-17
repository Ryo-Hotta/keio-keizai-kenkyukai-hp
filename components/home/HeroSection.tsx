import { siteConfig } from '@/data/siteConfig'
import CTAButton from '@/components/common/CTAButton'
import ImagePlaceholder from '@/components/common/ImagePlaceholder'

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-keio-navy-900 particle-bg"
      style={{ paddingTop: '120px', paddingBottom: '80px' }}
    >
      {/* Gold radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            'radial-gradient(ellipse at 20% 30%, rgba(201,168,76,0.08), transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(13,33,69,0.6), transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
        {/* Eyebrow */}
        <div
          className="flex items-center gap-4 mb-8 text-keio-gold-500"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          <span className="block w-10 h-px bg-keio-gold-500" aria-hidden />
          <span className="text-xs tracking-widest uppercase">{siteConfig.nameEn}</span>
        </div>

        {/* H1 */}
        <h1
          className="font-serif-jp text-keio-ink-100 mb-8 leading-tight"
          style={{ fontSize: 'clamp(40px, 7vw, 72px)', letterSpacing: '0.02em', lineHeight: 1.3 }}
        >
          すべては、<br />
          行動から<span className="text-keio-gold-300">はじまる。</span>
        </h1>

        {/* Sub copy */}
        <p
          className="text-keio-ink-200 mb-12 leading-loose"
          style={{ fontSize: '16px', maxWidth: '560px', lineHeight: 2 }}
        >
          慶應義塾大学の審査制サークル。<br />
          起業・ビジネスを志す学生のための、切磋琢磨の場。<br />
          友達ではなく、将来一緒に事業ができる仲間を、ここで。
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-16">
          <CTAButton href="/join" variant="primary">入会案内を見る</CTAButton>
          <CTAButton href="/about" variant="outline">研究会について</CTAButton>
        </div>

        {/* Main visual */}
        <ImagePlaceholder
          aspectRatio="video"
          label="研究会集合写真 / メインビジュアル"
        />
      </div>
    </section>
  )
}
