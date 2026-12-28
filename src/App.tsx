import { useState, useEffect } from 'react'
import { Room } from './components/Room'
import { Shop } from './components/Shop'
import { Tasks } from './components/Tasks'
import { Balance } from './components/Balance'
import { Profile } from './components/Profile'
import { BottomNav } from './components/BottomNav'

const API = 'https://gramrig-backend.onrender.com'
const TELEGRAM_ID = '12345'

export default function App() {
  const [tab, setTab] = useState('room')
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const loadUser = async () => {
    try {
      const res = await fetch(`${API}/api/me?telegramId=${TELEGRAM_ID}`)
      if (res.ok) {
        const data = await res.json()
        setUser(data)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUser()
  }, [])

  const handleClaim = async () => {
    try {
      await fetch(`${API}/api/income/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telegramId: TELEGRAM_ID })
      })
      loadUser()
    } catch (e) {
      console.error(e)
    }
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', background: '#0a0a0a',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#f5c542'
      }}>
        Загрузка...
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      display: 'flex',
      justifyContent: 'center',
      color: '#fff'
    }}>
      <div style={{
        width: '100%',
        maxWidth: 420,
        minHeight: '100vh',
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          borderBottom: '1px solid #1a1a1a'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: '#f5c542', color: '#000',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 14
            }}>G</div>
            <span style={{ fontWeight: 700 }}>GRAMRIG</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: '#888' }}>БАЛАНС</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#f5c542' }}>
              {user?.balanceGram?.toFixed(6) ?? '0.000000'} GRAM
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 70 }}>
          {tab === 'room' && user && (
            <Room user={user} onClaim={handleClaim} onRefresh={loadUser} />
          )}
          {tab === 'shop' && user && (
            <Shop user={user} onRefresh={loadUser} />
          )}
          {tab === 'tasks' && user && (
            <Tasks user={user} onRefresh={loadUser} />
          )}
          {tab === 'balance' && user && (
            <Balance user={user} />
          )}
          {tab === 'profile' && user && (
            <Profile user={user} />
          )}
        </div>

        <BottomNav tab={tab} setTab={setTab} />
      </div>
    </div>
  )
}
