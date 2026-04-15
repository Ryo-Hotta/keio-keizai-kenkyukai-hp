interface Props {
  number: string
  titleEn?: string
  titleJp: string
  description: string
}

export default function NumberedFeature({ number, titleEn, titleJp, description }: Props) {
  return (
    <div className="flex gap-6">
      {/* Number */}
      <div
        className="text-keio-gold-500/40 shrink-0 leading-none select-none"
        style={{ fontFamily: 'var(--font-inter)', fontSize: 'clamp(40px, 5vw, 56px)', fontWeight: 700 }}
        aria-hidden
      >
        {number}
      </div>
      {/* Content */}
      <div className="flex flex-col gap-2 pt-2">
        {titleEn && (
          <p
            className="text-keio-gold-500 text-xs tracking-widest"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            {titleEn}
          </p>
        )}
        <h3 className="font-serif-jp text-keio-ink-100 text-xl md:text-2xl leading-snug">
          {titleJp}
        </h3>
        <p className="text-keio-ink-200 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
