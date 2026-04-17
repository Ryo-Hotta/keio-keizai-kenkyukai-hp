import SectionTitle from '@/components/common/SectionTitle'

const WHO_ITEMS = [
  {
    label: '起業したい！！',
    detail: '漠然とでもいい。「いつか自分でやってみたい」という気持ちがある人。',
  },
  {
    label: '将来、終身雇用は嫌だ',
    detail: '会社に依存した働き方に疑問を持ち、自分の力で切り拓きたいと考えている人。',
  },
  {
    label: '何か成し遂げたいことがある',
    detail: '夢は大きくても小さくてもいい。とにかく「何かやりたい」という意志がある人。',
  },
  {
    label: '今の自分を変えたい',
    detail: '現状に満足できず、本気で動ける環境・仲間を求めている人。',
  },
]

export default function WhoSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="Who We're Looking For" titleJp="こんな人を求めています" />
        </div>

        <ul className="space-y-0 max-w-3xl list-none p-0 m-0">
          {WHO_ITEMS.map((item, index) => (
            <li
              key={index}
              className={`flex items-start gap-6 py-8 ${
                index < WHO_ITEMS.length - 1 ? 'border-b border-keio-line' : ''
              }`}
            >
              {/* Checkmark */}
              <span
                className="flex-shrink-0 w-6 h-6 flex items-center justify-center border border-keio-gold-500 text-keio-gold-500 mt-1"
                aria-hidden
                style={{ fontSize: '12px', fontFamily: 'var(--font-inter)' }}
              >
                ✓
              </span>

              <div>
                <h3
                  className="font-serif-jp text-keio-ink-100 font-bold mb-2"
                  style={{ fontSize: 'clamp(16px, 2.5vw, 20px)', lineHeight: 1.4 }}
                >
                  {item.label}
                </h3>
                <p className="text-keio-ink-200 text-sm" style={{ lineHeight: 1.9 }}>
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
