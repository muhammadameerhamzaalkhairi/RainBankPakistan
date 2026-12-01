import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import VisionMission from './components/VisionMission'
import HowItWorks from './components/HowItWorks'
import PracticalWork from './components/PracticalWork'
import Campaigns from './components/Campaigns'
import Impact from './components/Impact'
import Media from './components/Media'
import FutureGoals from './components/FutureGoals'
import Team from './components/Team'
import Contact from './components/Contact'
import CoreMessage from './components/CoreMessage'
import Footer from './components/Footer'
import WaveDivider from './components/ui/WaveDivider'
import WaterFill from './components/ui/WaterFill'
import { sections } from './data/content'

function App() {
  return (
    // LazyMotion + `m` components = smaller animation bundle.
    // reducedMotion="user": Motion skips movement when the device asks for reduced motion.
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <WaveDivider from="bg-water-soft" to="var(--color-bg)" />
        <About />
        <WaveDivider from="bg-bg" to="var(--color-leaf-soft)" />
        <VisionMission />
        <WaveDivider from="bg-leaf-soft" to="var(--color-bg)" />
        <HowItWorks />
        <WaveDivider from="bg-bg" to="var(--color-water-soft)" />
        <PracticalWork />
        <WaveDivider from="bg-water-soft" to="var(--color-bg)" />
        {/* Unfinished sections can be switched off in content.js -> sections */}
        {sections.campaigns && <Campaigns />}
        {sections.impact && (
          <>
            <WaveDivider from="bg-bg" to="var(--color-leaf-soft)" />
            <Impact />
            <WaveDivider from="bg-leaf-soft" to="var(--color-bg)" />
          </>
        )}
        {sections.media && <Media />}
        <WaveDivider from="bg-bg" to="var(--color-water-soft)" />
        <FutureGoals />
        <WaveDivider from="bg-water-soft" to="var(--color-bg)" />
        <Team />
        <WaveDivider from="bg-bg" to="var(--color-leaf-soft)" />
        <Contact />
        <CoreMessage />
      </main>
      <Footer />
      <WaterFill />
    </MotionConfig>
    </LazyMotion>
  )
}

export default App
