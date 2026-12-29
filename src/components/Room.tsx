interface Props {
  user: any
  onClaim: () => void
  onRefresh: () => void
}

export function Room({ user, onClaim }: Props) {
  const miners = user.miners || []
  const slots = [0, 1, 2, 3, 4, 5]

  return (
    <div style={{ padding: '0 16px' }}>
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 6px #0f0, 0 0 14px rgba(0,255,0,0.3); }
          50% { box-shadow: 0 0 16px #0f0, 0 0 28px rgba(0,255,0,0.5); }
        }
        @keyframes lampSwing {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
        @keyframes steam {
          0% { opacity: 0.5; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-10px) scale(1.3); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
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
        .steam { animation: steam 1.8s ease-out infinite; }
        .miner-spin { animation: spin 3s linear infinite; }
      `}</style>

      {/* Баланс */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a, #121212)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        border: '1px solid #222'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#f5c542' }}>
              {user.balanceGram?.toFixed(6) ?? '0.000000'} GRAM
            </div>
            <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>
              Доход · +{(user.dailyIncome ?? 0).toFixed(6)} GRAM/день
            </div>
          </div>
          <button
            onClick={onClaim}
            style={{
              background: 'linear-gradient(135deg, #f5c542, #e0a820)',
              color: '#000',
              fontWeight: 700,
              padding: '12px 18px',
              borderRadius: 12,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 2px 10px rgba(245,197,66,0.3)'
            }}
          >
            Забрать доход
          </button>
        </div>
      </div>

      {/* Заголовок */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>Ваша комната</h2>
        <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 500 }}>
          {user.powerGh ?? 0} GH/s · {miners.length} майнеров
        </div>
      </div>

      {/* PIXEL ROOM */}
      <div style={{
        position: 'relative',
        height: 280,
        borderRadius: 16,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0c2438 0%, #081828 38%, #0e0e18 100%)',
        border: '2px solid #252535',
        marginBottom: 16,
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.4)'
      }}>
        {/* Окно с луной и звёздами */}
        <div style={{
          position: 'absolute', top: 12, left: 12,
          width: 52, height: 52,
          background: 'linear-gradient(180deg, #0a1c30, #050e18)',
          border: '3px solid #4a3a28',
          boxShadow: 'inset 0 0 14px rgba(0,0,0,0.5)'
        }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: '#4a3a28' }} />
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: '#4a3a28' }} />
          <div style={{
            position: 'absolute', top: 5, right: 5,
            width: 12, height: 12,
            background: '#e8e0c0', borderRadius: '50%',
            boxShadow: '0 0 8px rgba(232,224,192,0.5)'
          }} />
          <div className="star" style={{ position: 'absolute', top: 8, left: 6, width: 2, height: 2, background: '#fff', borderRadius: '50%' }} />
          <div className="star2" style={{ position: 'absolute', bottom: 10, left: 12, width: 2, height: 2, background: '#aad4ff', borderRadius: '50%' }} />
          <div className="star" style={{ position: 'absolute', bottom: 6, right: 14, width: 2, height: 2, background: '#fff', borderRadius: '50%' }} />
        </div>

        {/* Лампа */}
        <div className="lamp" style={{ position: 'absolute', top: 6, left: '38%', width: 20 }}>
          <div style={{ width: 2, height: 18, background: '#666', margin: '0 auto' }} />
          <div style={{
            width: 18, height: 13,
            background: 'linear-gradient(180deg, #f5d76e, #e0a820)',
            borderRadius: '0 0 9px 9px',
            margin: '0 auto',
            boxShadow: '0 0 20px rgba(245,197,66,0.65), 0 0 40px rgba(245,197,66,0.25)'
          }} />
        </div>

        {/* Постер */}
        <div style={{
          position: 'absolute', top: 14, left: '52%',
          width: 36, height: 44,
          background: 'linear-gradient(160deg, #2a2a5a, #1a1a3a)',
          border: '2px solid #444',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, boxShadow: '2px 2px 0 #111'
        }}>⚡</div>

        {/* Полка с книгами */}
        <div style={{ position: 'absolute', top: 8, right: 8, width: 62, height: 68 }}>
          <div style={{ position: 'absolute', top: 22, left: 0, right: 0, height: 4, background: '#6b4423', boxShadow: '0 2px 0 #4a2e18' }} />
          <div style={{ position: 'absolute', top: 46, left: 0, right: 0, height: 4, background: '#6b4423', boxShadow: '0 2px 0 #4a2e18' }} />
          <div style={{ position: 'absolute', top: 5, left: 3, width: 8, height: 17, background: '#c0392b' }} />
          <div style={{ position: 'absolute', top: 4, left: 12, width: 6, height: 18, background: '#2980b9' }} />
          <div style={{ position: 'absolute', top: 6, left: 19, width: 7, height: 16, background: '#27ae60' }} />
          <div style={{ position: 'absolute', top: 8, left: 27, width: 5, height: 14, background: '#8e44ad' }} />
          <div style={{ position: 'absolute', top: 28, left: 4, width: 9, height: 18, background: '#e67e22' }} />
          <div style={{ position: 'absolute', top: 30, left: 14, width: 8, height: 16, background: '#16a085' }} />
          <div style={{ position: 'absolute', top: 32, left: 23, width: 7, height: 14, background: '#d35400' }} />
          <div style={{ position: 'absolute', top: 34, left: 32, width: 6, height: 12, background: '#2c3e50' }} />
        </div>

        {/* Ковёр */}
        <div style={{
          position: 'absolute', bottom: 30, left: '14%', width: '72%', height: 18,
          background: 'repeating-linear-gradient(90deg, #6b1515 0px, #6b1515 5px, #3d0a0a 5px, #3d0a0a 10px)',
          borderRadius: 2, opacity: 0.9
        }} />

        {/* Стол */}
        <div style={{
          position: 'absolute', bottom: 42, left: '50%', transform: 'translateX(-50%)',
          width: 160, height: 46,
          background: 'linear-gradient(180deg, #6a4a35, #5c4033)',
          border: '2px solid #3d2b1f',
          boxShadow: '0 4px 0 #2a1a10'
        }}>
          <div style={{ position: 'absolute', bottom: -12, left: 12, width: 10, height: 12, background: '#3d2b1f' }} />
          <div style={{ position: 'absolute', bottom: -12, right: 12, width: 10, height: 12, background: '#3d2b1f' }} />

          {/* Монитор */}
          <div style={{
            position: 'absolute', top: -48, left: '50%', transform: 'translateX(-50%)',
            width: 58, height: 44,
            background: '#0a0a0a', border: '3px solid #2a2a2a', borderRadius: 3
          }}>
            <div className="monitor-screen" style={{
              width: '100%', height: '100%',
              background: 'linear-gradient(180deg, #0a2a0a, #001800)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#0f0', fontSize: 11, fontFamily: 'monospace', fontWeight: 700,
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
            position: 'absolute', top: 8, left: 14,
            width: 46, height: 12,
            background: '#1a1a1a', borderRadius: 2, border: '1px solid #333',
            display: 'flex', flexWrap: 'wrap', gap: 1, padding: 2
          }}>
            {[...Array(12)].map((_, i) => (
              <div key={i} style={{ width: 5, height: 3, background: '#333', borderRadius: 1 }} />
            ))}
          </div>

          {/* Мышь */}
          <div style={{
            position: 'absolute', top: 9, left: 66,
            width: 10, height: 14,
            background: '#222', borderRadius: '3px 3px 5px 5px', border: '1px solid #333'
          }} />

          {/* Кружка с паром */}
          <div style={{ position: 'absolute', top: 5, right: 16 }}>
            <div style={{
              width: 12, height: 14,
              background: 'linear-gradient(180deg, #e74c3c, #c0392b)',
              borderRadius: '2px 2px 4px 4px'
            }} />
            <div className="steam" style={{
              position: 'absolute', top: -6, left: 3,
              width: 3, height: 6, background: 'rgba(255,255,255,0.35)', borderRadius: '50%'
            }} />
          </div>

          {/* Майнер на столе */}
          {miners.length > 0 && (
            <div className="miner-spin" style={{
              position: 'absolute', top: -8, right: 8,
              width: 16, height: 14,
              background: 'linear-gradient(180deg, #333, #1a1a1a)',
              border: '1px solid #22c55e',
              borderRadius: 2,
              boxShadow: '0 0 6px rgba(34,197,94,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 8
            }}>⚙️</div>
          )}
        </div>

        {/* Персонаж */}
        <div className="character" style={{
          position: 'absolute', bottom: 52, left: '22%',
          width: 44, height: 60
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 10,
            width: 24, height: 24,
            background: '#f5c6a0', borderRadius: '50%'
          }} />
          <div style={{
            position: 'absolute', top: -4, left: 8,
            width: 28, height: 14,
            background: '#2c1810', borderRadius: '14px 14px 0 0'
          }} />
          <div style={{ position: 'absolute', top: 8, left: 15, width: 4, height: 4, background: '#1a1a1a', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 8, left: 25, width: 4, height: 4, background: '#1a1a1a', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 15, left: 18, width: 8, height: 3, background: '#d4a08a', borderRadius: '0 0 4px 4px' }} />
          <div style={{ position: 'absolute', top: 5, left: 2, width: 10, height: 14, background: '#1a1a1a', borderRadius: 4 }} />
          <div style={{ position: 'absolute', top: 5, right: 2, width: 10, height: 14, background: '#1a1a1a', borderRadius: 4 }} />
          <div style={{ position: 'absolute', top: 2, left: 9, width: 26, height: 3, background: '#1a1a1a', borderRadius: 2 }} />
          <div style={{
            position: 'absolute', top: 22, left: 6,
            width: 32, height: 28,
            background: 'linear-gradient(180deg, #f1c40f, #d4a017)',
            borderRadius: 8
          }} />
          <div style={{
            position: 'absolute', top: 34, left: 14,
            width: 16, height: 10,
            border: '1.5px solid #c9a015', borderRadius: 3
          }} />
          <div style={{ position: 'absolute', top: 26, left: 0, width: 8, height: 16, background: '#f1c40f', borderRadius: 3 }} />
          <div style={{ position: 'absolute', top: 26, right: 0, width: 8, height: 16, background: '#f1c40f', borderRadius: 3 }} />
          <div style={{ position: 'absolute', bottom: 0, left: 10, width: 11, height: 14, background: '#2c3e50', borderRadius: '0 0 4px 4px' }} />
          <div style={{ position: 'absolute', bottom: 0, right: 10, width: 11, height: 14, background: '#2c3e50', borderRadius: '0 0 4px 4px' }} />
        </div>

        {/* Растение */}
        <div style={{ position: 'absolute', bottom: 44, right: 14, width: 24, height: 36 }}>
          <div style={{
            position: 'absolute', bottom: 0, left: 6,
            width: 12, height: 12,
            background: '#8B4513', borderRadius: '0 0 4px 4px'
          }} />
          <div style={{
            position: 'absolute', bottom: 10, left: 2,
            width: 20, height: 18,
            background: '#27ae60', borderRadius: '50% 0 50% 50%'
          }} />
          <div style={{
            position: 'absolute', bottom: 18, left: 7,
            width: 14, height: 14,
            background: '#2ecc71', borderRadius: '50% 50% 0 50%'
          }} />
          <div style={{
            position: 'absolute', bottom: 24, left: 4,
            width: 10, height: 10,
            background: '#1e8449', borderRadius: '50% 0 50% 50%'
          }} />
        </div>

        {/* Пол */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 32,
          background: 'repeating-linear-gradient(90deg, #2a1f14 0px, #2a1f14 28px, #3d2b1f 28px, #3d2b1f 30px)',
          borderTop: '3px solid #3d2b1f'
        }} />
      </div>

      {/* СЛОТЫ */}
      <div style={{
        background: '#141414',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        border: '1px solid #1f1f1f'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontWeight: 500 }}>СТОЛ 1 · Слоты</span>
          <span style={{ fontSize: 12, color: '#888' }}>{miners.length} / 6 занято</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {slots.map((i) => {
            const miner = miners[i]
            return (
              <div
                key={i}
                style={{
                  background: miner ? 'linear-gradient(160deg, #0d1f0d, #0a160a)' : '#0a0a0a',
                  border: miner ? '1px solid #22c55e' : '1px dashed #333',
                  borderRadius: 12,
                  padding: 12,
                  minHeight: 84,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  boxShadow: miner ? '0 0 12px rgba(34,197,94,0.18)' : 'none'
                }}
              >
                {miner ? (
                  <>
                    <div className="miner-spin" style={{ fontSize: 22, marginBottom: 4 }}>⚙️</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#f5c542', lineHeight: 1.2 }}>
                      {miner.name?.replace('Майнер ', '').replace('Стартовый майнер', 'Start') ?? 'Miner'}
                    </div>
                    <div style={{ fontSize: 11, color: '#22c55e', marginTop: 2 }}>{miner.powerGh} GH/s</div>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: 20, color: '#444', marginBottom: 4 }}>+</div>
                    <div style={{ fontSize: 11, color: '#555' }}>Пустой слот</div>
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
        </div>
      </div>
    </div>
  )
}
