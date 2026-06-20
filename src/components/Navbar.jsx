import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Beta', href: '#beta' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Support', href: '#support' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="border-b border-navy-700/60"
        style={{ background: 'rgba(4, 8, 16, 0.85)', backdropFilter: 'blur(16px)' }}
      >
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center group">
            <img
              src="/logo.png"
              alt="DraftLens"
              className="h-11 w-auto block"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-slate-400 hover:text-gold-400 transition-colors font-medium"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="https://github.com/Veka85/draftlens-releses/releases/download/v1.0.0-beta/DraftLens.Setup.1.0.0.exe"
            className="hidden md:inline-flex btn-gold px-5 py-2 rounded-lg text-sm"
          >
            Download Beta
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-slate-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-b border-navy-700/60"
          style={{ background: 'rgba(4, 8, 16, 0.97)', backdropFilter: 'blur(16px)' }}
        >
          <nav className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-3">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-gold-400 transition-colors font-medium py-1"
              >
                {label}
              </a>
            ))}
            <a
              href="https://github.com/Veka85/draftlens-releses/releases/download/v1.0.0-beta/DraftLens.Setup.1.0.0.exe"
              onClick={() => setOpen(false)}
              className="btn-gold text-center px-5 py-2.5 rounded-lg text-sm mt-2"
            >
              Download Beta
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
