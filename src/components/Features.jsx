import {
  Zap,
  Eye,
  Shield,
  Target,
  ShoppingBag,
  Lock,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Auto-Detection',
    description:
      'Connects to the League client via the LCU API. Champion locks are detected instantly — no manual input needed.',
    accent: '#C8942A',
    badge: 'Live',
  },
  {
    icon: Eye,
    title: 'Spell & Passive Viewer',
    description:
      'View Q, W, E, R and passive ability icons for every champion in the game at a glance.',
    accent: '#3B82F6',
    badge: null,
  },
  {
    icon: Shield,
    title: 'Champion Trait Analysis',
    description:
      'Instantly see CC, Healing, Shields, Physical Damage, Magic Damage, and True Damage ratings for each locked champion.',
    accent: '#8B5CF6',
    badge: null,
  },
  {
    icon: Target,
    title: 'Counter Suggestions',
    description:
      'See which champions perform best against each enemy pick, helping you make smarter draft decisions before the game begins.',
    accent: '#EF4444',
    badge: null,
  },
  {
    icon: ShoppingBag,
    title: 'Champion-Specific Counter Items',
    description:
      "Discover counter items your champion can actually build against specific opponents, whether you're facing a difficult lane matchup or trying to shut down a fed enemy carry.",
    accent: '#10B981',
    badge: 'Coming Soon',
  },
  {
    icon: Lock,
    title: 'Read-Only & Safe',
    description:
      'DraftLens is a passive information overlay. It never modifies gameplay, injects into the client, or reveals hidden data.',
    accent: '#64748B',
    badge: null,
  },
]

function FeatureCard({ icon: Icon, title, description, accent, badge }) {
  return (
    <div className="feature-card rounded-2xl p-6 relative overflow-hidden group cursor-default">
      {/* Subtle corner glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 0% 0%, ${accent}0d 0%, transparent 55%)` }}
      />

      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${accent}18`, border: `1px solid ${accent}35` }}
      >
        <Icon size={20} style={{ color: accent }} />
      </div>

      <div className="flex items-center gap-2.5 mb-2">
        <h3 className="font-bold text-white text-base">{title}</h3>
      </div>

      <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest text-gold-500 uppercase mb-3">What It Does</p>
          <h2 className="text-4xl font-black text-white mb-4">
            Everything you need,{' '}
            <span className="gradient-text">nothing you don't</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Purpose-built for the champion select phase. Lightweight, instant, and always in the background.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
        </div>
      </div>
    </section>
  )
}
