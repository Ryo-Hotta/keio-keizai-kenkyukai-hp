import SectionTitle from '@/components/common/SectionTitle'
import { schedule, type ScheduleItem } from '@/data/schedule'

type TimelineItem = ScheduleItem

export default function TimelineSection() {
  return (
    <section className="relative z-10 py-20 md:py-28 bg-keio-navy-800/30 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionTitle titleEn="Annual Schedule" titleJp="年間スケジュール" align="center" />
          <p
            className="text-keio-ink-200 text-sm mt-6 mx-auto"
            style={{ maxWidth: '480px', lineHeight: 2 }}
          >
            4月から3月まで、年間を通じた実践プログラムを展開しています。
          </p>
        </div>

        {/* Timeline grid: 2-column alternating layout */}
        <div className="relative">
          {/* Center line */}
          <div
            className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-keio-line"
            style={{ transform: 'translateX(-0.5px)' }}
            aria-hidden
          />

          <div className="space-y-8">
            {schedule.map((item, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <div key={item.month} className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  {/* Left slot */}
                  <div className={`md:pr-10 ${isLeft ? '' : 'md:order-2'}`}>
                    {isLeft ? (
                      <TimelineCard item={item} alignRight />
                    ) : (
                      <div className="hidden md:block" />
                    )}
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex items-start justify-center" style={{ marginTop: '20px' }}>
                    <div
                      className="w-3 h-3 rounded-full bg-keio-gold-500 shrink-0 absolute"
                      style={{ left: 'calc(50% - 6px)' }}
                      aria-hidden
                    />
                  </div>

                  {/* Right slot */}
                  <div className={`md:pl-10 ${isLeft ? 'md:order-2' : ''}`}>
                    {!isLeft ? (
                      <TimelineCard item={item} alignRight={false} />
                    ) : (
                      <div className="hidden md:block" />
                    )}
                  </div>

                  {/* Mobile: always show */}
                  <div className="md:hidden col-span-1">
                    <TimelineCard item={item} alignRight={false} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineCard({ item, alignRight }: { item: TimelineItem; alignRight: boolean }) {
  return (
    <div
      className={`border border-keio-line bg-keio-navy-800/20 p-6 flex flex-col gap-3 ${
        alignRight ? 'md:text-right' : ''
      }`}
    >
      {/* Month label */}
      <div className={`flex items-center gap-3 ${alignRight ? 'md:flex-row-reverse' : ''}`}>
        <span
          className="text-keio-gold-500 text-xs tracking-widest"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          {item.monthEn}
        </span>
        <span className="font-serif-jp text-keio-ink-100 text-xl font-bold">
          {item.month}
        </span>
      </div>

      {/* Events */}
      <ul
        className={`space-y-2 ${alignRight ? 'md:items-end' : ''} flex flex-col`}
      >
        {item.events.map((ev, i) => (
          <li
            key={i}
            className="text-keio-ink-200 text-sm"
            style={{ lineHeight: 1.8 }}
          >
            {ev}
          </li>
        ))}
      </ul>
    </div>
  )
}
