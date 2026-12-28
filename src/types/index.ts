export interface Miner {
  id: string
  name: string
  powerGh: number
  dailyIncome: number
  priceGram: number
  priceStars: number
  lifetimeDays: number
  image?: string
  tier: 'starter' | 'mini' | 'pro' | 'ultra' | 'giga' | 'tera' | 'peta' | 'exa'
}

export interface UserMiner {
  id: string
  minerId: string
  slot: string // e.g. "L1-S1"
  installedAt: string
  expiresAt: string
  isActive: boolean
}

export interface User {
  telegramId: number
  username?: string
  firstName?: string
  photoUrl?: string
  balanceGram: number
  totalEarned: number
  totalDeposited: number
  totalWithdrawn: number
  activeMachines: number
  referralCode: string
  language: string
  createdAt: string
}

export type Tab = 'room' | 'shop' | 'tasks' | 'balance' | 'ads' | 'profile'
