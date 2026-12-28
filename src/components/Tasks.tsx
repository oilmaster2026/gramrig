interface Props {
  user: any
  onClaim?: () => void
  onRefresh?: () => void
}

export function Tasks({ user, onRefresh }: Props) {
  const streak = user?.streak ?? 0

  const handleCheckin = async () => {
    try {
      const res = await fetch('http://localhost:3001/tasks/checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telegramId: '12345' })
      })
      if (res.ok && onRefresh) onRefresh()
      else {
        const err = await res.json().catch(() => ({}))
        alert(err.error || 'Уже отмечались сегодня')
      }
    } catch {
      alert('Ошибка сети')
    }
  }

  return (
    <div style={{ padding: '0 16px 20px' }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 16px' }}>Задания</h2>

      {/* Ежедневная отметка */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a, #141414)',
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        border: '1px solid #222'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 600 }}>Ежедневная отметка</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
              Серия: {streak} дней
            </div>
          </div>
          <button
            onClick={handleCheckin}
            style={{
              background: '#f5c542',
              color: '#000',
              fontWeight: 700,
              padding: '10px 16px',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Отметиться
          </button>
        </div>
      </div>

      {/* Другие задания */}
      {[
        { title: 'Подписаться на канал', reward: '+0.001 GRAM', done: false },
        { title: 'Посмотреть рекламу', reward: '+0.0005 GRAM', done: false },
        { title: 'Пригласить друга', reward: '+0.01 GRAM', done: false },
      ].map((task, i) => (
        <div
          key={i}
          style={{
            background: '#141414',
            borderRadius: 14,
            padding: 14,
            marginBottom: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            border: '1px solid #1f1f1f'
          }}
        >
          <div>
            <div style={{ fontWeight: 500 }}>{task.title}</div>
            <div style={{ fontSize: 12, color: '#22c55e', marginTop: 2 }}>{task.reward}</div>
          </div>
          <button
            style={{
              background: '#1f1f1f',
              color: '#888',
              padding: '8px 14px',
              borderRadius: 8,
              border: 'none',
              fontSize: 12
            }}
          >
            Выполнить
          </button>
        </div>
      ))}
    </div>
  )
}
