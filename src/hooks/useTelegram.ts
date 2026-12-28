import { useEffect, useState } from 'react'

export function useTelegram() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp
    if (tg) {
      tg.ready()
      tg.expand()
      setUser(tg.initDataUnsafe?.user || null)
    } else {
      setUser({ id: 12345, first_name: 'Test' })
    }
  }, [])

  return { user }
}
