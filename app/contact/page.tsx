import type { Metadata } from 'next'
import { siteConfig } from '@/data/siteConfig'
import ContactLinks from '@/components/contact/ContactLinks'
import ContactForm from '@/components/contact/ContactForm'
import PageHero from '@/components/layout/PageHero'
import CTAButton from '@/components/common/CTAButton'

const lineUrl = siteConfig.contact.line.startsWith('[') ? '#' : siteConfig.contact.line

export const metadata: Metadata = {
  title: 'お問い合わせ | 慶應経済研究会',
  description: '慶應経済研究会へのお問い合わせはこちら。入会希望・取材・連携のご相談を承ります。',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        en="CONTACT"
        jp="お問い合わせ"
        description="最初の一歩は、メッセージから。"
        variant="centered"
      />

      {/* Contact links (LINE / Instagram / Email) */}
      <ContactLinks />

      {/* Contact form */}
      <ContactForm />

      {/* CTA section (inline) */}
      <section className="border-t border-keio-line py-20 md:py-28 bg-keio-navy-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2
            className="font-serif-jp text-keio-ink-100 mb-8"
            style={{ fontSize: 'clamp(22px, 4vw, 32px)', lineHeight: 1.5 }}
          >
            すぐに話したい方は、<br />
            <span className="text-keio-gold-300">LINEが最速です。</span>
          </h2>
          <CTAButton href={lineUrl} variant="primary">LINE で話す</CTAButton>
        </div>
      </section>
    </>
  )
}
