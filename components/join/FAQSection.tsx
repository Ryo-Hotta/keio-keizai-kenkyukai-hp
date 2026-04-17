'use client'

import { faq } from '@/data/faq'
import SectionTitle from '@/components/common/SectionTitle'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export default function FAQSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="FAQ" titleJp="よくある質問" />
        </div>

        <div className="max-w-3xl">
          <Accordion type="multiple" className="space-y-0">
            {faq.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border-b border-keio-line last:border-b-0"
              >
                <AccordionTrigger
                  className="py-6 text-left text-keio-ink-100 hover:text-keio-gold-400 hover:no-underline transition-colors text-sm md:text-base font-medium"
                  style={{ fontFamily: 'var(--font-noto-sans-jp)' }}
                >
                  <span className="flex items-start gap-4">
                    <span
                      className="flex-shrink-0 text-keio-gold-500 text-xs tracking-widest"
                      style={{ fontFamily: 'var(--font-inter)', marginTop: '2px' }}
                    >
                      Q.
                    </span>
                    <span>{item.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-8">
                  <div className="flex items-start gap-4">
                    <span
                      className="flex-shrink-0 text-keio-gold-400 text-xs tracking-widest"
                      style={{ fontFamily: 'var(--font-inter)', marginTop: '2px' }}
                    >
                      A.
                    </span>
                    <p className="text-keio-ink-200 text-sm" style={{ lineHeight: 1.9 }}>
                      {item.a}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
