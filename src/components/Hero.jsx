import { Download, Heart } from 'lucide-react'
import AppMockup from './AppMockup'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Decorative glow orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(200,148,42,0.10) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-5 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left: text */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6
              bg-gold-500/10 border border-gold-500/30 text-gold-400 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              Free Beta — Now Available
            </div>

            <h1 className="text-5xl lg:text-6xl font-black leading-[1.07] mb-5 text-white">
              Dominate{' '}
              <span className="gradient-text">Champion Select</span>
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-lg">
              A lightweight desktop companion that surfaces champion abilities, traits, and counter suggestions in real time — so you walk into every game with a plan.
            </p>

            {/* CTAs */}
            <div id="download" className="flex flex-wrap gap-4">
              <a
                href="https://github.com/Veka85/draftlens-releses/releases/download/v1.0.0-beta/DraftLens.Setup.1.0.0.exe"
                className="btn-gold inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-base shadow-lg"
              >
                <Download size={18} />
                Download Beta
              </a>
              <a
                href="#support"
                className="btn-outline inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-base"
              >
                <Heart size={18} />
                Support Development
              </a>
            </div>

            {/* Social proof / quick stats */}
            <div className="mt-10 flex flex-wrap gap-6">
              {[
                { label: 'Completely Free', icon: '✓' },
                { label: 'No Game Injection', icon: '✓' },
                { label: 'Windows Desktop', icon: '✓' },
              ].map(({ label, icon }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="text-gold-500 font-bold">{icon}</span>
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: app mockup */}
          <div className="flex justify-center lg:justify-end animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="animate-float">
              <AppMockup />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
