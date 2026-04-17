import SectionTitle from '@/components/common/SectionTitle'

const CONDITIONS = [
  '慶應義塾大学在学生であること',
  '学部・学年・性別は不問',
  '起業経験・ビジネス経験は不問',
  '研究会の活動に主体的に取り組める方',
  '週1回のミーティングに原則参加できる方',
]

const NOTES = [
  '他サークルとの兼部は可能ですが、研究会への主体的な関与が前提です',
  '選考は書類（志望理由書）と面談の総合評価で行います',
  '募集時期は年に複数回あります。公式LINEで最新情報をご確認ください',
  '一度不合格になっても、次期募集への再応募を歓迎します',
]

export default function ConditionsSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="Conditions" titleJp="応募条件" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Conditions column */}
          <div>
            <h3
              className="text-keio-gold-500 text-xs tracking-widest uppercase mb-8"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              応募資格
            </h3>
            <ul className="space-y-4 list-none p-0 m-0">
              {CONDITIONS.map((condition, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span
                    className="flex-shrink-0 text-keio-gold-500 mt-0.5"
                    aria-hidden
                    style={{ fontFamily: 'var(--font-inter)', fontSize: '14px' }}
                  >
                    ◆
                  </span>
                  <span className="text-keio-ink-100 text-sm" style={{ lineHeight: 1.9 }}>
                    {condition}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Notes column */}
          <div className="md:border-l md:border-keio-line md:pl-12">
            <h3
              className="text-keio-gold-500 text-xs tracking-widest uppercase mb-8"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              注意事項
            </h3>
            <ul className="space-y-5 list-none p-0 m-0">
              {NOTES.map((note, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span
                    className="flex-shrink-0 text-keio-ink-200/60 mt-0.5"
                    aria-hidden
                    style={{ fontSize: '12px' }}
                  >
                    ※
                  </span>
                  <span className="text-keio-ink-200 text-sm" style={{ lineHeight: 1.9 }}>
                    {note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
