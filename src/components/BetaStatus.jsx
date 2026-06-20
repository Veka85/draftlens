import { Star, MessageSquare, RefreshCw, Unlock } from 'lucide-react'

const POINTS = [
  {
    icon: Unlock,
    title: 'Fully Unlocked',
    description: 'Every feature is available during the beta — no premium tier, no feature walls.',
  },
  {
    icon: Star,
    title: 'Completely Free',
    description: 'Download and use DraftLens at no cost for the entire beta period.',
  },
  {
    icon: MessageSquare,
    title: 'Feedback Shapes the App',
    description: 'Your input directly influences what gets built next. Bug reports, ideas — all welcome.',
  },
  {
    icon: RefreshCw,
    title: 'Actively Updated',
    description: 'New champions, patches, and features are integrated as the game evolves.',
  },
]

export default function BetaStatus() {
  return (
    <section id="beta" className="py-24 relative">
      {/* Section separator glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-gold-500/20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5">
        <div
          className="rounded-3xl overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, rgba(13,21,38,0.9) 0%, rgba(7,13,26,0.95) 100%)',
            border: '1px solid rgba(200,148,42,0.2)',
            boxShadow: '0 0 80px rgba(200,148,42,0.06)',
          }}
        >
          {/* Corner gradient decoration */}
          <div
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
            style={{ background: 'radial-gradient(circle at top right, rgba(200,148,42,0.08) 0%, transparent 65%)' }}
          />

          <div className="relative p-10 md:p-14">
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold
                bg-gold-500/10 border border-gold-500/25 text-gold-400 tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                Beta
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Currently in Free Public Beta
            </h2>
            <p className="text-slate-400 mb-10 max-w-xl">
              DraftLens is under active development. All features are live and available to everyone — no accounts, no subscriptions.
            </p>

            {/* Points grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {POINTS.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex gap-4 p-5 rounded-2xl"
                  style={{ background: 'rgba(7,13,26,0.7)', border: '1px solid rgba(26,42,69,0.7)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center
                    bg-gold-500/10 border border-gold-500/20">
                    <Icon size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(26,42,69,0.7)' }}>
              <p className="text-slate-500 text-sm mb-4">
                Features and data accuracy may evolve as the app matures. We appreciate your patience and support.
              </p>
              <a
                href="https://github.com/Veka85/draftlens-releses/releases/download/v1.0.0-beta/DraftLens.Setup.1.0.0.exe"
                className="btn-gold inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-base"
              >
                Download Free Beta
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
