import {
  Eye,
  Headphones,
  Percent,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Percent,
  ShieldCheck,
  Headphones,
  SlidersHorizontal,
  Eye,
}

type IconProps = {
  name: string
  className?: string
}

export function Icon({ name, className = 'size-6' }: IconProps) {
  const LucideComponent = iconMap[name]
  if (!LucideComponent) return null
  return <LucideComponent className={className} aria-hidden />
}
