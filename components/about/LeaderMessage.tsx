import ImagePlaceholder from '@/components/common/ImagePlaceholder'
import SectionTitle from '@/components/common/SectionTitle'
import { siteConfig } from '@/data/siteConfig'

export default function LeaderMessage() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800/30 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <SectionTitle titleEn="Message from Leader" titleJp="代表挨拶" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Photo */}
          <div>
            <ImagePlaceholder
              aspectRatio="portrait"
              label="代表写真"
              className="w-full max-w-sm border border-keio-gold-500/20"
            />
          </div>

          {/* Right: Message */}
          <div className="space-y-6">
            <div
              className="space-y-6 text-keio-ink-200"
              style={{ lineHeight: 2, fontSize: '15px' }}
            >
              <p>[要確認: 代表挨拶本文 第1段落（研究会への想い・設立の背景など）]</p>
              <p>[要確認: 代表挨拶本文 第2段落（研究会で実現したいこと・大切にしていること）]</p>
              <p>[要確認: 代表挨拶本文 第3段落（読者へのメッセージ・入会を検討している学生へ）]</p>
              <p>[要確認: 代表挨拶本文 第4段落（締めのメッセージ）]</p>
            </div>

            {/* Signature */}
            <div className="pt-8 border-t border-keio-line">
              <p
                className="text-keio-gold-500 text-xs tracking-widest mb-2"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {siteConfig.nameEn}
              </p>
              <p className="font-serif-jp text-keio-ink-100 text-lg">
                代表 {siteConfig.leader}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
