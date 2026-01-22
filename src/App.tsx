
import './App.css'
import Navbar from './components/landing-page/navbar'
import Hero from './components/landing-page/hero'
import NextDestination from './components/landing-page/next-destination'
import MobileApp from './components/landing-page/mobile-app'
import Footer from './components/landing-page/footer'
import EnterprisePartner from './components/landing-page/enterprise-partner'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <NextDestination />
      <MobileApp />
      <EnterprisePartner />
      <Footer />
    </>
  )
}

export default App
