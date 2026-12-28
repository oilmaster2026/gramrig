interface Props {
  tab: string
  setTab: (tab: string) => void
}

export function BottomNav({ tab, setTab }: Props) {
  const items = [
    { id: 'room', label: 'Комната', icon: '🏠' },
    { id: 'shop', label: 'Магазин', icon: '🛒' },
    { id: 'tasks', label: 'Задания', icon: '📋' },
    { id: 'balance', label: 'Баланс', icon: '💳' },
    { id: 'profile', label: 'Профиль', icon: '👤' },
  ]

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 420,
      height: 60,
      background: '#111',
      borderTop: '1px solid #222',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      zIndex: 100
    }}>
      {items.map((item) => {
        const active = tab === item.id
        return (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              padding: '6px 4px',
              color: active ? '#f5c542' : '#666',
              fontSize: 11,
              fontWeight: active ? 600 : 400,
              minWidth: 52
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
