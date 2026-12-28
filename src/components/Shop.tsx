interface Props {
  user: any
  onBuy?: (minerId: number) => void
  onRefresh?: () => void
}

const miners = [
  { id: 1, name: 'Стартовый', power: 50, income: 0.00175, price: 0.5, days: 365 },
  { id: 2, name: 'Mini', power: 100, income: 0.0035, price: 1, days: 365 },
  { id: 3, name: 'Pro', power: 300, income: 0.0105, price: 3, days: 365 },
  { id: 4, name: 'Ultra', power: 500, income: 0.0175, price: 5, days: 365 },
  { id: 5, name: 'Giga', power: 2000, income: 0.07, price: 20, days: 365 },
]

export function Shop({ user, onBuy, onRefresh }: Props) {
  const balance = user?.balanceGram ?? 0

  const handleBuy = async (miner: typeof miners[0]) => {
    if (balance < miner.price) {
      alert('Недостаточно GRAM')
      return
    }
    if (onBuy) {
      onBuy(miner.id)
    } else if (onRefresh) {
      // fallback если onBuy не передан
      try {
        const res = await fetch('http://localhost:3001/miners/buy', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ telegramId: '12345', minerId: miner.id })
        })
        if (res.ok) onRefresh()
        else {
          const err = await res.json().catch(() => ({}))
          alert(err.error || 'Ошибка покупки')
        }
      } catch {
        alert('Ошибка сети')
      }
    }
  }

  return (
    <div style={{ padding: '0 16px 20px' }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 4px' }}>Магазин</h2>
      <div style={{ fontSize: 13, color: '#888', marginBottom: 16 }}>
        Баланс: <span style={{ color: '#f5c542' }}>{balance.toFixed(4)} GRAM</span>
      </div>

      {miners.map((m) => {
        const canBuy = balance >= m.price
        return (
          <div
            key={m.id}
            style={{
              background: '#141414',
              borderRadius: 14,
              padding: 14,
              marginBottom: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              border: '1px solid #1f1f1f'
            }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: '#1a1a1a', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: 20
            }}>⚙️</div>

            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{m.name}</div>
              <div style={{ fontSize: 12, color: '#22c55e', marginTop: 2 }}>
                {m.power} GH/s · +{m.income} GRAM/день
              </div>
              <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>
                Срок: {m.days} дней
              </div>
            </div>

            <button
              onClick={() => handleBuy(m)}
              disabled={!canBuy}
              style={{
                background: canBuy ? '#f5c542' : '#2a2a2a',
                color: canBuy ? '#000' : '#555',
                fontWeight: 700,
                padding: '8px 12px',
                borderRadius: 10,
                border: 'none',
                cursor: canBuy ? 'pointer' : 'not-allowed',
                fontSize: 13,
                minWidth: 70
              }}
            >
              {m.price} GRAM
            </button>
          </div>
        )
      })}
    </div>
  )
}
