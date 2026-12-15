export type DemoProduct = {
  id: string
  name: string
  category: 'Training' | 'Recovery' | 'Accessories'
  price: number
  emoji: string
  accent: string
  note: string
}

export const demoProducts: DemoProduct[] = [
  { id: 'mat', name: 'Everyday Yoga Mat', category: 'Training', price: 3200, emoji: '🧘🏽', accent: 'from-amber-100 to-orange-100 dark:from-amber-950 dark:to-orange-950', note: 'Soft grip · 6 mm' },
  { id: 'bands', name: 'Flex Resistance Set', category: 'Training', price: 1800, emoji: '🏋🏽', accent: 'from-sky-100 to-cyan-100 dark:from-sky-950 dark:to-cyan-950', note: 'Five resistance levels' },
  { id: 'bottle', name: 'Soko Steel Bottle', category: 'Accessories', price: 1350, emoji: '🥤', accent: 'from-emerald-100 to-lime-100 dark:from-emerald-950 dark:to-lime-950', note: 'Keeps drinks cold' },
  { id: 'trainer', name: 'RunLite Trainer', category: 'Training', price: 6800, emoji: '👟', accent: 'from-violet-100 to-fuchsia-100 dark:from-violet-950 dark:to-fuchsia-950', note: 'Lightweight everyday run' },
  { id: 'roller', name: 'Recovery Roller', category: 'Recovery', price: 1200, emoji: '🟠', accent: 'from-rose-100 to-pink-100 dark:from-rose-950 dark:to-pink-950', note: 'Made for post-workout care' },
  { id: 'kettlebell', name: 'Compact Kettlebell', category: 'Training', price: 5400, emoji: '🔔', accent: 'from-slate-200 to-zinc-100 dark:from-slate-800 dark:to-zinc-900', note: '8 kg · cast iron' },
]

export const formatKes = (amount: number) =>
  new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(amount)
