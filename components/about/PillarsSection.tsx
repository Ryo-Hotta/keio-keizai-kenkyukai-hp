import { values } from '@/data/values'
import SectionTitle from '@/components/common/SectionTitle'

export default function PillarsSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="3 Pillars" titleJp="3つの柱" />
          <p
            className="text-keio-ink-200 text-sm mt-8"
            style={{ maxWidth: '560px', lineHeight: 2 }}
          >
            研究会のすべての活動・選考・文化は、この3つの信念から派生しています。
            単なるスローガンではなく、日々の行動指針として機能するものです。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.number}
              className="border border-keio-line bg-keio-navy-800/20 p-10 flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-keio-gold-500/50 hover:bg-keio-navy-800/40"
            >
              {/* Number */}
              <span
                className="text-keio-gold-500 text-xs tracking-widest"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {v.number}
              </span>

              {/* English label */}
              <div>
                <p
                  className="text-keio-gold-500/60 text-xs tracking-widest mb-3 uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {v.titleEn}
                </p>
                <h3
                  className="font-serif-jp text-keio-ink-100"
                  style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.6 }}
                >
                  {v.titleJp}
                </h3>
              </div>

              {/* Divider */}
              <div className="w-8 h-px bg-keio-gold-500/40" aria-hidden />

              {/* Description */}
              <p
                className="text-keio-ink-200 text-sm"
                style={{ lineHeight: 2 }}
              >
                {v.description}
              </p>

              {/* Extended detail per pillar */}
              {v.number === '01' && (
                <p
                  className="text-keio-ink-200/70 text-xs border-t border-keio-line pt-4"
                  style={{ lineHeight: 1.9 }}
                >
                  普通に大学生活をしていても友達しか増えない。将来起業家・経営者を目指すならば、仲間が必要だ。
                  仲間を集めるのが最もできる時間が、学生の時間。
                </p>
              )}
              {v.number === '02' && (
                <p
                  className="text-keio-ink-200/70 text-xs border-t border-keio-line pt-4"
                  style={{ lineHeight: 1.9 }}
                >
                  審査では現状の肩書きを一切考慮しない。今何者でなくても、未来に向けて変化を望む人こそ、
                  私たちが一緒に歩みたい仲間だ。
                </p>
              )}
              {v.number === '03' && (
                <p
                  className="text-keio-ink-200/70 text-xs border-t border-keio-line pt-4"
                  style={{ lineHeight: 1.9 }}
                >
                  どれほど優れた構想も、行動なくして形にはならない。考えながら動く。
                  動きながら学ぶ。そのサイクルが自分を変える。
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
