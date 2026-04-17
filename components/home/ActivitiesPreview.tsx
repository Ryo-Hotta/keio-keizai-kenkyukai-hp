import { activities } from '@/data/activities'
import SectionTitle from '@/components/common/SectionTitle'
import CTAButton from '@/components/common/CTAButton'
import ImagePlaceholder from '@/components/common/ImagePlaceholder'

export default function ActivitiesPreview() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle titleEn="Activities" titleJp="活動内容" align="center" />
          <p className="text-keio-ink-200 text-sm mt-6 mx-auto" style={{ maxWidth: '480px', lineHeight: 2 }}>
            起業家マインドを醸成する、実践的プログラム。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activities.map((activity) => (
            <div
              key={activity.titleEn}
              className="border border-keio-line bg-keio-navy-900/20 overflow-hidden hover:border-keio-gold-500/50 transition-colors duration-300"
            >
              <ImagePlaceholder
                aspectRatio="video"
                label={activity.titleJp}
              />
              <div className="p-8">
                <span
                  className="block text-keio-gold-400 text-xs tracking-widest uppercase mb-3"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {activity.titleEn}
                </span>
                <h3
                  className="font-serif-jp text-keio-ink-100 mb-4"
                  style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.5 }}
                >
                  {activity.titleJp}
                </h3>
                <p className="text-keio-ink-200 text-sm" style={{ lineHeight: 2 }}>
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <CTAButton href="/activities" variant="outline">活動一覧へ</CTAButton>
        </div>
      </div>
    </section>
  )
}
