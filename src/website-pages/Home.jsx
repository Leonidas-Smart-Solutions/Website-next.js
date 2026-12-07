'use client'

import ClosingCta from '../Components/ClosingCta'
import HomeFaq from '../Components/HomeFaq'
import HomeHero from '../Components/HomeHero'
import HomeIntroduction from '../Components/HomeIntroduction'
import HowItWorksPreview from '../Components/HowItWorksPreview'
import ServicesOverview from '../Components/ServicesOverview'
import Testimonials from '../Components/Testimonials'
import WebsiteChatbot from '../Components/WebsiteChatbot'
import WhoWeSupport from '../Components/WhoWeSupport'
import WhyWorkWithUs from '../Components/WhyWorkWithUs'

function Home() {
  return (
    <main id="main-content">
      <HomeHero />
      <HomeIntroduction />
      <ServicesOverview />
      <WhyWorkWithUs />
      <HowItWorksPreview />
      <WhoWeSupport />
      <Testimonials />
      <HomeFaq />
      <ClosingCta />
      <WebsiteChatbot />
    </main>
  )
}

export default Home
