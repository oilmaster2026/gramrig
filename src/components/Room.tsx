interface Props {
  user: any
  onClaim: () => void
  onRefresh: () => void
}

export function Room({ user, onClaim }: Props) {
  const miners = user.miners || []
  const slots = [
    { id: 'L1-S1' },
    { id: 'L1-S2' },
    { id: 'L1-S3' },
    { id: 'L1-S4' },
    { id: 'L1-S5' },
    { id: 'L1-S6' },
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
          50% { transform: translateY(-3px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px #0f0; }
          50% { box-shadow: 0 0 12px #0f0, 0 0 20px rgba(0,255,0,0.4); }
        }
        @keyframes lampSwing {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .monitor-screen {
          animation: blink 1.5s ease-in-out infinite, glow 1.5s ease-in-out infinite;
        }
        .character {
          animation: float 2.8s ease-in-out infinite;
        }
        .lamp {
          animation: lampSwing 4s ease-in-out infinite;
          transform-origin: top center;
        }
        .star { animation: starTwinkle 2s ease-in-out infinite; }
        .star2 { animation: starTwinkle 2.6s ease-in-out infinite 0.4s; }
        .miner-spin { animation: spin 2.5s linear infinite; }
      `}</style>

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
        marginBottom: 8,
        padding: '0 4px'
      }}>
        <span style={{ fontSize: 16 }}>🏠</span>
        <span style={{ fontWeight: 600, fontSize: 15 }}>Ваша комната</span>
        <span style={{ marginLeft: 'auto', fontSize: 12, color: '#22c55e' }}>
          {user.powerGh ?? 0} GH/s
        </span>
      </div>

      {/* PIXEL ROOM ANIMATION */}
      <div style={{
        position: 'relative',
        height: 180,
        borderRadius: 12,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0c2438 0%, #081828 40%, #0e0e18 100%)',
        border: '2px solid #252535',
        marginBottom: 12
      }}>
        {/* Окно */}
        <div style={{
          position: 'absolute', top: 10, left: 10,
          width: 40, height: 40,
          background: 'linear-gradient(180deg, #0a1c30, #050e18)',
          border: '2px solid #4a3a28'
        }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: '#4a3a28' }} />
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: '#4a3a28' }} />
          <div style={{
            position: 'absolute', top: 4, right: 4,
            width: 10, height: 10,
            background: '#e8e0c0', borderRadius: '50%',
            boxShadow: '0 0 6px rgba(232,224,192,0.4)'
          }} />
          <div className="star" style={{ position: 'absolute', top: 6, left: 5, width: 2, height: 2, background: '#fff', borderRadius: '50%' }} />
          <div className="star2" style={{ position: 'absolute', bottom: 8, left: 10, width: 2, height: 2, background: '#aad4ff', borderRadius: '50%' }} />
        </div>

        {/* Лампа */}
        <div className="lamp" style={{ position: 'absolute', top: 4, left: '36%', width: 16 }}>
          <div style={{ width: 2, height: 14, background: '#666', margin: '0 auto' }} />
          <div style={{
            width: 16, height: 11,
            background: '#f5c542',
            borderRadius: '0 0 8px 8px',
            margin: '0 auto',
            boxShadow: '0 0 16px rgba(245,197,66,0.6)'
          }} />
        </div>

        {/* Постер */}
        <div style={{
          position: 'absolute', top: 12, left: '50%',
          width: 28, height: 34,
          background: '#2a2a4a',
          border: '2px solid #444',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12
        }}>⚡</div>

        {/* Полка */}
        <div style={{ position: 'absolute', top: 6, right: 6, width: 48, height: 52 }}>
          <div style={{ position: 'absolute', top: 18, left: 0, right: 0, height: 3, background: '#6b4423' }} />
          <div style={{ position: 'absolute', top: 36, left: 0, right: 0, height: 3, background: '#6b4423' }} />
          <div style={{ position: 'absolute', top: 4, left: 2, width: 7, height: 14, background: '#c0392b' }} />
          <div style={{ position: 'absolute', top: 3, left: 10, width: 5, height: 15, background: '#2980b9' }} />
          <div style={{ position: 'absolute', top: 5, left: 16, width: 6, height: 13, background: '#27ae60' }} />
          <div style={{ position: 'absolute', top: 22, left: 3, width: 8, height: 14, background: '#8e44ad' }} />
          <div style={{ position: 'absolute', top: 24, left: 12, width: 7, height: 12, background: '#e67e22' }} />
        </div>

        {/* Ковёр */}
        <div style={{
          position: 'absolute', bottom: 22, left: '12%', width: '76%', height: 10,
          background: 'repeating-linear-gradient(90deg, #6b1515 0px, #6b1515 4px, #3d0a0a 4px, #3d0a0a 8px)',
          borderRadius: 2
        }} />

        {/* Стол */}
        <div style={{
          position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
          width: 110, height: 32,
          background: '#5c4033',
          border: '2px solid #3d2b1f'
        }}>
          <div style={{ position: 'absolute', bottom: -8, left: 8, width: 6, height: 8, background: '#3d2b1f' }} />
          <div style={{ position: 'absolute', bottom: -8, right: 8, width: 6, height: 8, background: '#3d2b1f' }} />

          {/* Монитор */}
          <div style={{
            position: 'absolute', top: -32, left: '50%', transform: 'translateX(-50%)',
            width: 40, height: 28,
            background: '#0a0a0a', border: '2px solid #2a2a2a', borderRadius: 2
          }}>
            <div className="monitor-screen" style={{
              width: '100%', height: '100%',
              background: 'linear-gradient(180deg, #0a2a0a, #001800)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#0f0', fontSize: 9, fontFamily: 'monospace', fontWeight: 700
            }}>
              {user.powerGh ?? 0} GH/s
            </div>
          </div>

          {/* Клавиатура */}
          <div style={{
            position: 'absolute', top: 6, left: 8,
            width: 30, height: 8,
            background: '#1a1a1a', borderRadius: 2
          }} />

          {/* Кружка */}
          <div style={{
            position: 'absolute', top: 4, right: 10,
            width: 8, height: 10,
            background: '#e74c3c', borderRadius: '2px 2px 3px 3px'
          }} />

          {/* Майнер */}
          {miners.length > 0 && (
            <div className="miner-spin" style={{
              position: 'absolute', top: -6, right: 4,
              width: 12, height: 10,
              background: '#1a1a1a',
              border: '1px solid #22c55e',
              borderRadius: 2,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 6
            }}>⚙️</div>
          )}
        </div>

        {/* Персонаж */}
        <div className="character" style={{
          position: 'absolute', bottom: 38, left: '16%',
          width: 32, height: 46
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 6,
            width: 18, height: 18,
            background: '#f5c6a0', borderRadius: '50%'
          }} />
          <div style={{
            position: 'absolute', top: -3, left: 4,
            width: 22, height: 10,
            background: '#2c1810', borderRadius: '11px 11px 0 0'
          }} />
          <div style={{ position: 'absolute', top: 6, left: 10, width: 3, height: 3, background: '#1a1a1a', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 6, left: 17, width: 3, height: 3, background: '#1a1a1a', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 3, left: 1, width: 7, height: 10, background: '#1a1a1a', borderRadius: 3 }} />
          <div style={{ position: 'absolute', top: 3, right: 1, width: 7, height: 10, background: '#1a1a1a', borderRadius: 3 }} />
          <div style={{
            position: 'absolute', top: 16, left: 4,
            width: 24, height: 20,
            background: '#f1c40f', borderRadius: 6
          }} />
          <div style={{ position: 'absolute', bottom: 0, left: 6, width: 8, height: 10, background: '#2c3e50', borderRadius: '0 0 3px 3px' }} />
          <div style={{ position: 'absolute', bottom: 0, right: 6, width: 8, height: 10, background: '#2c3e50', borderRadius: '0 0 3px 3px' }} />
        </div>

        {/* Растение */}
        <div style={{ position: 'absolute', bottom: 32, right: 10, width: 16, height: 26 }}>
          <div style={{
            position: 'absolute', bottom: 0, left: 4,
            width: 8, height: 8,
            background: '#8B4513', borderRadius: '0 0 3px 3px'
          }} />
          <div style={{
            position: 'absolute', bottom: 6, left: 0,
            width: 14, height: 14,
            background: '#27ae60', borderRadius: '50% 0 50% 50%'
          }} />
          <div style={{
            position: 'absolute', bottom: 12, left: 4,
            width: 10, height: 10,
            background: '#2ecc71', borderRadius: '50% 50% 0 50%'
          }} />
        </div>

        {/* Пол */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 24,
          background: 'repeating-linear-gradient(90deg, #2a1f14 0px, #2a1f14 20px, #3d2b1f 20px, #3d2b1f 22px)',
          borderTop: '2px solid #3d2b1f'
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
                    minHeight: 56,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 2, left: 4,
                    fontSize: 8, color: '#555'
                  }}>
                    {slot.id}
                  </div>
                  {miner ? (
                    <>
                      <div className="miner-spin" style={{ fontSize: 14 }}>⚙️</div>
                      <div style={{ fontSize: 9, color: '#f5c542', marginTop: 2 }}>
                        {miner.name?.replace('Майнер ', '').replace('Стартовый ', '') ?? 'Miner'}
                      </div>
                      <div style={{ fontSize: 9, color: '#22c55e' }}>{miner.powerGh} GH/s</div>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: 14, color: '#333' }}>+</div>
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
          padding: 14,
          textAlign: 'center',
          color: '#555',
          cursor: 'pointer'
        }}>
          <div style={{ fontSize: 18, marginBottom: 2 }}>+</div>
          <div style={{ fontSize: 12 }}>Добавить стойку</div>
        </div>
      </div>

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
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f5c542' }}>237</div>
          <div style={{ fontSize: 9, color: '#666' }}>Участников</div>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#22c55e' }}>12.6 TH/s</div>
          <div style={{ fontSize: 9, color: '#666' }}>Всего GH/s</div>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f5c542' }}>0.19</div>
          <div style={{ fontSize: 9, color: '#666' }}>Выводов</div>
        </div>
      </div>
    </div>
  )
}
