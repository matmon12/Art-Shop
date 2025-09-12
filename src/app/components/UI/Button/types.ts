import type { BadgeSeverity } from '@/app/components/UI/Badge/types'
import type { ButtonHTMLAttributes } from 'vue'

export type ButtonSeverity = 'primary' | 'secondary' | 'contrast'
export type ButtonVariant = 'filled' | 'outlined' | 'text'
export type ButtonSize = 'small' | 'medium' | 'large'

export interface ButtonProps extends /* @vue-ignore */ ButtonHTMLAttributes {
  severity?: ButtonSeverity
  variant?: ButtonVariant
  label?: string
  icon?: Component
  loading?: boolean
  raised?: boolean
  rounded?: boolean
  badge?: string
  badgeSeverity?: BadgeSeverity
}

export interface ButtonEmits {
  click: [event: MouseEvent]
}

export type ButtonClasses = (string | { [key: string]: boolean })[]

