import { joinSteps } from '@/data/joinSteps'
import SectionTitle from '@/components/common/SectionTitle'

// Supplemental notes for each step
const STEP_NOTES: Record<string, string> = {
  '01': 'まずはLINEを追加するだけでOK。プレッシャーなし。',
  '02': 'オンライン30分。代表または幹部と1対1のカジュアルな対話。',
  '03': '400〜600字程度が目安。形式は問いません。あなたの言葉で書いてください。',
  '04': '提出から約1週間で結果をお知らせします。',
  '05': '合格後は次回ミーティングから正式メンバーとして活動スタートです。',
}

export default function FiveStepsSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="5 Steps to Join" titleJp="入会までの5ステップ" />
          <p className="text-keio-ink-200 text-sm mt-6" style={{ lineHeight: 2, maxWidth: '560px' }}>
            審査制ですが、プロセスはシンプルです。まず公式LINEを追加するところから始めてください。
          </p>
        </div>

        <ol className="relative max-w-3xl list-none p-0 m-0">
          {joinSteps.map((step, index) => {
            const isLast = index === joinSteps.length - 1
            return (
              <li key={step.number} className="relative flex gap-8 pb-0">
                {/* Timeline vertical line */}
                {!isLast && (
                  <div
                    className="absolute left-[28px] top-[56px] bottom-0 w-px bg-keio-line"
                    aria-hidden
                    style={{ height: 'calc(100% - 16px)' }}
                  />
                )}

                {/* Step number circle */}
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div
                    className="w-14 h-14 flex items-center justify-center border border-keio-gold-500 bg-keio-navy-900 text-keio-gold-500 font-medium z-10"
                    style={{ fontFamily: 'var(--font-inter)', fontSize: '20px' }}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${isLast ? 'pb-0' : 'pb-12'}`}>
                  <h3
                    className="font-serif-jp text-keio-ink-100 font-bold mb-3 mt-3"
                    style={{ fontSize: 'clamp(17px, 2.5vw, 22px)', lineHeight: 1.4 }}
                  >
                    {step.titleJp}
                  </h3>
                  <p className="text-keio-ink-200 text-sm mb-3" style={{ lineHeight: 1.9 }}>
                    {step.description}
                  </p>
                  {STEP_NOTES[step.number] && (
                    <p
                      className="text-keio-gold-400/70 text-xs border-l border-keio-gold-500/30 pl-3"
                      style={{ lineHeight: 1.9 }}
                    >
                      {STEP_NOTES[step.number]}
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
