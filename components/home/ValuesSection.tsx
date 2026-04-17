import { values } from '@/data/values'
import SectionTitle from '@/components/common/SectionTitle'

export default function ValuesSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle titleEn="Our Values" titleJp="3つの価値観" align="center" />
          <p className="text-keio-ink-200 text-sm mt-6 mx-auto" style={{ maxWidth: '480px', lineHeight: 2 }}>
            私たちが大切にしている、研究会の根幹となる考え方。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.number}
              className="border border-keio-line bg-keio-navy-800/20 p-10 transition-all duration-300 hover:-translate-y-1 hover:border-keio-gold-500/50 hover:bg-keio-navy-800/40"
            >
              <span
                className="block text-keio-gold-500 text-sm tracking-widest mb-6"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {v.number}
              </span>
              <h3
                className="font-serif-jp text-keio-ink-100 mb-5"
                style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.6 }}
              >
                {v.titleJp}
              </h3>
              <p className="text-keio-ink-200 text-sm leading-loose" style={{ lineHeight: 2 }}>
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
