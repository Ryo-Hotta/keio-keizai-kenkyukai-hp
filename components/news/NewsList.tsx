import { newsItems } from '@/data/newsItems'

function formatDate(dateStr: string): string {
  return dateStr.replace(/-/g, '.')
}

// Cast to mutable array so length comparison works with `as const` tuples
const items = newsItems as readonly { date: string; category: string; title: string; href: string }[]

export default function NewsList() {
  if (items.length === 0) {
    return (
      <section className="py-20 md:py-28 bg-keio-navy-900">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-keio-ink-200 text-center text-sm tracking-wide py-16">
            現在、お知らせはありません。
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-28 bg-keio-navy-900">
      <div className="max-w-6xl mx-auto px-4">
        <ul className="divide-y divide-keio-line">
          {items.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="flex flex-col md:flex-row md:items-start gap-3 md:gap-8 py-8 group transition-colors"
              >
                {/* Date */}
                <time
                  dateTime={item.date}
                  className="shrink-0 text-keio-ink-200 text-sm tracking-widest"
                  style={{ fontFamily: 'var(--font-inter)', minWidth: '100px' }}
                >
                  {formatDate(item.date)}
                </time>

                {/* Category badge */}
                <span
                  className="shrink-0 inline-block px-3 py-0.5 text-xs tracking-wider border border-keio-gold-500/60 text-keio-gold-500"
                  style={{ fontFamily: 'var(--font-inter)', alignSelf: 'flex-start' }}
                >
                  {item.category}
                </span>

                {/* Title */}
                <span className="font-serif-jp text-keio-ink-100 text-base md:text-lg leading-relaxed group-hover:text-keio-gold-300 transition-colors">
                  {item.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
