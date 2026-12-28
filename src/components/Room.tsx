interface Props {
  user: any
  onClaim: () => void
  onRefresh: () => void
}

export function Room({ user, onClaim }: Props) {
  const miners = user.miners || []
  const slots = [0, 1, 2, 3, 4, 5]

  return (
    <div style={{ padding: '0 12px', maxWidth: 420, margin: '0 auto' }}>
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
          0%, 100% { box-shadow: 0 0 5px #0f0, 0 0 12px rgba(0,255,0,0.25); }
          50% { box-shadow: 0 0 14px #0f0, 0 0 24px rgba(0,255,0,0.45); }
        }
        @keyframes lampSwing {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        .monitor-screen {
          animation: blink 1.6s ease-in-out infinite, glow 1.6s ease-in-out infinite;
        }
        .character {
          animation: float 3s ease-in-out infinite;
        }
        .lamp {
          animation: lampSwing 4.5s ease-in-out infinite;
          transform-origin: top center;
        }
        .star { animation: starTwinkle 2.2s ease-in-out infinite; }
        .star2 { animation: starTwinkle 2.8s ease-in-out infinite 0.5s; }
      `}</style>

      {/* Баланс */}
      <div style={{
        background: '#161616',
        borderRadius: 14,
        padding: '12px 14px',
        marginBottom: 12,
        border: '1px solid #222'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#f5c542' }}>
              {user.balanceGram?.toFixed(6) ?? '0.000000'} GRAM
            </div>
            <div style={{ fontSize: 12, color: '#777', marginTop: 2 }}>
              +{(user.dailyIncome ?? 0).toFixed(6)} GRAM/день
            </div>
          </div>
          <button
            onClick={onClaim}
            style={{
              background: '#f5c542',
              color: '#000',
              fontWeight: 700,
              padding: '9px 14px',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13
            }}
          >
            Забрать доход
          </button>
        </div>
      </div>

      {/* Заголовок */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8
      }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Ваша комната</h2>
        <div style={{ fontSize: 12, color: '#22c55e' }}>
          {user.powerGh ?? 0} GH/s · {miners.length} майнеров
        </div>
      </div>

      {/* PIXEL ROOM */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: 220,
        borderRadius: 12,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0c2438 0%, #081828 40%, #0e0e18 100%)',
        border: '2px solid #252535',
        marginBottom: 12
      }}>
        {/* Окно */}
        <div style={{
          position: 'absolute',
          top: 8, left: 8,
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
        <div className="lamp" style={{ position: 'absolute', top: 4, left: '40%', width: 16 }}>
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
          position: 'absolute', top: 10, left: '55%',
          width: 28, height: 34,
          background: '#2a2a4a',
          border: '2px solid #444',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12
        }}>
          ⚡
        </div>

        {/* Полка */}
        <div style={{ position: 'absolute', top: 6, right: 6, width: 48, height: 52 }}>
          <div style={{ position: 'absolute', top: 18, left: 0, right: 0, height: 3, background: '#6b4423' }} />
          <div style={{ position: 'absolute', top: 36, left: 0, right: 0, height: 3, background: '#6b4423' }} />
          <div style={{ position: 'absolute', top: 4, left: 2, width: 7, height: 14, background: '#c0392b' }} />
          <div style={{ position: 'absolute', top: 3, left: 10, width: 5, height: 15, background: '#2980b9' }} />
          <div style={{ position: 'absolute', top: 5, left: 16, width: 6, height: 13, background: '#27ae60' }} />
          <div style={{ position: 'absolute', top: 22, left: 3, width: 8, height: 14, background: '#8e44ad' }} />
          <div style={{ position: 'absolute', top: 24, left: 12, width: 7, height: 12, background: '#e67e22' }} />
          <div style={{ position: 'absolute', top: 26, left: 20, width: 6, height: 10, background: '#16a085' }} />
        </div>

        {/* Ковёр */}
        <div style={{
          position: 'absolute',
          bottom: 24, left: '12%', width: '76%', height: 12,
          background: 'repeating-linear-gradient(90deg, #6b1515 0px, #6b1515 4px, #3d0a0a 4px, #3d0a0a 8px)',
          borderRadius: 2
        }} />

        {/* Стол */}
        <div style={{
          position: 'absolute',
          bottom: 32, left: '50%', transform: 'translateX(-50%)',
          width: 120, height: 34,
          background: '#5c4033',
          border: '2px solid #3d2b1f',
          boxShadow: '0 3px 0 #2a1a10'
        }}>
          <div style={{ position: 'absolute', bottom: -10, left: 8, width: 7, height: 10, background: '#3d2b1f' }} />
          <div style={{ position: 'absolute', bottom: -10, right: 8, width: 7, height: 10, background: '#3d2b1f' }} />

          {/* Монитор */}
          <div style={{
            position: 'absolute', top: -36, left: '50%', transform: 'translateX(-50%)',
            width: 44, height: 32,
            background: '#0a0a0a', border: '2px solid #2a2a2a', borderRadius: 2
          }}>
            <div className="monitor-screen" style={{
              width: '100%', height: '100%',
              background: 'linear-gradient(180deg, #0a2a0a, #001800)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#0f0', fontSize: 10, fontFamily: 'monospace', fontWeight: 700,
              position: 'relative', overflow: 'hidden'
            }}>
              {user.powerGh ?? 0} GH/s
              <div style={{
                position: 'absolute', inset: 0,
                background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
                pointerEvents: 'none'
              }} />
            </div>
          </div>

          {/* Клавиатура */}
          <div style={{
            position: 'absolute', top: 6, left: 10,
            width: 34, height: 10,
            background: '#1a1a1a', borderRadius: 2, border: '1px solid #333'
          }} />

          {/* Кружка */}
          <div style={{
            position: 'absolute', top: 4, right: 12,
            width: 10, height: 12,
            background: '#e74c3c', borderRadius: '2px 2px 3px 3px'
          }} />

          {/* Майнер на столе */}
          {miners.length > 0 && (
            <div style={{
              position: 'absolute', top: -6, right: 6,
              width: 14, height: 11,
              background: '#1a1a1a',
              border: '1px solid #22c55e',
              borderRadius: 2,
              boxShadow: '0 0 5px rgba(34,197,94,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 7
            }}>
              ⚙️
            </div>
          )}
        </div>

        {/* Персонаж */}
        <div className="character" style={{
          position: 'absolute',
          bottom: 40, left: '18%',
          width: 36, height: 50
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 7,
            width: 20, height: 20,
            background: '#f5c6a0', borderRadius: '50%'
          }} />
          <div style={{
            position: 'absolute', top: -3, left: 5,
            width: 24, height: 11,
            background: '#2c1810', borderRadius: '12px 12px 0 0'
          }} />
          <div style={{ position: 'absolute', top: 8, left: 11, width: 3, height: 3, background: '#1a1a1a', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 8, left: 19, width: 3, height: 3, background: '#1a1a1a', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 4, left: 1, width: 8, height: 11, background: '#1a1a1a', borderRadius: 3 }} />
          <div style={{ position: 'absolute', top: 4, right: 1, width: 8, height: 11, background: '#1a1a1a', borderRadius: 3 }} />
          <div style={{
            position: 'absolute', top: 18, left: 5,
            width: 26, height: 22,
            background: '#f1c40f', borderRadius: 7
          }} />
          <div style={{
            position: 'absolute', top: 28, left: 11,
            width: 14, height: 7,
            border: '1px solid #c9a015', borderRadius: 2
          }} />
          <div style={{ position: 'absolute', bottom: 0, left: 7, width: 9, height: 11, background: '#2c3e50', borderRadius: '0 0 3px 3px' }} />
          <div style={{ position: 'absolute', bottom: 0, right: 7, width: 9, height: 11, background: '#2c3e50', borderRadius: '0 0 3px 3px' }} />
        </div>

        {/* Растение */}
        <div style={{ position: 'absolute', bottom: 34, right: 10, width: 18, height: 28 }}>
          <div style={{
            position: 'absolute', bottom: 0, left: 4,
            width: 10, height: 9,
            background: '#8B4513', borderRadius: '0 0 3px 3px'
          }} />
          <div style={{
            position: 'absolute', bottom: 7, left: 0,
            width: 16, height: 15,
            background: '#27ae60', borderRadius: '50% 0 50% 50%'
          }} />
          <div style={{
            position: 'absolute', bottom: 14, left: 5,
            width: 10, height: 11,
            background: '#2ecc71', borderRadius: '50% 50% 0 50%'
          }} />
        </div>

        {/* Пол */}
        <div style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0, height: 26,
          background: 'repeating-linear-gradient(90deg, #2a1f14 0px, #2a1f14 22px, #3d2b1f 22px, #3d2b1f 24px)',
          borderTop: '2px solid #3d2b1f'
        }} />
      </div>

      {/* СЛОТЫ */}
      <div style={{
        background: '#141414',
        borderRadius: 12,
        padding: 12,
        border: '1px solid #1f1f1f'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 8
        }}>
          <span style={{ fontWeight: 500, fontSize: 13 }}>СТОЛ 1 · Слоты</span>
          <span style={{ fontSize: 11, color: '#777' }}>
            {miners.length} / 6 занято
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 7
        }}>
          {slots.map((i) => {
            const miner = miners[i]
            return (
              <div
                key={i}
                style={{
                  background: miner ? '#0d1a0d' : '#0a0a0a',
                  border: miner ? '1px solid #22c55e' : '1px dashed #2a2a2a',
                  borderRadius: 9,
                  padding: 8,
                  minHeight: 68,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  boxShadow: miner ? '0 0 10px rgba(34,197,94,0.15)' : 'none'
                }}
              >
                {miner ? (
                  <>
                    <div style={{ fontSize: 18, marginBottom: 2 }}>⚙️</div>
                    <div style={{
                      fontSize: 10,
                      fontWeight: 600,
                      color: '#f5c542',
                      lineHeight: 1.2
                    }}>
                      {miner.name
                        ?.replace('Майнер ', '')
                        ?.replace('Стартовый майнер', 'Start')
                        ?.replace('Начало', 'Start') ?? 'Miner'}
                    </div>
                    <div style={{ fontSize: 10, color: '#22c55e', marginTop: 1 }}>
                      {miner.powerGh} GH/s
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: 16, color: '#333', marginBottom: 1 }}>+</div>
                    <div style={{ fontSize: 10, color: '#444' }}>Пустой</div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}