import { voices } from '@/data/voices'
import SectionTitle from '@/components/common/SectionTitle'

// Show first 3 voices
const PREVIEW_COUNT = 3

export default function VoicesPreview() {
  const previewVoices = voices.slice(0, PREVIEW_COUNT)

  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle titleEn="Voices" titleJp="参加者の声" align="center" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewVoices.map((voice, index) => (
            <div
              key={index}
              className="border border-keio-line bg-keio-navy-900/20 p-10"
            >
              <div
                className="font-serif-jp text-keio-gold-500 mb-4"
                aria-hidden
                style={{ fontSize: '40px', lineHeight: 1 }}
              >
                &ldquo;
              </div>
              <p className="text-keio-ink-200 text-sm mb-6" style={{ lineHeight: 2 }}>
                {voice.text}
              </p>
              <div
                className="text-keio-gold-400 text-xs tracking-widest"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                — {voice.faculty}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
