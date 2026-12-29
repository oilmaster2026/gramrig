interface Props {
  user: any
  onClaim: () => void
  onRefresh: () => void
}

export function Room({ user, onClaim }: Props) {
  const miners = user.miners || []
  const slots = [
    { id: 'L1-S1', row: 1 },
    { id: 'L1-S2', row: 1 },
    { id: 'L1-S3', row: 2 },
    { id: 'L1-S4', row: 2 },
    { id: 'L1-S5', row: 3 },
    { id: 'L1-S6', row: 3 },
  ]

  return (
    <div style={{ padding: '0 12px', maxWidth: 400, margin: '0 auto' }}>
      {/* Баланс + доход */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a0a, #0d0d05)',
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
        border: '1px solid #3a3a1a',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#f5c542' }}>
            {user.balanceGram?.toFixed(8) ?? '0.00000000'} GRAM
          </div>
          <div style={{ fontSize: 11, color: '#888', marginTop: 2 }}>
            Доход от майнинга: +{(user.dailyIncome ?? 0).toFixed(8)} GRAM/день
          </div>
          <div style={{ fontSize: 10, color: '#666', marginTop: 2 }}>
            Майнинг остановится через 1128:02
          </div>
        </div>
        <button
          onClick={onClaim}
          style={{
            background: '#f5c542',
            color: '#000',
            fontWeight: 700,
            padding: '10px 14px',
            borderRadius: 8,
            border: 'none',
            cursor: 'pointer',
            fontSize: 13
          }}
        >
          Забрать доход
        </button>
      </div>

      {/* Заголовок комнаты */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
        padding: '0 4px'
      }}>
        <span style={{ fontSize: 16 }}>🏠</span>
        <span style={{ fontWeight: 600, fontSize: 15 }}>Ваша комната</span>
        <span style={{ marginLeft: 'auto', fontSize: 12, color: '#22c55e' }}>
          {user.powerGh ?? 0} GH/s • +{(user.dailyIncome ?? 0).toFixed(8)} GRAM/день
        </span>
      </div>

      <div style={{ fontSize: 11, color: '#666', marginBottom: 12, padding: '0 4px' }}>
        Нажмите (+), чтобы поставить майнер.
      </div>

      {/* СТОЛ 1 */}
      <div style={{
        background: '#0a0a0a',
        borderRadius: 12,
        padding: 12,
        border: '1px solid #2a2a1a',
        marginBottom: 12
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10
        }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>СТОЛ 1</span>
          <span style={{ fontSize: 11, color: '#888' }}>6 слотов • 3 уровня</span>
        </div>

        {/* Стартовая стойка */}
        <div style={{
          background: '#111',
          borderRadius: 8,
          padding: 10,
          border: '1px solid #3a3a1a',
          marginBottom: 10
        }}>
          <div style={{
            fontSize: 11,
            color: '#f5c542',
            fontWeight: 600,
            marginBottom: 8,
            textAlign: 'center'
          }}>
            СТАРТОВАЯ СТОЙКА
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {slots.map((slot, i) => {
              const miner = miners[i]
              return (
                <div
                  key={slot.id}
                  style={{
                    background: miner ? '#0d1a0d' : '#0a0a0a',
                    border: miner ? '1px solid #22c55e' : '1px dashed #333',
                    borderRadius: 6,
                    padding: 8,
                    minHeight: 60,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 2,
                    left: 4,
                    fontSize: 8,
                    color: '#555'
                  }}>
                    {slot.id}
                  </div>
                  {miner ? (
                    <>
                      <div style={{ fontSize: 14 }}>⚙️</div>
                      <div style={{ fontSize: 9, color: '#f5c542', marginTop: 2 }}>
                        {miner.name?.replace('Майнер ', '').replace('Стартовый ', '') ?? 'Miner'}
                      </div>
                      <div style={{ fontSize: 9, color: '#22c55e' }}>{miner.powerGh} GH/s</div>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: 16, color: '#333' }}>+</div>
                      <div style={{ fontSize: 9, color: '#444' }}>Пустой слот</div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Добавить стойку */}
        <div style={{
          border: '1px dashed #333',
          borderRadius: 8,
          padding: 16,
          textAlign: 'center',
          color: '#555',
          cursor: 'pointer'
        }}>
          <div style={{ fontSize: 20, marginBottom: 4 }}>+</div>
          <div style={{ fontSize: 12 }}>Добавить стойку</div>
        </div>
      </div>

      {/* Статистика проекта */}
      <div style={{
        background: '#0a0a0a',
        borderRadius: 10,
        padding: 12,
        border: '1px solid #1a1a1a',
        display: 'flex',
        justifyContent: 'space-around',
        textAlign: 'center'
      }}>
        <div>
          <div style={{ fontSize: 10, color: '#666' }}>СТАТИСТИКА ПРОЕКТА</div>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f5c542' }}>237</div>
          <div style={{ fontSize: 9, color: '#666' }}>Всего участников</div>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#22c55e' }}>12.652 TH/s</div>
          <div style={{ fontSize: 9, color: '#666' }}>Всего GH/s</div>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f5c542' }}>0.19 GRAM</div>
          <div style={{ fontSize: 9, color: '#666' }}>Сумма выводов</div>
        </div>
      </div>
    </div>
  )
}
