import { Analytics } from '@vercel/analytics/react'
import HeroSection from './sections/HeroSection'
import CoupleSection from './sections/CoupleSection'
import WeddingDetailsSection from './sections/WeddingDetailsSection'
import ReceptionSection from './sections/ReceptionSection'
import FinalSection from './sections/FinalSection'
import Footer from './components/Footer'

function App() {
  return (
    <main className="relative">
      <HeroSection />
      <CoupleSection />
      <WeddingDetailsSection />
      <ReceptionSection />
      <FinalSection />
      <Footer />
      <Analytics />
    </main>
  )
}

export default App
