import type { Metadata } from 'next'
import { siteConfig } from '@/data/siteConfig'
import NewsList from '@/components/news/NewsList'
import PageHero from '@/components/layout/PageHero'

const lineUrl = siteConfig.contact.line.startsWith('[') ? '#' : siteConfig.contact.line
const instagramUrl = siteConfig.contact.instagram.startsWith('[') ? '#' : siteConfig.contact.instagram

export const metadata: Metadata = {
  title: 'お知らせ | 慶應経済研究会',
  description: '慶應経済研究会の最新情報・イベント・活動報告をお届けします。',
}

export default function NewsPage() {
  return (
    <>
      <PageHero
        en="NEWS"
        jp="お知らせ"
        description="研究会の、最新動向。"
        variant="centered"
      />

      {/* News list */}
      <NewsList />

      {/* CTA section (inline) */}
      <section className="border-t border-keio-line py-20 md:py-28 bg-keio-navy-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p
            className="text-keio-gold-500 text-xs tracking-widest mb-6 uppercase"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            FOLLOW US
          </p>
          <h2
            className="font-serif-jp text-keio-ink-100 mb-8"
            style={{ fontSize: 'clamp(22px, 4vw, 32px)', lineHeight: 1.5 }}
          >
            最新情報は公式SNSでも発信中
          </h2>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href={lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-keio-gold-500 text-keio-gold-500 hover:bg-keio-gold-500/10 transition-colors text-xs tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              LINE / 公式
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-keio-gold-500 text-keio-gold-500 hover:bg-keio-gold-500/10 transition-colors text-xs tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
