import { siteConfig } from '@/data/siteConfig'

const contacts = [
  {
    key: 'line',
    label: 'LINE',
    labelJp: '公式LINE',
    description: 'すぐに話したい方はこちら。最速で返信します。',
    ctaText: '開く',
  },
  {
    key: 'instagram',
    label: 'INSTAGRAM',
    labelJp: 'Instagram',
    description: '活動の様子・最新情報を日々発信しています。',
    ctaText: '開く',
  },
  {
    key: 'email',
    label: 'EMAIL',
    labelJp: 'メール',
    description: '詳細なご質問・取材・連携はこちらから。',
    ctaText: '開く',
  },
] as const

function resolveHref(key: 'line' | 'instagram' | 'email'): string {
  const value = siteConfig.contact[key]
  if (value.startsWith('[')) return '#'
  if (key === 'email') return `mailto:${value}`
  return value
}

export default function ContactLinks() {
  return (
    <section className="py-20 md:py-28 bg-keio-navy-900">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((item) => {
            const href = resolveHref(item.key)
            return (
              <a
                key={item.key}
                href={href}
                target={item.key !== 'email' ? '_blank' : undefined}
                rel={item.key !== 'email' ? 'noopener noreferrer' : undefined}
                className="group flex flex-col items-center text-center border border-keio-line hover:border-keio-gold-500/60 bg-keio-navy-800 p-8 transition-colors"
              >
                {/* Icon placeholder */}
                <div className="w-16 h-16 flex items-center justify-center border border-dashed border-keio-gold-500/40 bg-keio-navy-900/50 mb-6">
                  {/* [IMG] aspectRatio=square label='アイコン' */}
                  <span
                    className="text-keio-gold-500/60 text-xs tracking-widest"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Title */}
                <p
                  className="text-keio-gold-500 text-xs tracking-widest mb-2 uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {item.label}
                </p>
                <h3 className="font-serif-jp text-keio-ink-100 text-lg mb-3">
                  {item.labelJp}
                </h3>
                <p className="text-keio-ink-200 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* CTA */}
                <span className="inline-block px-6 py-2 border border-keio-gold-500 text-keio-gold-500 text-xs tracking-widest group-hover:bg-keio-gold-500/10 transition-colors uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {item.ctaText} →
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
