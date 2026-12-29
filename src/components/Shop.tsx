interface Props {
  user: any
  onRefresh?: () => void
}

const miners = [
  { id: 'starter', name: 'Стартовый майнер', power: 50, income: 0.00175, price: 0.5, stars: 33, days: 365, icon: '⚙️' },
  { id: 'mini', name: 'Майнер Mini', power: 100, income: 0.0035, price: 1, stars: 60, days: 365, icon: '⚙️' },
  { id: 'pro', name: 'Майнер Pro', power: 300, income: 0.0105, price: 3, stars: 169, days: 365, icon: '⚙️' },
  { id: 'ultra', name: 'Майнер Ultra', power: 500, income: 0.0175, price: 5, stars: 280, days: 365, icon: '⚙️' },
  { id: 'giga', name: 'Майнер Giga', power: 2000, income: 0.07, price: 20, stars: 1096, days: 365, icon: '⚙️' },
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

      {/* Карточки майнеров */}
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
              {/* Иконка */}
              <div style={{
                width: 36, height: 36,
                borderRadius: 8,
                background: '#1a1a1a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                border: '1px solid #333'
              }}>
                {m.icon}
              </div>

              {/* Инфо */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{m.name}</div>
                <div style={{ fontSize: 11, color: '#22c55e' }}>
                  {m.power} GH/s • +{m.income} GRAM/день • работает {m.days} дней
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

            {/* Stars цена */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: 8
            }}>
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

            {/* Превью майнера */}
            <div style={{
              marginTop: 10,
              height: 32,
              background: '#0a0a0a',
              borderRadius: 6,
              border: '1px solid #222',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8
            }}>
              {[...Array(Math.min(3, Math.floor(m.power / 50)))].map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 20, height: 16,
                    background: 'linear-gradient(180deg, #333, #1a1a1a)',
                    borderRadius: 2,
                    border: '1px solid #22c55e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 8
                  }}
                >
                  ⚙️
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
