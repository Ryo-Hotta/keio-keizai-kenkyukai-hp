import { activities } from '@/data/activities'
import ImagePlaceholder from '@/components/common/ImagePlaceholder'
import SectionTitle from '@/components/common/SectionTitle'

const activityDetails: Record<string, string> = {
  WORKSHOP:
    'ビジネスアイデアのブレインストーミングから市場調査・事業計画策定まで、起業の一連のプロセスを実際に体験するプログラムです。メンターによるフィードバックを受けながら、リアルなビジネス思考を身につけます。参加後に「起業に必要な能力や課題が見つかった」「残りの大学生活の時間の使い方が決まった」という声が多く寄せられています。',
  SIMULATION:
    'モノポリー等の実践的なボードゲームを通じて、資源配分・交渉術・戦略的意思決定を体得します。ゲームという形式の中で、経営判断のトレードオフを身をもって経験することで、座学では得られない実践知を習得できます。毎回テーマを変えることで、多角的な経営視点を養います。',
  HACKATHON:
    'Sol Hack3rs Global Hackathonのコミュニティパートナーとして、国際的なハッカソンに参加する機会を提供します。Co-hostのsuperteam JPとの連携によって、Web3・ブロックチェーン・グローバルビジネスの最前線に触れることができます。世界水準の起業家・エンジニアと交流し、自分の視座を一気に引き上げる経験です。',
  STUDY:
    '毎週開催する勉強会・研究発表の場では、最新のビジネストレンド・経営理論・スタートアップ事例を共有し、メンバー間で深い議論を展開します。発表者が持ち回りで担当し、アウトプット力・プレゼン力を同時に鍛えます。参加者同士の多様な専門知識が掛け合わさることで、思いもよらない発見が生まれます。',
}

export default function ActivityCards() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="Programs" titleJp="プログラム一覧" />
          <p
            className="text-keio-ink-200 text-sm mt-8"
            style={{ maxWidth: '560px', lineHeight: 2 }}
          >
            知識の習得にとどまらない、行動・実践・挑戦を組み込んだプログラムを用意しています。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activities.map((activity) => (
            <article
              key={activity.titleEn}
              className="border border-keio-line bg-keio-navy-800/20 flex flex-col transition-all duration-300 hover:border-keio-gold-500/40 hover:bg-keio-navy-800/40"
            >
              {/* Image */}
              <ImagePlaceholder
                aspectRatio="video"
                label={`${activity.titleJp}の様子`}
                className="w-full border-b border-keio-line"
              />

              {/* Body */}
              <div className="p-8 flex flex-col gap-4 flex-1">
                {/* Tag */}
                <span
                  className="text-keio-gold-500 text-xs tracking-widest uppercase self-start border border-keio-gold-500/40 px-3 py-1"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {activity.titleEn}
                </span>

                {/* Title */}
                <h3
                  className="font-serif-jp text-keio-ink-100"
                  style={{ fontSize: '20px', fontWeight: 700, lineHeight: 1.5 }}
                >
                  {activity.titleJp}
                </h3>

                {/* Short description */}
                <p
                  className="text-keio-gold-300/80 text-sm"
                  style={{ lineHeight: 1.8 }}
                >
                  {activity.description}
                </p>

                {/* Divider */}
                <div className="w-6 h-px bg-keio-gold-500/30 my-1" aria-hidden />

                {/* Detail */}
                <p
                  className="text-keio-ink-200 text-sm flex-1"
                  style={{ lineHeight: 2 }}
                >
                  {activityDetails[activity.titleEn] ?? ''}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
