import { Heart, Github } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Beta', href: 'https://github.com/Veka85/draftlens-releses/releases/download/v1.0.0-beta/DraftLens.Setup.1.0.0.exe' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Support', href: '#support' },
]

export default function Footer() {
  return (
    <footer className="relative pt-12 pb-8" style={{ borderTop: '1px solid rgba(26,42,69,0.7)' }}>
      <div className="max-w-6xl mx-auto px-5">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <a href="#" className="flex items-center group">
            <img
              src="/logo.png"
              alt="DraftLens"
              className="h-11 w-auto block"
            />
          </a>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-slate-500 hover:text-gold-400 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Ko-fi */}
          <a
            href="https://ko-fi.com/gimli6549"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm"
          >
            <Heart size={14} />
            Support on Ko-fi
          </a>
        </div>

        {/* Divider */}
        <div className="h-px mb-6" style={{ background: 'rgba(26,42,69,0.6)' }} />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>
            This product is not affiliated with or endorsed by Riot Games.
            League of Legends is a trademark of Riot Games, Inc.
          </p>
          <p className="flex items-center gap-1.5 flex-shrink-0">
            Built with <Heart size={11} className="text-gold-500" /> by a solo dev
          </p>
        </div>
      </div>
    </footer>
  )
}
