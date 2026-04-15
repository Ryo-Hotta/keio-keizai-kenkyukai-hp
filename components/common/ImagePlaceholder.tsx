interface Props {
  aspectRatio?: 'square' | 'video' | 'portrait' | 'wide'
  label?: string
  className?: string
}

export default function ImagePlaceholder({
  aspectRatio = 'video',
  label,
  className = '',
}: Props) {
  const aspectClass = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
    wide: 'aspect-[16/9]',
  }[aspectRatio]

  return (
    <div
      className={`${aspectClass} ${className} flex flex-col items-center justify-center border border-dashed border-keio-gold-500/40 bg-keio-navy-800/50`}
    >
      {/* [IMG] aspectRatio={aspectRatio} label='{label}' */}
      <span
        className="text-keio-gold-500/60 text-xs tracking-widest"
        style={{ fontFamily: 'var(--font-inter)' }}
      >
        IMAGE
      </span>
      {label && (
        <span className="text-keio-ink-200/50 text-xs mt-1">{label}</span>
      )}
    </div>
  )
}
