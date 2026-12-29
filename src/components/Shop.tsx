interface Props {
  user: any
  onRefresh?: () => void
}

const miners = [
  { id: 'starter', name: 'Стартовый майнер', power: 50, income: 0.00175, price: 0.5, stars: 33, days: 365, color: '#22c55e' },
  { id: 'mini', name: 'Майнер Mini', power: 100, income: 0.0035, price: 1, stars: 60, days: 365, color: '#3b82f6' },
  { id: 'pro', name: 'Майнер Pro', power: 300, income: 0.0105, price: 3, stars: 169, days: 365, color: '#a855f7' },
  { id: 'ultra', name: 'Майнер Ultra', power: 500, income: 0.0175, price: 5, stars: 280, days: 365, color: '#f59e0b' },
  { id: 'giga', name: 'Майнер Giga', power: 2000, income: 0.07, price: 20, stars: 1096, days: 365, color: '#ef4444' },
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
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 4px currentColor; }
          50% { box-shadow: 0 0 12px currentColor; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .miner-spin { animation: spin 2s linear infinite; }
        .miner-pulse { animation: pulse 1.5s ease-in-out infinite; }
        .miner-glow { animation: glow 1.5s ease-in-out infinite; }
        .miner-bounce { animation: bounce 1s ease-in-out infinite; }
        .led-blink { animation: blink 0.8s ease-in-out infinite; }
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
      {miners.map((m, idx) => {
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
              {/* Иконка */}
              <div style={{
                width: 36, height: 36,
                borderRadius: 8,
                background: '#1a1a1a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
                border: `1px solid ${m.color}`,
                color: m.color
              }}>
                <span className="miner-spin">⚙️</span>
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

            {/* Анимированное превью */}
            <div style={{
              marginTop: 10,
              height: 40,
              background: '#0a0a0a',
              borderRadius: 6,
              border: '1px solid #222',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              overflow: 'hidden',
              position: 'relative'
            }}>
              {/* Разные анимации для разных майнеров */}
              {m.id === 'starter' && (
                <>
                  <MinerUnit color={m.color} delay={0} type="basic" />
                  <MinerUnit color={m.color} delay={0.2} type="basic" />
                </>
              )}
              {m.id === 'mini' && (
                <>
                  <MinerUnit color={m.color} delay={0} type="dual" />
                  <MinerUnit color={m.color} delay={0.15} type="dual" />
                  <MinerUnit color={m.color} delay={0.3} type="dual" />
                </>
              )}
              {m.id === 'pro' && (
                <>
                  <MinerUnit color={m.color} delay={0} type="rack" />
                  <MinerUnit color={m.color} delay={0.1} type="rack" />
                  <MinerUnit color={m.color} delay={0.2} type="rack" />
                  <MinerUnit color={m.color} delay={0.3} type="rack" />
                </>
              )}
              {m.id === 'ultra' && (
                <>
                  <MinerUnit color={m.color} delay={0} type="tower" />
                  <MinerUnit color={m.color} delay={0.1} type="tower" />
                  <MinerUnit color={m.color} delay={0.2} type="tower" />
                </>
              )}
              {m.id === 'giga' && (
                <>
                  <MinerUnit color={m.color} delay={0} type="mega" />
                  <MinerUnit color={m.color} delay={0.08} type="mega" />
                  <MinerUnit color={m.color} delay={0.16} type="mega" />
                  <MinerUnit color={m.color} delay={0.24} type="mega" />
                  <MinerUnit color={m.color} delay={0.32} type="mega" />
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function MinerUnit({ color, delay, type }: { color: string; delay: number; type: string }) {
  const baseStyle: React.CSSProperties = {
    background: 'linear-gradient(180deg, #2a2a2a, #1a1a1a)',
    border: `1px solid ${color}`,
    borderRadius: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    animationDelay: `${delay}s`
  }

  if (type === 'basic') {
    return (
      <div className="miner-bounce" style={{ ...baseStyle, width: 22, height: 16, animationDelay: `${delay}s` }}>
        <div className="led-blink" style={{ width: 4, height: 4, background: color, borderRadius: '50%', animationDelay: `${delay}s` }} />
      </div>
    )
  }

  if (type === 'dual') {
    return (
      <div className="miner-pulse" style={{ ...baseStyle, width: 20, height: 18, animationDelay: `${delay}s` }}>
        <div style={{ display: 'flex', gap: 2 }}>
          <div className="led-blink" style={{ width: 3, height: 3, background: color, borderRadius: '50%', animationDelay: `${delay}s` }} />
          <div className="led-blink" style={{ width: 3, height: 3, background: color, borderRadius: '50%', animationDelay: `${delay + 0.2}s` }} />
        </div>
      </div>
    )
  }

  if (type === 'rack') {
    return (
      <div className="miner-glow" style={{ ...baseStyle, width: 16, height: 22, animationDelay: `${delay}s`, color }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="led-blink" style={{ width: 8, height: 2, background: color, animationDelay: `${delay}s` }} />
          <div className="led-blink" style={{ width: 8, height: 2, background: color, animationDelay: `${delay + 0.1}s` }} />
          <div className="led-blink" style={{ width: 8, height: 2, background: color, animationDelay: `${delay + 0.2}s` }} />
        </div>
      </div>
    )
  }

  if (type === 'tower') {
    return (
      <div className="miner-bounce" style={{ ...baseStyle, width: 18, height: 26, animationDelay: `${delay}s` }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
          <div className="miner-spin" style={{ fontSize: 8, animationDelay: `${delay}s` }}>⚙️</div>
          <div className="led-blink" style={{ width: 6, height: 2, background: color, animationDelay: `${delay}s` }} />
          <div className="led-blink" style={{ width: 6, height: 2, background: color, animationDelay: `${delay + 0.15}s` }} />
        </div>
      </div>
    )
  }

  if (type === 'mega') {
    return (
      <div className="miner-pulse" style={{ ...baseStyle, width: 14, height: 28, animationDelay: `${delay}s` }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} className="led-blink" style={{ width: 8, height: 2, background: color, animationDelay: `${delay + i * 0.1}s` }} />
          ))}
        </div>
      </div>
    )
  }

  return null
}
