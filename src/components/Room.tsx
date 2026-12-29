interface Props {
  user: any
  onClaim: () => void
  onRefresh: () => void
}

import { useState } from 'react'
import { Wheel } from './Wheel'

export function Room({ user, onClaim }: Props) {
  const miners = user.miners || []
  const slots = [
    { id: 'L1-S1' },
    { id: 'L1-S2' },
    { id: 'L2-S3' },
    { id: 'L2-S4' },
    { id: 'L3-S5' },
    { id: 'L3-S6' },
  ]

  return (
    <div style={{ padding: '0 12px', maxWidth: 400, margin: '0 auto' }}>
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 4px #0f0; }
          50% { box-shadow: 0 0 10px #0f0; }
        }
        @keyframes wheelSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .monitor-screen {
          animation: blink 1.8s ease-in-out infinite, glow 1.8s ease-in-out infinite;
        }
        .character {
          animation: float 3s ease-in-out infinite;
        }
        .wheel {
          animation: wheelSpin 8s linear infinite;
        }
      `}</style>

      {/* Баланс */}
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



import { Wheel } from './Wheel'

// В компоненте:
const [showWheel, setShowWheel] = useState(false)

const handleWin = async (prize: string, amount: number) => {
  try {
    await fetch('https://gramrig-backend.onrender.com/api/wheel/win', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegramId: '12345', amount })
    })
    onRefresh()
  } catch (e) {
    console.error(e)
  }
}
        
const [showWheel, setShowWheel] = useState(false)

const handleWin = async (prize: string, amount: number) => {
  try {
    await fetch('https://gramrig-backend.onrender.com/api/wheel/win', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegramId: '12345', amount })
    })
    onRefresh()
  } catch (e) {
    console.error(e)
  }
}

<div style={{ fontSize: 11, color: '#888', marginTop: 2 }}>
  Накоплено: +{pendingIncome.toFixed(6)} GRAM
</div>
        
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f5c542' }}>
            {user.balanceGram?.toFixed(8) ?? '0.00000000'} GRAM
          </div>
          <div style={{ fontSize: 10, color: '#888', marginTop: 2 }}>
            Доход от майнинга: +{(user.dailyIncome ?? 0).toFixed(8)} GRAM/день
          </div>
          <div style={{ fontSize: 10, color: '#666', marginTop: 2 }}>
            Майнинг остановится через 11:09:54
          </div>
        </div>
        <button
          onClick={onClaim}
          style={{
            background: 'linear-gradient(135deg, #f5c542, #e0a820)',
            color: '#000',
            fontWeight: 700,
            padding: '10px 16px',
            borderRadius: 20,
            border: 'none',
            cursor: 'pointer',
            fontSize: 12
          }}
        >
          Забрать доход
        </button>
      </div>
const [pendingIncome, setPendingIncome] = useState(0)

useEffect(() => {
  if (user?.dailyIncome && user?.lastCheckin) {
    const now = Date.now()
    const last = new Date(user.lastCheckin).getTime()
    const hours = (now - last) / (1000 * 60 * 60)
    const pending = (user.dailyIncome / 24) * Math.min(hours, 24)
    setPendingIncome(pending)
  }
}, [user])
      {/* Заголовок */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 6,
        padding: '0 4px'
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: '#1a1a0a', border: '1px solid #3a3a1a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14
        }}>🏠</div>
        <span style={{ fontWeight: 600, fontSize: 14 }}>Ваша комната</span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: '#22c55e' }}>
          {user.powerGh ?? 0} GH/s • +{(user.dailyIncome ?? 0).toFixed(8)} GRAM/день
        </span>
      </div>

      <div style={{ fontSize: 10, color: '#555', marginBottom: 8, padding: '0 4px' }}>
        Нажмите (+), чтобы поставить майнер.
      </div>

      {/* PIXEL ROOM */}
      <div style={{
        position: 'relative',
        height: 140,
        borderRadius: 12,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #1a2a3a 0%, #0d1520 100%)',
        border: '1px solid #2a3a4a',
        marginBottom: 12
      }}>
        {/* Книжная полка слева */}
        <div style={{ position: 'absolute', top: 8, left: 6, width: 50, height: 70 }}>
          <div style={{
            width: '100%', height: '100%',
            background: '#2a4a6a',
            border: '2px solid #1a3a5a',
            borderRadius: 2
          }}>
            {/* Книги */}
            <div style={{ position: 'absolute', top: 4, left: 3, width: 6, height: 18, background: '#c0392b' }} />
            <div style={{ position: 'absolute', top: 3, left: 10, width: 5, height: 19, background: '#2980b9' }} />
            <div style={{ position: 'absolute', top: 5, left: 16, width: 6, height: 17, background: '#27ae60' }} />
            <div style={{ position: 'absolute', top: 4, left: 23, width: 4, height: 18, background: '#8e44ad' }} />
            <div style={{ position: 'absolute', top: 6, left: 28, width: 5, height: 16, background: '#e67e22' }} />
            <div style={{ position: 'absolute', top: 28, left: 4, width: 7, height: 16, background: '#16a085' }} />
            <div style={{ position: 'absolute', top: 30, left: 12, width: 6, height: 14, background: '#d35400' }} />
            <div style={{ position: 'absolute', top: 29, left: 19, width: 5, height: 15, background: '#2c3e50' }} />
            {/* Подарок */}
            <div style={{
              position: 'absolute', top: 48, left: 8,
              width: 16, height: 14,
              background: '#e74c3c',
              borderRadius: 2
            }}>
              <div style={{ position: 'absolute', top: -4, left: 6, width: 4, height: 6, background: '#c0392b' }} />
              <div style={{ position: 'absolute', top: 5, left: 0, right: 0, height: 2, background: '#f5c542' }} />
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: 7, width: 2, background: '#f5c542' }} />
            </div>
          </div>
          {/* Lucky Box */}
          <div style={{
            position: 'absolute', bottom: -8, left: 2,
            background: '#1a1a1a',
            padding: '2px 6px',
            borderRadius: 4,
            fontSize: 7,
            color: '#888',
            whiteSpace: 'nowrap'
          }}>
            Бесплатный<br/>Lucky Box
          </div>
        </div>

        {/* Окно */}
        <div style={{
          position: 'absolute', top: 12, left: 70,
          width: 36, height: 40,
          background: 'linear-gradient(180deg, #87ceeb, #b0d4e8)',
          border: '3px solid #5a4a3a'
        }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: '#5a4a3a' }} />
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: '#5a4a3a' }} />
          <div style={{
            position: 'absolute', top: 4, right: 4,
            width: 8, height: 8,
            background: '#f5d76e', borderRadius: '50%'
          }} />
        </div>

        {/* Постер с схемой */}
        <div style={{
          position: 'absolute', top: 10, left: 115,
          width: 40, height: 45,
          background: '#f5f0e0',
          border: '2px solid #8a7a6a',
          padding: 3
        }}>
          <div style={{ width: '100%', height: '100%', border: '1px solid #ccc', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 4, left: 4, width: 6, height: 6, border: '1px solid #333', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', top: 4, right: 4, width: 6, height: 6, border: '1px solid #333', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)', width: 10, height: 8, border: '1px solid #333' }} />
            <div style={{ position: 'absolute', top: 10, left: 7, width: 1, height: 10, background: '#333' }} />
            <div style={{ position: 'absolute', top: 10, right: 7, width: 1, height: 10, background: '#333' }} />
          </div>
        </div>

        {/* Наушники */}
        <div style={{
          position: 'absolute', top: 14, left: 162,
          width: 20, height: 24
        }}>
          <div style={{
            width: 16, height: 10,
            border: '2px solid #333',
            borderRadius: '8px 8px 0 0',
            borderBottom: 'none'
          }} />
          <div style={{
            position: 'absolute', top: 6, left: 0,
            width: 6, height: 10,
            background: '#333', borderRadius: 2
          }} />
          <div style={{
            position: 'absolute', top: 6, right: 4,
            width: 6, height: 10,
            background: '#333', borderRadius: 2
          }} />
        </div>

        {/* Куртка */}
        <div style={{
          position: 'absolute', top: 12, left: 186,
          width: 22, height: 40,
          background: '#2a3a5a',
          borderRadius: '4px 4px 0 0'
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: 6, height: 16, background: '#1a2a4a', borderRadius: '0 0 4px 4px' }} />
          <div style={{ position: 'absolute', top: 0, right: 0, width: 6, height: 16, background: '#1a2a4a', borderRadius: '0 0 4px 4px' }} />
          <div style={{ position: 'absolute', top: 8, left: 8, width: 6, height: 8, background: '#f5c542', borderRadius: 2 }} />
        </div>

        {/* Колесо */}
<div 
  onClick={() => setShowWheel(true)}
  style={{
    position: 'absolute', top: 10, right: 6,
    width: 44, height: 44,
    background: 'linear-gradient(135deg, #f5c542, #e0a820)',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 2px 10px rgba(245,197,66,0.4)',
    cursor: 'pointer'
  }}
>
          <div className="wheel" style={{
            width: 30, height: 30,
            border: '3px solid #000',
            borderRadius: '50%',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: '#000', transform: 'translateY(-50%)' }} />
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: '#000', transform: 'translateX(-50%)' }} />
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 8, height: 8,
              background: '#000', borderRadius: '50%'
            }} />
          </div>
          <div style={{
            position: 'absolute', top: -4, right: -4,
            width: 16, height: 16,
            background: '#e74c3c',
            borderRadius: '50%',
            fontSize: 10,
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700
          }}>1</div>
        </div>
        <div style={{
          position: 'absolute', bottom: 8, right: 8,
          background: '#1a1a1a',
          padding: '2px 6px',
          borderRadius: 4,
          fontSize: 8,
          color: '#888'
        }}>Колесо</div>

        {/* Персонаж */}
        <div className="character" style={{
          position: 'absolute', bottom: 8, left: 55,
          width: 40, height: 55
        }}>
          {/* Голова */}
          <div style={{
            position: 'absolute', top: 0, left: 10,
            width: 20, height: 18,
            background: '#f5c6a0', borderRadius: '50%'
          }} />
          {/* Волосы */}
          <div style={{
            position: 'absolute', top: -2, left: 8,
            width: 24, height: 10,
            background: '#2c1810', borderRadius: '12px 12px 0 0'
          }} />
          {/* Наушники */}
          <div style={{
            position: 'absolute', top: 4, left: 4,
            width: 8, height: 10,
            background: '#1a1a1a', borderRadius: 3
          }} />
          <div style={{
            position: 'absolute', top: 4, right: 4,
            width: 8, height: 10,
            background: '#1a1a1a', borderRadius: 3
          }} />
          <div style={{
            position: 'absolute', top: 2, left: 8,
            width: 24, height: 3,
            background: '#1a1a1a', borderRadius: 2
          }} />
          {/* Глаза */}
          <div style={{ position: 'absolute', top: 7, left: 14, width: 3, height: 3, background: '#1a1a1a', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 7, left: 22, width: 3, height: 3, background: '#1a1a1a', borderRadius: '50%' }} />
          {/* Худи */}
          <div style={{
            position: 'absolute', top: 16, left: 6,
            width: 28, height: 26,
            background: '#f1c40f', borderRadius: 8
          }} />
          {/* Капюшон */}
          <div style={{
            position: 'absolute', top: 14, left: 4,
            width: 32, height: 12,
            background: '#d4a017', borderRadius: '8px 8px 0 0'
          }} />
          {/* Ноги */}
          <div style={{ position: 'absolute', bottom: 0, left: 10, width: 9, height: 12, background: '#2c3e50', borderRadius: '0 0 3px 3px' }} />
          <div style={{ position: 'absolute', bottom: 0, right: 10, width: 9, height: 12, background: '#2c3e50', borderRadius: '0 0 3px 3px' }} />
        </div>

        {/* Монитор */}
        <div style={{
          position: 'absolute', bottom: 12, left: 100,
          width: 32, height: 26,
          background: '#1a1a1a', border: '2px solid #333', borderRadius: 2
        }}>
          <div className="monitor-screen" style={{
            width: '100%', height: '100%',
            background: 'linear-gradient(180deg, #0a2a0a, #001800)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#0f0', fontSize: 7, fontFamily: 'monospace'
          }}>
            {user.powerGh ?? 0}
          </div>
        </div>

        {/* Стол */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 16,
          background: 'linear-gradient(180deg, #3a4a5a, #2a3a4a)',
          borderTop: '2px solid #4a5a6a'
        }} />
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
          marginBottom: 8
        }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>СТОЛ 1</span>
          <span style={{ fontSize: 10, color: '#888' }}>6 слотов • 3 уровня</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {/* Стартовая стойка */}
          <div style={{
            flex: 1,
            background: '#111',
            borderRadius: 8,
            padding: 8,
            border: '1px solid #3a3a1a'
          }}>
            <div style={{
              fontSize: 10,
              color: '#f5c542',
              fontWeight: 600,
              marginBottom: 6,
              textAlign: 'center'
            }}>
              СТАРТОВАЯ СТОЙКА
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {slots.map((slot, i) => {
                const miner = miners[i]
                return (
                  <div
                    key={slot.id}
                    style={{
                      background: miner ? '#0d1a0d' : '#0a0a0a',
                      border: miner ? '1px solid #22c55e' : '1px dashed #333',
                      borderRadius: 4,
                      padding: 6,
                      minHeight: 48,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}
                  >
                    <div style={{
                      position: 'absolute', top: 1, left: 3,
                      fontSize: 7, color: '#555'
                    }}>
                      {slot.id}
                    </div>
                    {miner ? (
                      <>
                        <div style={{ fontSize: 10, color: '#f5c542', marginTop: 6 }}>
                          {miner.name?.replace('Майнер ', '').replace('Стартовый ', '').substring(0, 8) ?? 'Miner'}
                        </div>
                        <div style={{ fontSize: 8, color: '#22c55e' }}>{miner.powerGh} GH/s</div>
                      </>
                    ) : (
                      <>
                        <div style={{ fontSize: 12, color: '#333', marginTop: 6 }}>+</div>
                        <div style={{ fontSize: 7, color: '#444' }}>Пустой слот</div>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Добавить стойку */}
          <div style={{
            width: 90,
            border: '1px dashed #333',
            borderRadius: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#555',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>+</div>
            <div style={{ fontSize: 10 }}>Добавить стойку</div>
          </div>
        </div>
      </div>


      {showWheel && (
  <Wheel onClose={() => setShowWheel(false)} onWin={handleWin} />
)}

      {/* Статистика */}
      <div style={{
        background: '#0a0a0a',
        borderRadius: 10,
        padding: 10,
        border: '1px solid #1a1a1a',
        display: 'flex',
        justifyContent: 'space-around',
        textAlign: 'center'
      }}>
        <div>
          <div style={{ fontSize: 9, color: '#666' }}>СТАТИСТИКА ПРОЕКТА</div>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f5c542' }}>237</div>
          <div style={{ fontSize: 8, color: '#666' }}>Всего участников</div>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#22c55e' }}>12.653 TH/s</div>
          <div style={{ fontSize: 8, color: '#666' }}>Всего GH/s</div>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f5c542' }}>0.19 GRAM</div>
          <div style={{ fontSize: 8, color: '#666' }}>Сумма выводов</div>
        </div>
      </div>{showWheel && (
  <Wheel onClose={() => setShowWheel(false)} onWin={handleWin} />
)}
    </div>
  )
}
