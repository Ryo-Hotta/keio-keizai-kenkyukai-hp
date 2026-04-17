import HeroSection from '@/components/home/HeroSection'
import MessageSection from '@/components/home/MessageSection'
import WhatIsSection from '@/components/home/WhatIsSection'
import ValuesSection from '@/components/home/ValuesSection'
import ActivitiesPreview from '@/components/home/ActivitiesPreview'
import MembersPreview from '@/components/home/MembersPreview'
import VoicesPreview from '@/components/home/VoicesPreview'
import JoinFlowPreview from '@/components/home/JoinFlowPreview'
import FinalCTA from '@/components/home/FinalCTA'

export default function Home() {
  return (
    <>
      <HeroSection />
      <MessageSection />
      <WhatIsSection />
      <ValuesSection />
      <ActivitiesPreview />
      <MembersPreview />
      <VoicesPreview />
      <JoinFlowPreview />
      <FinalCTA />
    </>
  )
}
