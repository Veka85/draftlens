import { useState } from 'react'

const DD_VER = '16.10.1'
const DD = `https://ddragon.leagueoflegends.com/cdn/${DD_VER}/img`

const champUrl = (k) => `${DD}/champion/${k}.png`
const spellUrl = (s) => `${DD}/spell/${s}.png`
const itemUrl = (id) => `${DD}/item/${id}.png`

const CHAMPIONS = [
  {
    key: 'Darius',
    name: 'Darius',
    badges: [
      { label: 'CC',           color: '#4ade80', bg: 'rgba(34,197,94,0.13)',  border: 'rgba(34,197,94,0.35)' },
      { label: 'PHYSICAL ●●●', color: '#fb923c', bg: 'rgba(251,146,60,0.13)', border: 'rgba(251,146,60,0.35)' },
    ],
    spells:   ['DariusCleave', 'DariusNoxianTacticsONH', 'DariusAxeGrabCone', 'DariusExecute'],
    items:    [3111, 3075, 3110, 3143, 3157],
    counters: ['Malphite', 'Garen', 'Quinn', 'Vayne', 'Fiora'],
  },
  {
    key: 'Ahri',
    name: 'Ahri',
    badges: [
      { label: 'CC',        color: '#4ade80', bg: 'rgba(34,197,94,0.13)',  border: 'rgba(34,197,94,0.35)' },
      { label: 'MAGIC ●●●', color: '#38bdf8', bg: 'rgba(56,189,248,0.13)', border: 'rgba(56,189,248,0.35)' },
      { label: 'HEAL',      color: '#4ade80', bg: 'rgba(34,197,94,0.13)',  border: 'rgba(34,197,94,0.35)' },
    ],
    spells:   ['AhriQ', 'AhriW', 'AhriE', 'AhriR'],
    items:    [3047, 3102, 3165, 3143],
    counters: ['Garen', 'Malphite', 'Annie', 'Diana'],
  },
  {
    key: 'Jinx',
    name: 'Jinx',
    badges: [
      { label: 'CC',          color: '#4ade80', bg: 'rgba(34,197,94,0.13)',  border: 'rgba(34,197,94,0.35)' },
      { label: 'PHYSICAL ●●', color: '#fb923c', bg: 'rgba(251,146,60,0.13)', border: 'rgba(251,146,60,0.35)' },
    ],
    spells:   ['JinxQ', 'JinxW', 'JinxE', 'JinxR'],
    items:    [3047, 3075, 3110, 3165],
    counters: ['Blitzcrank', 'Caitlyn', 'Draven', 'Sivir'],
  },
]

function DDImg({ src, w, h, radius = 0, extraStyle = {} }) {
  const [err, setErr] = useState(false)
  const base = {
    width: w,
    height: h ?? w,
    borderRadius: radius,
    objectFit: 'cover',
    flexShrink: 0,
    display: 'block',
    ...extraStyle,
  }
  if (err) return <div style={{ ...base, background: 'rgba(26,42,69,0.7)' }} />
  return <img src={src} alt="" style={base} onError={() => setErr(true)} />
}

function ChampRow({ champ }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'stretch',
      background: 'rgba(5,10,20,0.85)',
      border: '1px solid rgba(26,42,69,0.9)',
      borderRadius: 5,
      overflow: 'hidden',
      minHeight: 58,
    }}>
      {/* Champion portrait */}
      <DDImg src={champUrl(champ.key)} w={58} />

      {/* Info: name + badges + spells */}
      <div style={{
        flex: 1,
        padding: '6px 8px',
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 5,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: '#e2e8f0', whiteSpace: 'nowrap' }}>
            {champ.name}
          </span>
          {champ.badges.map(b => (
            <span key={b.label} style={{
              fontSize: 8,
              fontWeight: 700,
              padding: '1px 5px',
              borderRadius: 3,
              color: b.color,
              background: b.bg,
              border: `1px solid ${b.border}`,
              whiteSpace: 'nowrap',
              letterSpacing: '0.01em',
            }}>
              {b.label}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 3 }}>
          {champ.spells.map(s => (
            <DDImg key={s} src={spellUrl(s)} w={20} radius={3} />
          ))}
        </div>
      </div>

      {/* Gold separator */}
      <div style={{
        width: 1,
        alignSelf: 'center',
        height: 38,
        flexShrink: 0,
        background: 'linear-gradient(to bottom, transparent, rgba(200,148,42,0.45), transparent)',
      }} />

      {/* Items + Counters zone */}
      <div style={{
        padding: '6px 8px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 5,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{
            fontSize: 7,
            fontWeight: 700,
            color: '#C8942A',
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            flexShrink: 0,
          }}>
            ITEMS
          </span>
          <div style={{ display: 'flex', gap: 2 }}>
            {champ.items.map(id => (
              <DDImg
                key={id}
                src={itemUrl(id)}
                w={22}
                radius={2}
                extraStyle={{ border: '1px solid rgba(200,148,42,0.18)' }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{
            fontSize: 7,
            fontWeight: 700,
            color: '#C8942A',
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            flexShrink: 0,
          }}>
            CNTR
          </span>
          <div style={{ display: 'flex', gap: 2 }}>
            {champ.counters.map(c => (
              <DDImg
                key={c}
                src={champUrl(c)}
                w={20}
                radius={10}
                extraStyle={{ border: '1px solid rgba(200,148,42,0.18)' }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Close button */}
      <div style={{
        width: 18,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(220,38,38,0.06)',
        borderLeft: '1px solid rgba(220,38,38,0.12)',
        flexShrink: 0,
      }}>
        <span style={{ fontSize: 7, color: 'rgba(220,38,38,0.55)', fontWeight: 700 }}>✕</span>
      </div>
    </div>
  )
}

export default function AppMockup() {
  return (
    <div style={{
      width: '100%',
      maxWidth: 520,
      borderRadius: 10,
      overflow: 'hidden',
      background: 'rgba(4,8,16,0.95)',
      border: '1px solid rgba(200,148,42,0.22)',
      boxShadow: '0 0 60px rgba(200,148,42,0.12), 0 24px 80px rgba(0,0,0,0.6)',
    }}>
      {/* Window chrome */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '7px 12px',
        background: 'rgba(10,18,34,0.98)',
        borderBottom: '1px solid rgba(26,42,69,0.9)',
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(220,38,38,0.75)' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(234,179,8,0.75)' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(34,197,94,0.75)' }} />
        </div>
        <img
          src="/logo.png"
          alt="DraftLens"
          style={{ height: 20, width: 'auto' }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e' }} />
          <span style={{ fontSize: 8.5, color: '#22c55e', fontWeight: 600 }}>LCU Connected</span>
        </div>
      </div>

      {/* Enemy team banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 12px',
        background: 'rgba(220,38,38,0.05)',
        borderBottom: '1px solid rgba(220,38,38,0.1)',
      }}>
        <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} />
        <span style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(239,68,68,0.85)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Enemy Team
        </span>
      </div>

      {/* Champion rows */}
      <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {CHAMPIONS.map(c => <ChampRow key={c.key} champ={c} />)}
      </div>

      {/* Status bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '5px 12px',
        borderTop: '1px solid rgba(26,42,69,0.7)',
        background: 'rgba(4,8,16,0.6)',
      }}>
        <span style={{ fontSize: 8.5, color: 'rgba(100,116,139,0.7)' }}>
          Champion Select — Pick Phase 1
        </span>
        <span style={{
          fontSize: 8.5,
          fontWeight: 700,
          background: 'linear-gradient(135deg,#F0D080,#C8942A)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          v0.9 Beta
        </span>
      </div>
    </div>
  )
}
