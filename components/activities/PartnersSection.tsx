import ImagePlaceholder from '@/components/common/ImagePlaceholder'
import SectionTitle from '@/components/common/SectionTitle'

interface Partner {
  nameEn: string
  nameJp: string
  description: string
  label: string
}

const partners: Partner[] = [
  {
    nameEn: 'Sol Hack3rs Global Hackathon',
    nameJp: 'Sol Hack3rs グローバルハッカソン',
    description:
      '国際的なWeb3ハッカソンのコミュニティパートナーとして参加しています。世界中の起業家・エンジニアが集うこのイベントへの参加機会を、研究会メンバーに提供しています。グローバルな舞台でビジネスを創造する経験は、学内では得られない視座をもたらします。',
    label: 'パートナーロゴ',
  },
  {
    nameEn: 'superteam JP',
    nameJp: 'スーパーチーム JP',
    description:
      'Sol Hack3rs Global HackathonのCo-hostを務める、日本のWeb3コミュニティです。Solanaエコシステムを中心に、国内外の起業家・開発者が集まるコミュニティとの連携により、研究会メンバーはWeb3・ブロックチェーン分野の最前線の知見にアクセスできます。',
    label: 'パートナーロゴ',
  },
]

export default function PartnersSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle
            titleEn="Community Partners"
            titleJp="コミュニティパートナー"
            align="center"
          />
          <p
            className="text-keio-ink-200 text-sm mt-6 mx-auto"
            style={{ maxWidth: '480px', lineHeight: 2 }}
          >
            グローバルな舞台に接続するための、戦略的なコミュニティ連携。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {partners.map((partner) => (
            <div
              key={partner.nameEn}
              className="border border-keio-line bg-keio-navy-800/20 p-8 flex flex-col gap-6 transition-all duration-300 hover:border-keio-gold-500/40 hover:bg-keio-navy-800/40"
            >
              {/* Logo placeholder */}
              <ImagePlaceholder
                aspectRatio="square"
                label={partner.label}
                className="w-24 h-24 self-start"
              />

              {/* Name */}
              <div>
                <p
                  className="text-keio-gold-500 text-xs tracking-widest uppercase mb-2"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {partner.nameEn}
                </p>
                <h3
                  className="font-serif-jp text-keio-ink-100"
                  style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.5 }}
                >
                  {partner.nameJp}
                </h3>
              </div>

              {/* Description */}
              <p
                className="text-keio-ink-200 text-sm"
                style={{ lineHeight: 2 }}
              >
                {partner.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
