import { MotionConfig } from 'motion/react'
import BrandTicker from './sections/BrandTicker.jsx'
import FranchiseSection from './sections/FranchiseSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import MenuSection from './sections/MenuSection.jsx'
import StorySection from './sections/StorySection.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import './App.css'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <BrandTicker />
        <StorySection />
        <MenuSection />
        <FranchiseSection />
      </main>
      <SiteFooter />
    </MotionConfig>
  )
}
