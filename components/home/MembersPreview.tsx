import { members } from '@/data/members'
import SectionTitle from '@/components/common/SectionTitle'
import CTAButton from '@/components/common/CTAButton'
import ImagePlaceholder from '@/components/common/ImagePlaceholder'

// Show only first 4 members on the top page preview
const PREVIEW_COUNT = 4

export default function MembersPreview() {
  const previewMembers = members.slice(0, PREVIEW_COUNT)

  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle titleEn="Members" titleJp="メンバー紹介" align="center" />
          <p className="text-keio-ink-200 text-sm mt-6 mx-auto" style={{ maxWidth: '480px', lineHeight: 2 }}>
            多様な学部から集う、行動する学生たち。
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {previewMembers.map((member, index) => (
            <div key={index} className="flex flex-col">
              <ImagePlaceholder
                aspectRatio="portrait"
                label={member.role}
              />
              <div className="mt-4">
                <h4
                  className="font-serif-jp text-keio-ink-100 text-base font-bold mb-1"
                >
                  {member.name}
                </h4>
                <p
                  className="text-keio-gold-400 text-xs tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {member.role}
                </p>
                <p className="text-keio-ink-200 text-xs mt-1">
                  {member.faculty} {member.year}年
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <CTAButton href="/members" variant="outline">メンバー一覧へ</CTAButton>
        </div>
      </div>
    </section>
  )
}
