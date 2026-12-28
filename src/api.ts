const API_URL = 'http://localhost:3001/api'

// Для разработки используем фиксированный ID
const TELEGRAM_ID = 'dev-user-1'

export async function getMe() {
  const res = await fetch(`${API_URL}/me?telegramId=${TELEGRAM_ID}`)
  if (!res.ok) throw new Error('Failed to load user')
  return res.json()
}

export async function getMiners() {
  const res = await fetch(`${API_URL}/miners`)
  if (!res.ok) throw new Error('Failed to load miners')
  return res.json()
}

export async function buyMiner(minerId: string) {
  const res = await fetch(`${API_URL}/miners/buy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ telegramId: TELEGRAM_ID, minerId }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Buy failed')
  return data
}

export async function claimIncome() {
  const res = await fetch(`${API_URL}/income/claim`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ telegramId: TELEGRAM_ID }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Claim failed')
  return data
}

export async function checkin() {
  const res = await fetch(`${API_URL}/tasks/checkin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ telegramId: TELEGRAM_ID }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Checkin failed')
  return data
}
