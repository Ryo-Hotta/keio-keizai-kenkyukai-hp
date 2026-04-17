import { joinSteps } from '@/data/joinSteps'
import SectionTitle from '@/components/common/SectionTitle'
import CTAButton from '@/components/common/CTAButton'

export default function JoinFlowPreview() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle titleEn="Join Us" titleJp="入会までの5ステップ" align="center" />
          <p className="text-keio-ink-200 text-sm mt-6 mx-auto" style={{ maxWidth: '480px', lineHeight: 2 }}>
            審査制サークルとして、志を同じくする仲間を大切に選びます。
          </p>
        </div>

        <ol className="max-w-3xl mx-auto list-none p-0 m-0 space-y-0">
          {joinSteps.map((step, index) => (
            <li
              key={step.number}
              className={`grid gap-6 py-8 items-start ${
                index < joinSteps.length - 1 ? 'border-b border-keio-line' : ''
              }`}
              style={{ gridTemplateColumns: '60px 1fr' }}
            >
              <div
                className="text-keio-gold-500 font-medium pt-1"
                style={{ fontFamily: 'var(--font-inter)', fontSize: '28px', lineHeight: 1 }}
              >
                {step.number}
              </div>
              <div>
                <h3
                  className="font-serif-jp text-keio-ink-100 mb-2"
                  style={{ fontSize: '20px', fontWeight: 700 }}
                >
                  {step.titleJp}
                </h3>
                <p className="text-keio-ink-200 text-sm" style={{ lineHeight: 1.9 }}>
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <CTAButton href="/join" variant="primary">入会案内を見る</CTAButton>
        </div>
      </div>
    </section>
  )
}
