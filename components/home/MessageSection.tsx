import GoldDivider from '@/components/common/GoldDivider'

export default function MessageSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Eyebrow */}
          <p
            className="text-keio-gold-400 text-xs tracking-widest uppercase mb-6"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Message
          </p>

          <GoldDivider width="short" align="center" />

          {/* Main heading */}
          <h2
            className="font-serif-jp text-keio-ink-100 mt-8 mb-12"
            style={{ fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.4 }}
          >
            学生生活は、一度しかない。
          </h2>

          {/* Body text */}
          <div className="space-y-6">
            <p
              className="font-serif-jp text-keio-ink-100"
              style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', lineHeight: 2.2, letterSpacing: '0.02em' }}
            >
              「もう一年が過ぎてしまいました」──そう気づいたときには、もう遅い。
            </p>
            <p
              className="font-serif-jp text-keio-ink-100"
              style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', lineHeight: 2.2, letterSpacing: '0.02em' }}
            >
              動ける学生は、4月の時点で動いている。<br />
              1年の差を埋めるためには、今から行動するしかない。
            </p>
            <p
              className="font-serif-jp text-keio-ink-100"
              style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', lineHeight: 2.2, letterSpacing: '0.02em' }}
            >
              大学生の時間は、最も貴重な資産。<br />
              その使い方が、この先の人生を左右する。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
