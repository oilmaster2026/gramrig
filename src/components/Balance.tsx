interface Props {
  user: any
  onRefresh?: () => void
}

export function Balance({ user }: Props) {
  const balance = user?.balanceGram ?? 0
  const deposited = user?.totalDeposited ?? 0
  const withdrawn = user?.totalWithdrawn ?? 0

  return (
    <div style={{ padding: '0 16px 20px' }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 16px' }}>Баланс</h2>

      {/* Карточка баланса */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a, #121212)',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        textAlign: 'center',
        border: '1px solid #222'
      }}>
        <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Доступно</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: '#f5c542' }}>
          {balance.toFixed(6)}
        </div>
        <div style={{ fontSize: 14, color: '#888', marginTop: 2 }}>GRAM</div>
      </div>

      {/* Статистика */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        marginBottom: 16
      }}>
        <div style={{ background: '#141414', borderRadius: 12, padding: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: '#888' }}>Внесено</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{deposited.toFixed(4)}</div>
        </div>
        <div style={{ background: '#141414', borderRadius: 12, padding: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: '#888' }}>Выведено</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{withdrawn.toFixed(4)}</div>
        </div>
      </div>

      {/* Кнопки */}
      <div style={{ display: 'flex', gap: 10 }}>
        <button style={{
          flex: 1,
          background: '#f5c542',
          color: '#000',
          fontWeight: 700,
          padding: 14,
          borderRadius: 12,
          border: 'none',
          cursor: 'pointer'
        }}>
          Пополнить
        </button>
        <button style={{
          flex: 1,
          background: '#1f1f1f',
          color: '#fff',
          fontWeight: 600,
          padding: 14,
          borderRadius: 12,
          border: '1px solid #333',
          cursor: 'pointer'
        }}>
          Вывести
        </button>
      </div>
    </div>
  )
}
