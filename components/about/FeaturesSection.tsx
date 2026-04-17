import SectionTitle from '@/components/common/SectionTitle'
import NumberedFeature from '@/components/common/NumberedFeature'

const features = [
  {
    number: '01',
    titleEn: 'SELECTIVE',
    titleJp: '審査制という選抜',
    description:
      '入会は審査を経て初めて認められます。面談・志望理由書の提出・審査というプロセスを通じて、本気で成長したい人材だけが集まる環境を守っています。緊張感ある競争が、個々の成長を最大化します。',
  },
  {
    number: '02',
    titleEn: 'TITLE FREE',
    titleJp: '肩書き不問の姿勢',
    description:
      '入会審査では、現状の肩書きの凄さを一切考慮しません。今何者でなくても、「努力したい」「自分を変えたい」という強い意欲こそが、私たちの唯一の評価軸です。未来から逆算できる人を求めています。',
  },
  {
    number: '03',
    titleEn: 'POSITIONING',
    titleJp: '起業志向特化のポジショニング',
    description:
      '一般的な交流サークルとは異なり、慶應経済研究会は起業・経営者志向の学生に特化しています。「将来一緒に事業ができる仲間」を見つけるための場として機能しており、目的意識の高さが研究会全体の質を決めます。',
  },
  {
    number: '04',
    titleEn: 'GLOBAL',
    titleJp: 'グローバル・ハッカソン連携',
    description:
      'コミュニティパートナーとしてSol Hack3rs Global Hackathonに参加しています。superteam JPとの連携を通じて、Web3・グローバルビジネスの最前線に触れる機会を提供。世界水準の視座を学内から獲得できます。',
  },
  {
    number: '05',
    titleEn: 'NETWORK',
    titleJp: '慶應ネットワーク',
    description:
      '慶應義塾大学という国内トップクラスの知的環境の中で、各学部・学年を超えた人脈が形成されます。学内のOBOGネットワークとも接続しながら、長期的なキャリアに生きる繋がりを築いていきます。',
  },
] as const

export default function FeaturesSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800/30 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle
            titleEn="5 Features"
            titleJp="5つの特徴"
            align="center"
          />
          <p
            className="text-keio-ink-200 text-sm mt-6 mx-auto"
            style={{ maxWidth: '480px', lineHeight: 2 }}
          >
            一般的な学生サークルとは一線を画す、私たちならではの強みと姿勢。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {features.map((f) => (
            <NumberedFeature
              key={f.number}
              number={f.number}
              titleEn={f.titleEn}
              titleJp={f.titleJp}
              description={f.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
