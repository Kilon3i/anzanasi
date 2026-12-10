import { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  accent: 'blue' | 'green' | 'orange' | 'rose'
}

const accents = {
  blue: 'border-l-blue-600 text-blue-700 dark:border-l-blue-400 dark:text-blue-300',
  green: 'border-l-emerald-600 text-emerald-700 dark:border-l-emerald-400 dark:text-emerald-300',
  orange: 'border-l-amber-500 text-amber-700 dark:border-l-amber-400 dark:text-amber-300',
  rose: 'border-l-rose-600 text-rose-700 dark:border-l-rose-400 dark:text-rose-300',
}

export function ServiceCard({ icon: Icon, title, description, accent }: ServiceCardProps) {
  return (
    <div className={`h-full rounded-lg border border-slate-200 border-l-4 bg-white p-6 text-slate-900 shadow-sm transition-shadow hover:shadow-md dark:border-border dark:bg-card dark:text-foreground ${accents[accent]}`}>
      <Icon className="mb-4 h-10 w-10" />
      <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-foreground">{title}</h3>
      <p className="text-slate-600 dark:text-foreground/70">{description}</p>
    </div>
  )
}
