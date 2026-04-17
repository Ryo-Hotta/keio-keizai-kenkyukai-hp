import { members } from '@/data/members'
import ImagePlaceholder from '@/components/common/ImagePlaceholder'
import SectionTitle from '@/components/common/SectionTitle'

const LEADERSHIP_ROLES = ['代表', '副代表']

function getGeneralMembers() {
  const general = members.filter((m) => !LEADERSHIP_ROLES.includes(m.role))
  // If no general members found (edge case), return all except first 2
  if (general.length > 0) return general
  return members.slice(2)
}

export default function MemberGrid() {
  const generalMembers = getGeneralMembers()

  if (generalMembers.length === 0) {
    return null
  }

  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="Members" titleJp="メンバー" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 md:gap-8">
          {generalMembers.map((member, index) => (
            <div key={index} className="flex flex-col group">
              {/* Portrait */}
              <div className="relative overflow-hidden">
                <ImagePlaceholder
                  aspectRatio="portrait"
                  label={member.name}
                  className="w-full transition-opacity group-hover:opacity-90"
                />
              </div>

              {/* Info */}
              <div className="mt-4 space-y-1">
                <h3
                  className="font-serif-jp text-keio-ink-100 font-bold text-base"
                >
                  {member.name}
                </h3>
                <p
                  className="text-keio-gold-400 text-xs tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {member.role}
                </p>
                <p className="text-keio-ink-200 text-xs">
                  {member.faculty}・{member.year}年
                </p>
                {member.comment && (
                  <p className="text-keio-ink-200/70 text-xs mt-2 leading-relaxed line-clamp-2">
                    {member.comment}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
