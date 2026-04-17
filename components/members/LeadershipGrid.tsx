import { members } from '@/data/members'
import ImagePlaceholder from '@/components/common/ImagePlaceholder'
import SectionTitle from '@/components/common/SectionTitle'

const LEADERSHIP_ROLES = ['代表', '副代表']

function getLeadership() {
  const leadership = members.filter((m) => LEADERSHIP_ROLES.includes(m.role))
  if (leadership.length > 0) return leadership
  // Fallback: first 2 members
  return members.slice(0, 2)
}

export default function LeadershipGrid() {
  const leaders = getLeadership()

  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16">
          <SectionTitle titleEn="Leadership" titleJp="幹部メンバー" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 max-w-3xl">
          {leaders.map((member, index) => (
            <div key={index} className="flex flex-col">
              {/* Portrait */}
              <div className="relative">
                <ImagePlaceholder
                  aspectRatio="portrait"
                  label={`${member.role}の写真`}
                  className="w-full"
                />
                {/* Gold accent line */}
                <div
                  className="absolute bottom-0 left-0 w-full h-px bg-keio-gold-500"
                  aria-hidden
                />
              </div>

              {/* Info */}
              <div className="mt-6 space-y-2">
                {/* Role badge */}
                <p
                  className="text-keio-gold-500 text-xs tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {member.role}
                </p>
                {/* Name */}
                <h3
                  className="font-serif-jp text-keio-ink-100 font-bold"
                  style={{ fontSize: 'clamp(20px, 3vw, 26px)', lineHeight: 1.4 }}
                >
                  {member.name}
                </h3>
                {/* Faculty / Year */}
                <p className="text-keio-ink-200 text-sm">
                  {member.faculty}・{member.year}年
                </p>
                {/* Comment */}
                {member.comment && (
                  <p
                    className="text-keio-ink-200 text-sm leading-loose mt-4 border-l-2 border-keio-gold-500/40 pl-4"
                  >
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
