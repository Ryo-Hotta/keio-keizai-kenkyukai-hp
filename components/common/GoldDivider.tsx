interface Props {
  width?: 'short' | 'full'
  align?: 'left' | 'center'
}

export default function GoldDivider({ width = 'short', align = 'left' }: Props) {
  const widthClass = width === 'short' ? 'w-16' : 'w-full'
  const alignClass = align === 'center' ? 'mx-auto' : ''

  return (
    <div
      className={`h-px bg-keio-gold-500 ${widthClass} ${alignClass}`}
      aria-hidden
    />
  )
}
