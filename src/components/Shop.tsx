interface Props {
  user: any
  onRefresh?: () => void
}

const miners = [
  { id: 'starter', name: 'Стартовый майнер', power: 50, income: 0.00175, price: 0.5, stars: 33, days: 365, color: '#22c55e', gpus: 1 },
  { id: 'mini', name: 'Майнер Mini', power: 100, income: 0.0035, price: 1, stars: 60, days: 365, color: '#3b82f6', gpus: 2 },
  { id: 'pro', name: 'Майнер Pro', power: 300, income: 0.0105, price: 3, stars: 169, days: 365, color: '#a855f7', gpus: 3 },
  { id: 'ultra', name: 'Майнер Ultra', power: 500, income: 0.0175, price: 5, stars: 280, days: 365, color: '#f59e0b', gpus: 4 },
  { id: 'giga', name: 'Майнер Giga', power: 2000, income: 0.07, price: 20, stars: 1096, days: 365, color: '#ef4444', gpus: 6 },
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
                  {m.power} GH/s • +{m.income} GRAM/день • {m.days} дней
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
                {m.price.toFixed(2)} GRAM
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
              gap: 4,
              padding: '0 8px'
            }}>
              {[...Array(m.gpus)].map((_, i) => (
                <GPUCard key={i} color={m.color} delay={i * 0.15} />
              ))}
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
      width: 36,
      height: 32,
      background: 'linear-gradient(180deg, #2a2a2a, #1a1a1a)',
      borderRadius: 3,
      border: `1px solid ${color}`,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animationDelay: `${delay}s`,
      color
    }}>
      {/* Вентиляторы */}
      <div style={{ display: 'flex', gap: 4 }}>
        <div className="fan" style={{
          width: 12,
          height: 12,
          border: `1.5px solid ${color}`,
          borderRadius: '50%',
          position: 'relative',
          animationDelay: `${delay}s`
        }}>
          <div style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: 4, height: 4,
            background: color,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)'
          }} />
          <div style={{
            position: 'absolute',
            top: 1, left: '50%',
            width: 1, height: 4,
            background: color,
            transform: 'translateX(-50%)'
          }} />
          <div style={{
            position: 'absolute',
            bottom: 1, left: '50%',
            width: 1, height: 4,
            background: color,
            transform: 'translateX(-50%)'
          }} />
        </div>
        <div className="fan" style={{
          width: 12,
          height: 12,
          border: `1.5px solid ${color}`,
          borderRadius: '50%',
          position: 'relative',
          animationDelay: `${delay + 0.1}s`
        }}>
          <div style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: 4, height: 4,
            background: color,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)'
          }} />
          <div style={{
            position: 'absolute',
            top: 1, left: '50%',
            width: 1, height: 4,
            background: color,
            transform: 'translateX(-50%)'
          }} />
          <div style={{
            position: 'absolute',
            bottom: 1, left: '50%',
            width: 1, height: 4,
            background: color,
            transform: 'translateX(-50%)'
          }} />
        </div>
      </div>
      {/* LED индикатор */}
      <div className="led" style={{
        position: 'absolute',
        top: 2, right: 2,
        width: 3, height: 3,
        background: color,
        borderRadius: '50%',
        animationDelay: `${delay}s`
      }} />
    </div>
  )
}
