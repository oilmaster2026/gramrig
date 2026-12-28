import { useState, useEffect } from 'react'
import { useTelegram } from './hooks/useTelegram'
import type { Tab } from './types'
import { Room } from './components/Room'
import { Shop } from './components/Shop'
import { Tasks } from './components/Tasks'
import { Balance } from './components/Balance'
import { Profile } from './components/Profile'
import { BottomNav } from './components/BottomNav'
import { getMe } from './api'

function App() {
  const { user: tgUser } = useTelegram()
  const [tab, setTab] = useState<Tab>('room')
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadUser = async () => {
    try {
      setError('')
      const data = await getMe()
      setUser(data)
    } catch (e: any) {
      setError(e.message || 'Ошибка загрузки')
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUser()
  }, [])

  if (loading) {
    return (
      <div style={{
        display: 'flex', height: '100%', alignItems: 'center',
        justifyContent: 'center', background: '#0a0a0a', color: '#f5f5f5'
      }}>
        Загрузка GramRig...
      </div>
    )
  }

  if (error) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        alignItems: 'center', justifyContent: 'center',
        background: '#0a0a0a', color: '#f5f5f5', padding: 20, textAlign: 'center'
      }}>
        <div style={{ marginBottom: 12 }}>Ошибка: {error}</div>
        <div style={{ fontSize: 13, color: '#a3a3a3', marginBottom: 16 }}>
          Убедись, что бэкенд запущен на порту 3001
        </div>
        <button
          onClick={loadUser}
          style={{
            background: '#f5c542', color: '#000', fontWeight: 700,
            padding: '10px 20px', borderRadius: 12, border: 'none'
          }}
        >
          Повторить
        </button>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', height: '100%',
      background: '#0a0a0a', color: '#f5f5f5'
    }}>
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 16px', borderBottom: '1px solid #222'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', background: '#f5c542',
            color: '#000', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontWeight: 700
          }}>G</div>
          <span style={{ fontWeight: 700 }}>GRAMRIG</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: '#a3a3a3' }}>БАЛАНС</div>
          <div style={{ fontWeight: 700, color: '#f5c542' }}>
            {user.balanceGram.toFixed(6)} GRAM
          </div>
          <div style={{ fontSize: 11, color: '#22c55e' }}>
            +{user.dailyIncome.toFixed(6)} GRAM/день
          </div>
        </div>
      </header>

      <main style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
        {tab === 'room' && (
          <Room
            user={user}
            onClaim={async () => {
              const { claimIncome } = await import('./api')
              const res = await claimIncome()
              alert(`Получено ${res.claimed.toFixed(6)} GRAM`)
              loadUser()
            }}
            onRefresh={loadUser}
          />
        )}
        {tab === 'shop' && user && (
  <Shop user={user} onRefresh={loadUser} />
)}
        {tab === 'tasks' && (
          <Tasks
            streak={user.checkinStreak}
            onCheckin={async () => {
              const { checkin } = await import('./api')
              try {
                const res = await checkin()
                alert(res.message)
                loadUser()
              } catch (e: any) {
                alert(e.message)
              }
            }}
          />
        )}
        {tab === 'balance' && <Balance balance={user.balanceGram} />}
        {tab === 'profile' && <Profile user={user} tgUser={tgUser} />}
      </main>

      <BottomNav tab={tab} setTab={setTab} />
    </div>
  )
}

export default App
