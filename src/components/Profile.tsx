interface Props {
  user: any
}

export function Profile({ user }: Props) {
  const miners = user?.miners?.length ?? 0
  const power = user?.powerGh ?? 0
  const earned = user?.totalEarned ?? 0

  return (
    <div style={{ padding: '0 16px 20px' }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 16px' }}>Профиль</h2>

      {/* Аватар */}
      <div style={{
        background: '#141414',
        borderRadius: 16,
        padding: 20,
        textAlign: 'center',
        marginBottom: 16,
        border: '1px solid #1f1f1f'
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%',
          background: '#f5c542', color: '#000',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, fontWeight: 700, margin: '0 auto 12px'
        }}>G</div>
        <div style={{ fontWeight: 600, fontSize: 16 }}>Пользователь</div>
        <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>ID: 12345</div>
      </div>

      {/* Статистика */}
      <div style={{
        background: '#141414',
        borderRadius: 14,
        padding: 4,
        marginBottom: 16,
        border: '1px solid #1f1f1f'
      }}>
        {[
          { label: 'Майнеров', value: miners },
          { label: 'Хешрейт', value: `${power} GH/s` },
          { label: 'Всего заработано', value: `${earned.toFixed(4)} GRAM` },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 14px',
              borderBottom: i < 2 ? '1px solid #222' : 'none'
            }}
          >
            <span style={{ color: '#888' }}>{item.label}</span>
            <span style={{ fontWeight: 500 }}>{item.value}</span>
          </div>
        ))}
      </div>

      {/* Рефералка */}
      <div style={{
        background: '#141414',
        borderRadius: 14,
        padding: 16,
        border: '1px solid #1f1f1f'
      }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Реферальная ссылка</div>
        <div style={{
          background: '#0a0a0a',
          borderRadius: 8,
          padding: 10,
          fontSize: 12,
          color: '#888',
          wordBreak: 'break-all'
        }}>
          t.me/gramrig_bot?start=12345
        </div>
        <button
          onClick={() => {
            navigator.clipboard.writeText('t.me/gramrig_bot?start=12345')
            alert('Скопировано')
          }}
          style={{
            marginTop: 10,
            width: '100%',
            background: '#1f1f1f',
            color: '#fff',
            padding: 10,
            borderRadius: 8,
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Копировать
        </button>
      </div>
    </div>
  )
}
