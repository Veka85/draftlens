import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import BetaStatus from './components/BetaStatus'
import Donation from './components/Donation'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-navy-950 overflow-x-hidden">
      {/* Global background: radial hero glow + grid */}
      <div className="fixed inset-0 bg-hero-glow pointer-events-none z-0" />
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(26,42,69,0.35) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(26,42,69,0.35) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <BetaStatus />
          <Donation />
          <FAQ />
        </main>
        <Footer />
      </div>
    </div>
  )
}
