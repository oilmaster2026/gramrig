import { useEffect, useState } from 'react'

interface TelegramUser {
  id?: number
  first_name?: string
  username?: string
  photo_url?: string
}

export function useTelegram() {
  const [isReady, setIsReady] = useState(true) // сразу готово
  const [user] = useState<TelegramUser>({
    first_name: 'Игрок',
    username: 'testuser'
  })

  useEffect(() => {
    // Пытаемся подключиться к Telegram, но не блокируем интерфейс
    import('@twa-dev/sdk')
      .then((module) => {
        const WebApp = module.default
        try {
          WebApp.ready()
          WebApp.expand()
        } catch (_) {}
      })
      .catch(() => {})
  }, [])

  return { user, isReady }
}
