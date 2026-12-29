import { useState } from 'react'

interface Props {
  onClose: () => void
  onWin: (prize: string, amount: number) => void
}

const prizes = [
  { name: '0.001 GRAM', amount: 0.001, color: '#22c55e' },
  { name: '0.005 GRAM', amount: 0.005, color: '#3b82f6' },
  { name: '0.01 GRAM', amount: 0.01, color: '#a855f7' },
  { name: '0.02 GRAM', amount: 0.02, color: '#f59e0b' },
  { name: '0.05 GRAM', amount: 0.05, color: '#ef4444' },
  { name: '0.001 GRAM', amount: 0.001, color: '#22c55e' },
  { name: '0.003 GRAM', amount: 0.003, color: '#ec4899' },
  { name: '0.008 GRAM', amount: 0.008, color: '#06b6d4' },
]

export function Wheel({ onClose, onWin }: Props) {
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [result, setResult] = useState<typeof prizes[0] | null>(null)

  const spin = async () => {
    if (spinning) return
    setSpinning(true)
    setResult(null)

    const winIndex = Math.floor(Math.random() * prizes.length)
    const prize = prizes[winIndex]
    
    const segmentAngle = 360 / prizes.length
    const targetAngle = 360 - (winIndex * segmentAngle) - segmentAngle / 2
    const spins = 5 + Math.random() * 3
    const finalRotation = rotation + spins * 360 + targetAngle

    setRotation(finalRotation)

    setTimeout(() => {
      setSpinning(false)
      setResult(prize)
      onWin(prize.name, prize.amount)
    }, 4000)
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: '#1a1a0a',
        borderRadius: 16,
        padding: 20,
        border: '1px solid #3a3a1a',
        textAlign: 'center',
        maxWidth: 320
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontWeight: 600, fontSize: 16 }}>🎡 Колесо фортуны</span>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', color: '#888', fontSize: 20, cursor: 'pointer'
          }}>×</button>
        </div>

        {/* Колесо */}
        <div style={{
          width: 220,
          height: 220,
          margin: '0 auto 16px',
          position: 'relative'
        }}>
          {/* Указатель */}
          <div style={{
            position: 'absolute',
            top: -8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '10px solid transparent',
            borderRight: '10px solid transparent',
            borderTop: '16px solid #f5c542',
            zIndex: 10
          }} />

          {/* Колесо */}
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '4px solid #f5c542',
            overflow: 'hidden',
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
            position: 'relative'
          }}>
            {prizes.map((prize, i) => {
              const angle = (360 / prizes.length) * i
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    width: '50%',
                    height: '50%',
                    left: '50%',
                    top: 0,
                    transformOrigin: '0% 100%',
                    transform: `rotate(${angle}deg)`,
                    background: prize.color,
                    clipPath: 'polygon(0 0, 100% 0, 0 100%)'
                  }}
                />
              )
            })}
            {/* Центр */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 40,
              height: 40,
              background: '#1a1a0a',
              borderRadius: '50%',
              border: '3px solid #f5c542',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16
            }}>
              ⭐
            </div>
          </div>
        </div>

        {/* Результат */}
        {result && (
          <div style={{
            background: '#0d1a0d',
            border: '1px solid #22c55e',
            borderRadius: 8,
            padding: 12,
            marginBottom: 12
          }}>
            <div style={{ fontSize: 14, color: '#22c55e' }}>🎉 Выигрыш!</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#f5c542' }}>{result.name}</div>
          </div>
        )}

        {/* Кнопка */}
        <button
          onClick={spin}
          disabled={spinning}
          style={{
            width: '100%',
            background: spinning ? '#2a2a2a' : 'linear-gradient(135deg, #f5c542, #e0a820)',
            color: spinning ? '#555' : '#000',
            fontWeight: 700,
            padding: '12px 20px',
            borderRadius: 20,
            border: 'none',
            cursor: spinning ? 'not-allowed' : 'pointer',
            fontSize: 14
          }}
        >
          {spinning ? 'Крутится...' : 'Крутить колесо'}
        </button>

        <div style={{ fontSize: 10, color: '#666', marginTop: 8 }}>
          Бесплатно раз в день
        </div>
      </div>
    </div>
  )
}
