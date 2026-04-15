interface Props {
  titleEn: string
  titleJp: string
  align?: 'left' | 'center'
}

export default function SectionTitle({ titleEn, titleJp, align = 'left' }: Props) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <p
        className="text-keio-gold-500 text-xs tracking-widest uppercase"
        style={{ fontFamily: 'var(--font-inter)' }}
      >
        {titleEn}
      </p>
      <div
        className={`w-px h-8 bg-keio-gold-500 ${align === 'center' ? 'self-center' : ''}`}
        aria-hidden
      />
      <h2
        className="font-serif-jp text-keio-ink-100"
        style={{ fontSize: 'clamp(24px, 4vw, 40px)', lineHeight: 1.4 }}
      >
        {titleJp}
      </h2>
    </div>
  )
}
