interface Props {
  user: any
  onRefresh?: () => void
}

const miners = [
  { id: 'starter', name: 'Стартовый майнер', power: 50, income: 0.00175, price: 0.5, stars: 33, days: 365, color: '#22c55e', gpus: 1, payback: 286 },
  { id: 'mini', name: 'Майнер Mini', power: 100, income: 0.0035, price: 1, stars: 60, days: 365, color: '#3b82f6', gpus: 2, payback: 286 },
  { id: 'pro', name: 'Майнер Pro', power: 300, income: 0.0105, price: 3, stars: 169, days: 365, color: '#a855f7', gpus: 3, payback: 286 },
  { id: 'ultra', name: 'Майнер Ultra', power: 500, income: 0.0175, price: 5, stars: 280, days: 365, color: '#f59e0b', gpus: 4, payback: 286 },
  { id: 'giga', name: 'Майнер Giga', power: 2000, income: 0.07, price: 20, stars: 1096, days: 365, color: '#ef4444', gpus: 6, payback: 286 },
  { id: 'tera', name: 'Майнер Tera', power: 5000, income: 0.175, price: 50, stars: 2740, days: 365, color: '#ec4899', gpus: 8, payback: 286 },
  { id: 'peta', name: 'Майнер Peta', power: 10000, income: 0.35, price: 100, stars: 5480, days: 365, color: '#8b5cf6', gpus: 10, payback: 286 },
  { id: 'exa', name: 'Майнер Exa', power: 20000, income: 0.7, price: 200, stars: 10960, days: 365, color: '#06b6d4', gpus: 12, payback: 286 },
]

export function Shop({ user, onRefresh }: Props) {
  const balance = user?.balanceGram ?? 0

  const handleBuy = async (miner: typeof miners[0]) => {
    if (balance < miner.price) {
      alert('Недостаточно GRAM')
      return
    }
    try {
      const res = await fetch('https://gramrig-backend.onrender.com/api/miners/buy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telegramId: '12345', minerId: miner.id })
      })
      if (res.ok) {
        if (onRefresh) onRefresh()
      } else {
        const err = await res.json().catch(() => ({}))
        alert(err.error || 'Ошибка покупки')
      }
    } catch {
      alert('Ошибка сети')
    }
  }

  return (
    <div style={{ padding: '0 12px', maxWidth: 400, margin: '0 auto' }}>
      <style>{`
        @keyframes fanSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ledBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 3px currentColor; }
          50% { box-shadow: 0 0 8px currentColor; }
        }
        .fan { animation: fanSpin 0.4s linear infinite; }
        .led { animation: ledBlink 0.6s ease-in-out infinite; }
        .gpu-glow { animation: glow 1.5s ease-in-out infinite; }
      `}</style>

      {/* Заголовок */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
        padding: '4px 0'
      }}>
        <span style={{ fontSize: 18 }}>☀️</span>
        <span style={{ fontWeight: 600, fontSize: 16 }}>Магазин майнеров</span>
      </div>

      {/* Карточки */}
      {miners.map((m) => {
        const canBuy = balance >= m.price
        const yearIncome = (m.income * 365).toFixed(2)
        return (
          <div
            key={m.id}
            style={{
              background: 'linear-gradient(135deg, #1a1a0a, #0d0d05)',
              borderRadius: 12,
              padding: 12,
              marginBottom: 10,
              border: '1px solid #3a3a1a'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              {/* Иконка GPU */}
              <div style={{
                width: 36, height: 36,
                borderRadius: 8,
                background: '#1a1a1a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `1px solid ${m.color}`
              }}>
                <GPUIcon color={m.color} size={24} />
              </div>

              {/* Инфо */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{m.name}</div>
                <div style={{ fontSize: 11, color: '#22c55e' }}>
                  {m.power} GH/s • +{m.income} GRAM/день
                </div>
                <div style={{ fontSize: 10, color: '#888', marginTop: 2 }}>
                  Окупаемость: {m.payback} дней • +{yearIncome} GRAM/год
                </div>
              </div>

              {/* Цена */}
              <button
                onClick={() => handleBuy(m)}
                disabled={!canBuy}
                style={{
                  background: canBuy ? 'linear-gradient(135deg, #f5c542, #e0a820)' : '#2a2a2a',
                  color: canBuy ? '#000' : '#555',
                  fontWeight: 700,
                  padding: '8px 12px',
                  borderRadius: 20,
                  border: 'none',
                  cursor: canBuy ? 'pointer' : 'not-allowed',
                  fontSize: 12,
                  minWidth: 70
                }}
              >
                {m.price} GRAM
              </button>
            </div>

            {/* Stars */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                background: '#1a1a0a',
                padding: '4px 10px',
                borderRadius: 12,
                border: '1px solid #3a3a1a',
                fontSize: 11,
                color: '#f5c542'
              }}>
                <span>⭐</span>
                <span>{m.stars} Stars</span>
              </div>
            </div>

            {/* Превью видеокарт */}
            <div style={{
              marginTop: 10,
              height: 44,
              background: '#0a0a0a',
              borderRadius: 6,
              border: '1px solid #222',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              padding: '0 6px',
              flexWrap: 'wrap'
            }}>
              {[...Array(Math.min(m.gpus, 8))].map((_, i) => (
                <GPUCard key={i} color={m.color} delay={i * 0.1} />
              ))}
              {m.gpus > 8 && (
                <span style={{ fontSize: 10, color: '#666' }}>+{m.gpus - 8}</span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function GPUIcon({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="20" height="12" rx="2" stroke={color} strokeWidth="1.5" fill="#1a1a1a" />
      <circle className="fan" cx="8" cy="12" r="3" stroke={color} strokeWidth="1" fill="none" />
      <circle className="fan" cx="16" cy="12" r="3" stroke={color} strokeWidth="1" fill="none" style={{ animationDelay: '0.2s' }} />
      <circle cx="8" cy="12" r="1" fill={color} />
      <circle cx="16" cy="12" r="1" fill={color} />
    </svg>
  )
}

function GPUCard({ color, delay }: { color: string; delay: number }) {
  return (
    <div className="gpu-glow" style={{
      width: 28,
      height: 26,
      background: 'linear-gradient(180deg, #2a2a2a, #1a1a1a)',
      borderRadius: 2,
      border: `1px solid ${color}`,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animationDelay: `${delay}s`,
      color
    }}>
      <div style={{ display: 'flex', gap: 2 }}>
        <div className="fan" style={{
          width: 8, height: 8,
          border: `1px solid ${color}`,
          borderRadius: '50%',
          animationDelay: `${delay}s`
        }} />
        <div className="fan" style={{
          width: 8, height: 8,
          border: `1px solid ${color}`,
          borderRadius: '50%',
          animationDelay: `${delay + 0.1}s`
        }} />
      </div>
      <div className="led" style={{
        position: 'absolute', top: 1, right: 1,
        width: 2, height: 2,
        background: color, borderRadius: '50%',
        animationDelay: `${delay}s`
      }} />
    </div>
  )
}
