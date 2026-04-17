import { voices } from '@/data/voices'

export default function VoiceGrid() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {voices.map((voice, index) => (
            <figure
              key={index}
              className="border border-keio-line bg-keio-navy-800/40 p-8 md:p-10 flex flex-col"
            >
              {/* Large quotation mark */}
              <div
                className="font-serif-jp text-keio-gold-500 mb-4 select-none"
                aria-hidden
                style={{ fontSize: '56px', lineHeight: 1 }}
              >
                &ldquo;
              </div>

              {/* Quote body */}
              <blockquote
                className="text-keio-ink-100 flex-1 mb-8"
                style={{ fontSize: '15px', lineHeight: 2 }}
              >
                {voice.text}
              </blockquote>

              {/* Author */}
              <figcaption className="flex flex-col gap-1 border-t border-keio-line pt-6">
                <span
                  className="text-keio-gold-400 text-xs tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  — {voice.author}
                </span>
                <span className="text-keio-ink-200 text-xs">
                  {voice.faculty}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
