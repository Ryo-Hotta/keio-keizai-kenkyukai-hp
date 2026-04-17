import ImagePlaceholder from '@/components/common/ImagePlaceholder'
import SectionTitle from '@/components/common/SectionTitle'

export default function StorySection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Text */}
          <div>
            <div className="mb-12">
              <SectionTitle titleEn="Our Story" titleJp="成り立ちと理念" />
            </div>

            <div className="space-y-8 text-keio-ink-200" style={{ lineHeight: 2, fontSize: '15px' }}>
              <p>
                慶應経済研究会は、「ここでしか得られない繋がりと経験を通して、あなたの学生生活をより充実したものにしたい」という想いから生まれました。
                起業・ビジネスを志す学生が、志を同じくする仲間と出会い、互いを高め合える場が必要だと感じたのが、その出発点です。
              </p>

              <p>
                私たちが大切にしているのは、「切磋琢磨できる環境」です。
                「楽しみたい」「遊びたい」よりも、「努力したい」「成長したい」という意欲を持つ学生が集まる。
                その緊張感のある環境こそが、個人の能力を最速で引き上げる場になると信じています。
                だからこそ、入会には審査という関門を設けています。
              </p>

              <p>
                友達は自然にできる。しかし将来、事業を共に推進できるような仲間は、意識的に求めなければ出会えません。
                慶應経済研究会は、そのような真剣な出会いの場であり続けることを、研究会の根幹に据えています。
                ここで築いた関係が、10年後・20年後の事業の礎になる——そう確信しています。
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="lg:mt-20">
            <ImagePlaceholder
              aspectRatio="portrait"
              label="研究会の活動風景"
              className="w-full border border-keio-gold-500/20"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
