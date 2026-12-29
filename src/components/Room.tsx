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
          50% { opacity: 0.35; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateZ(0); }
          50% { transform: translateY(-6px) translateZ(10px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 8px #0f0, 0 0 16px rgba(0,255,0,0.3); }
          50% { box-shadow: 0 0 20px #0f0, 0 0 40px rgba(0,255,0,0.5); }
        }
        @keyframes lampSwing {
          0%, 100% { transform: rotateX(0deg) rotateZ(-5deg); }
          50% { transform: rotateX(5deg) rotateZ(5deg); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(0.8); }
        }
        @keyframes spin3d {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(360deg); }
        }
        @keyframes roomFloat {
          0%, 100% { transform: rotateX(8deg) rotateY(-5deg); }
          50% { transform: rotateX(12deg) rotateY(5deg); }
        }
        .room-3d {
          perspective: 800px;
          perspective-origin: 50% 40%;
        }
        .room-scene {
          transform-style: preserve-3d;
          animation: roomFloat 8s ease-in-out infinite;
        }
        .monitor-screen {
          animation: blink 1.4s ease-in-out infinite, glow 1.4s ease-in-out infinite;
        }
        .character {
          animation: float 3s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        .lamp {
          animation: lampSwing 5s ease-in-out infinite;
          transform-origin: top center;
          transform-style: preserve-3d;
        }
        .star { animation: starTwinkle 2s ease-in-out infinite; }
        .star2 { animation: starTwinkle 2.5s ease-in-out infinite 0.5s; }
        .miner-spin { animation: spin3d 3s linear infinite; transform-style: preserve-3d; }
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
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#f5c542' }}>
            {user.balanceGram?.toFixed(8) ?? '0.00000000'} GRAM
          </div>
          <div style={{ fontSize: 11, color: '#888', marginTop: 2 }}>
            Доход: +{(user.dailyIncome ?? 0).toFixed(8)} GRAM/день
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

      {/* Заголовок */}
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

      {/* 3D ROOM */}
      <div className="room-3d" style={{
        height: 200,
        borderRadius: 12,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0a1a2a 0%, #050d15 100%)',
        border: '2px solid #1a2a3a',
        marginBottom: 12
      }}>
        <div className="room-scene" style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d'
        }}>
          {/* Задняя стена */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 40,
            background: 'linear-gradient(180deg, #0c2438, #081828)',
            transform: 'translateZ(-50px)',
            borderBottom: '2px solid #1a3a5a'
          }} />

          {/* Пол */}
          <div style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0, height: 50,
            background: 'repeating-linear-gradient(90deg, #2a1f14 0px, #2a1f14 30px, #3d2b1f 30px, #3d2b1f 32px)',
            transform: 'rotateX(60deg) translateZ(-20px)',
            transformOrigin: 'bottom'
          }} />

          {/* Окно */}
          <div style={{
            position: 'absolute', top: 15, left: 15,
            width: 45, height: 45,
            background: 'linear-gradient(180deg, #0a1c30, #050e18)',
            border: '3px solid #4a3a28',
            transform: 'translateZ(10px)',
            boxShadow: '0 0 20px rgba(100,150,200,0.2)'
          }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: '#4a3a28' }} />
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: '#4a3a28' }} />
            <div style={{
              position: 'absolute', top: 5, right: 5,
              width: 12, height: 12,
              background: '#e8e0c0', borderRadius: '50%',
              boxShadow: '0 0 10px rgba(232,224,192,0.6)'
            }} />
            <div className="star" style={{ position: 'absolute', top: 8, left: 6, width: 2, height: 2, background: '#fff', borderRadius: '50%' }} />
            <div className="star2" style={{ position: 'absolute', bottom: 10, left: 12, width: 2, height: 2, background: '#aad4ff', borderRadius: '50%' }} />
          </div>

          {/* Лампа */}
          <div className="lamp" style={{ position: 'absolute', top: 5, left: '38%', transform: 'translateZ(30px)' }}>
            <div style={{ width: 2, height: 16, background: '#666', margin: '0 auto' }} />
            <div style={{
              width: 18, height: 12,
              background: 'linear-gradient(180deg, #f5d76e, #e0a820)',
              borderRadius: '0 0 9px 9px',
              margin: '0 auto',
              boxShadow: '0 0 25px rgba(245,197,66,0.7), 0 0 50px rgba(245,197,66,0.3)'
            }} />
          </div>

          {/* Постер */}
          <div style={{
            position: 'absolute', top: 18, left: '52%',
            width: 32, height: 40,
            background: 'linear-gradient(160deg, #2a2a5a, #1a1a3a)',
            border: '2px solid #444',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14,
            transform: 'translateZ(15px)',
            boxShadow: '3px 3px 0 #111'
          }}>⚡</div>

          {/* Полка */}
          <div style={{ position: 'absolute', top: 8, right: 8, width: 55, height: 60, transform: 'translateZ(20px)' }}>
            <div style={{ position: 'absolute', top: 20, left: 0, right: 0, height: 4, background: '#6b4423', boxShadow: '0 3px 0 #4a2e18' }} />
            <div style={{ position: 'absolute', top: 42, left: 0, right: 0, height: 4, background: '#6b4423', boxShadow: '0 3px 0 #4a2e18' }} />
            <div style={{ position: 'absolute', top: 4, left: 3, width: 8, height: 16, background: '#c0392b', transform: 'translateZ(5px)' }} />
            <div style={{ position: 'absolute', top: 3, left: 12, width: 6, height: 17, background: '#2980b9', transform: 'translateZ(5px)' }} />
            <div style={{ position: 'absolute', top: 5, left: 19, width: 7, height: 15, background: '#27ae60', transform: 'translateZ(5px)' }} />
            <div style={{ position: 'absolute', top: 26, left: 4, width: 9, height: 16, background: '#8e44ad', transform: 'translateZ(5px)' }} />
            <div style={{ position: 'absolute', top: 28, left: 14, width: 8, height: 14, background: '#e67e22', transform: 'translateZ(5px)' }} />
          </div>

          {/* Стол */}
          <div style={{
            position: 'absolute', bottom: 35, left: '50%',
            transform: 'translateX(-50%) translateZ(40px)',
            width: 130, height: 38,
            background: 'linear-gradient(180deg, #6a4a35, #5c4033)',
            border: '2px solid #3d2b1f',
            boxShadow: '0 8px 0 #2a1a10, 0 12px 20px rgba(0,0,0,0.5)'
          }}>
            <div style={{ position: 'absolute', bottom: -10, left: 10, width: 8, height: 10, background: '#3d2b1f' }} />
            <div style={{ position: 'absolute', bottom: -10, right: 10, width: 8, height: 10, background: '#3d2b1f' }} />

            {/* Монитор */}
            <div style={{
              position: 'absolute', top: -38, left: '50%', transform: 'translateX(-50%) translateZ(10px)',
              width: 50, height: 36,
              background: '#0a0a0a', border: '3px solid #2a2a2a', borderRadius: 3,
              boxShadow: '0 0 15px rgba(0,255,0,0.2)'
            }}>
              <div className="monitor-screen" style={{
                width: '100%', height: '100%',
                background: 'linear-gradient(180deg, #0a2a0a, #001800)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#0f0', fontSize: 10, fontFamily: 'monospace', fontWeight: 700
              }}>
                {user.powerGh ?? 0} GH/s
              </div>
            </div>

            {/* Клавиатура */}
            <div style={{
              position: 'absolute', top: 6, left: 12,
              width: 38, height: 10,
              background: '#1a1a1a', borderRadius: 2,
              transform: 'translateZ(5px)'
            }} />

            {/* Кружка */}
            <div style={{
              position: 'absolute', top: 4, right: 14,
              width: 10, height: 12,
              background: 'linear-gradient(180deg, #e74c3c, #c0392b)',
              borderRadius: '2px 2px 4px 4px',
              transform: 'translateZ(8px)'
            }} />

            {/* Майнер */}
            {miners.length > 0 && (
              <div className="miner-spin" style={{
                position: 'absolute', top: -8, right: 6,
                width: 14, height: 12,
                background: 'linear-gradient(180deg, #333, #1a1a1a)',
                border: '1px solid #22c55e',
                borderRadius: 2,
                boxShadow: '0 0 10px rgba(34,197,94,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 7,
                transform: 'translateZ(15px)'
              }}>⚙️</div>
            )}
          </div>

          {/* Персонаж */}
          <div className="character" style={{
            position: 'absolute', bottom: 48, left: '14%',
            width: 38, height: 54,
            transform: 'translateZ(50px)'
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 8,
              width: 22, height: 22,
              background: '#f5c6a0', borderRadius: '50%',
              boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }} />
            <div style={{
              position: 'absolute', top: -4, left: 6,
              width: 26, height: 12,
              background: '#2c1810', borderRadius: '13px 13px 0 0'
            }} />
            <div style={{ position: 'absolute', top: 7, left: 13, width: 4, height: 4, background: '#1a1a1a', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', top: 7, left: 21, width: 4, height: 4, background: '#1a1a1a', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', top: 4, left: 1, width: 8, height: 12, background: '#1a1a1a', borderRadius: 4 }} />
            <div style={{ position: 'absolute', top: 4, right: 1, width: 8, height: 12, background: '#1a1a1a', borderRadius: 4 }} />
            <div style={{
              position: 'absolute', top: 20, left: 5,
              width: 28, height: 24,
              background: 'linear-gradient(180deg, #f1c40f, #d4a017)',
              borderRadius: 7,
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
            }} />
            <div style={{ position: 'absolute', bottom: 0, left: 8, width: 10, height: 12, background: '#2c3e50', borderRadius: '0 0 4px 4px' }} />
            <div style={{ position: 'absolute', bottom: 0, right: 8, width: 10, height: 12, background: '#2c3e50', borderRadius: '0 0 4px 4px' }} />
          </div>

          {/* Растение */}
          <div style={{
            position: 'absolute', bottom: 40, right: 12,
            width: 20, height: 32,
            transform: 'translateZ(35px)'
          }}>
            <div style={{
              position: 'absolute', bottom: 0, left: 5,
              width: 10, height: 10,
              background: '#8B4513', borderRadius: '0 0 4px 4px'
            }} />
            <div style={{
              position: 'absolute', bottom: 8, left: 1,
              width: 18, height: 16,
              background: '#27ae60', borderRadius: '50% 0 50% 50%'
            }} />
            <div style={{
              position: 'absolute', bottom: 16, left: 6,
              width: 12, height: 12,
              background: '#2ecc71', borderRadius: '50% 50% 0 50%'
            }} />
          </div>
        </div>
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
                    position: 'relative',
                    boxShadow: miner ? '0 0 10px rgba(34,197,94,0.2)' : 'none'
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 2, left: 4,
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
