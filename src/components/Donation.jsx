import { Heart, Coffee, Zap, Star } from 'lucide-react'

const PERKS = [
  { icon: Zap, text: 'Faster feature development' },
  { icon: Star, text: 'Support a solo dev project' },
  { icon: Coffee, text: 'Keeps the servers caffeinated' },
]

export default function Donation() {
  return (
    <section id="support" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left: text */}
          <div>
            <p className="text-xs font-bold tracking-widest text-gold-500 uppercase mb-3">Community Supported</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5">
              Enjoyed DraftLens?<br />
              <span className="gradient-text">Buy me a coffee.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              DraftLens is built and maintained by a solo developer. There's no corporate backing, no premium tier — just a passion project that takes real time to improve.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Donations are <span className="text-white font-medium">completely optional</span> and never unlock features — but they go a long way toward keeping the project alive and growing.
            </p>

            <ul className="flex flex-col gap-3 mb-8">
              {PERKS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-gold-500/10 border border-gold-500/20">
                    <Icon size={14} className="text-gold-400" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: donation card */}
          <div className="flex justify-center lg:justify-end">
            <div
              className="w-full max-w-sm rounded-3xl p-8 text-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, rgba(13,21,38,0.9) 0%, rgba(7,13,26,0.95) 100%)',
                border: '1px solid rgba(200,148,42,0.25)',
                boxShadow: '0 0 60px rgba(200,148,42,0.08), 0 24px 60px rgba(0,0,0,0.5)',
              }}
            >
              {/* Background glow */}
              <div
                className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(200,148,42,0.12) 0%, transparent 70%)' }}
              />

              <div className="relative">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5
                  bg-gold-500/10 border border-gold-500/20">
                  <Heart size={28} className="text-gold-400" />
                </div>

                <h3 className="text-xl font-black text-white mb-2">Support Development</h3>
                <p className="text-sm text-slate-400 mb-6">
                  Any amount helps. Even a coffee goes a long way.
                </p>

                <a
                  href="https://ko-fi.com/gimli6549"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-base mb-4"
                >
                  <Coffee size={18} />
                  Support on Ko-fi
                </a>

                <p className="text-xs text-slate-600">
                  Powered by Ko-fi · Secure · Optional
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
