import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Is DraftLens allowed by Riot Games?',
    a: "Yes. DraftLens uses Riot's officially supported LCU (League Client Update) API — the same local API that many approved third-party apps use. It is a read-only informational tool and does not touch or modify the game client in any way. It operates in the same category as champion stats overlays and draft analysis tools that Riot permits.",
  },
  {
    q: 'Does the app modify gameplay or inject into the client?',
    a: "Absolutely not. DraftLens only reads publicly exposed local data through the LCU API. It never writes to the game, injects code, reads game memory, or interacts with the game process in any way. It is a passive overlay — think of it like a reference book that opens alongside your game.",
  },
  {
    q: 'Is DraftLens free to use?',
    a: "Yes — fully free, no account needed, no feature gates. The app is currently in open beta and all features are available to everyone at no cost. If you find value in it, you can optionally support development via Ko-fi.",
  },
  {
    q: 'What platforms are supported?',
    a: "DraftLens is currently Windows-only. It is a native Electron desktop application built specifically for Windows. macOS and Linux support are not planned at this time.",
  },
  {
    q: 'Does it reveal hidden information (e.g. enemy ward locations)?',
    a: "No. DraftLens only surfaces publicly available data: champion names after they are locked in, ability/spell data from Data Dragon, and pre-computed counter/item recommendations from champion.json. It has zero access to in-game hidden information.",
  },
  {
    q: 'Are more features coming?',
    a: "Yes! Smart contextual item recommendations (cross-referenced against your champion's build path vs. the full enemy team composition) is the next major feature in development. Community feedback also heavily influences the roadmap.",
  },
]

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-200"
      style={{
        background: isOpen ? 'rgba(13,21,38,0.9)' : 'rgba(13,21,38,0.5)',
        border: `1px solid ${isOpen ? 'rgba(200,148,42,0.3)' : 'rgba(26,42,69,0.8)'}`,
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
      >
        <span className={`font-semibold text-sm transition-colors ${isOpen ? 'text-gold-400' : 'text-white'}`}>
          {q}
        </span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-gold-500' : ''}`}
        />
      </button>

      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: isOpen ? '300px' : '0' }}
      >
        <p className="px-6 pb-5 text-sm text-slate-400 leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-24 relative">
      {/* Section separator */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(26,42,69,0.8), transparent)' }}
      />

      <div className="max-w-2xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-widest text-gold-500 uppercase mb-3">FAQ</p>
          <h2 className="text-3xl font-black text-white mb-3">
            Common Questions
          </h2>
          <p className="text-slate-400 text-sm">
            Have a question not listed here? Open an issue or reach out.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <FAQItem
              key={i}
              {...faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
