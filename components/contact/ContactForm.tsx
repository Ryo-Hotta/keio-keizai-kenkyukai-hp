'use client'

import { siteConfig } from '@/data/siteConfig'

export default function ContactForm() {
  const lineHref = siteConfig.contact.line.startsWith('[') ? '#' : siteConfig.contact.line

  return (
    <section className="py-20 md:py-28 border-t border-keio-line bg-keio-navy-900">
      <div className="max-w-2xl mx-auto px-4 text-center">
        {/* Section heading */}
        <p
          className="text-keio-gold-500 text-xs tracking-widest mb-4 uppercase"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          CONTACT US
        </p>
        <h2
          className="font-serif-jp text-keio-ink-100 mb-6"
          style={{ fontSize: 'clamp(22px, 4vw, 32px)', lineHeight: 1.4 }}
        >
          お問い合わせは<br />
          <span className="text-keio-gold-300">LINEが最速です。</span>
        </h2>
        <p className="text-keio-ink-200 text-sm leading-relaxed mb-10 max-w-md mx-auto">
          入会希望・取材・連携のご相談など、<br />
          どんなことでもお気軽にご連絡ください。<br />
          通常24時間以内に返信しています。
        </p>

        {/* LINE CTA button */}
        <a
          href={lineHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-keio-gold-500 text-keio-navy-900 text-sm font-semibold tracking-wider px-10 py-4 hover:bg-keio-gold-400 transition-colors"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          LINE で話す →
        </a>

        <p className="text-keio-ink-200/50 text-xs mt-6">
          LINEアプリが開きます
        </p>
      </div>
    </section>
  )
}
