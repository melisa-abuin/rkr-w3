'use client'

import { Cross } from '@rkr/gauss/components/icons/cross'
import { ToastVariant } from '@rkr/gauss/interfaces/toast'
import styles from './index.module.css'

type ToastProps = {
  index: number
  message: string
  onClick: () => void
  variant?: ToastVariant
}

export default function Toast({
  index,
  message,
  onClick,
  variant = 'error',
}: ToastProps) {
  const containerClassName = `${styles.container} ${styles[variant]}`

  return (
    <div className={styles.wrapper} style={{ bottom: `calc(${index} * 74px)` }}>
      <div className={containerClassName} onClick={onClick}>
        <p className={styles.message}>{message}</p>
        <Cross fill="currentColor" height={16} width={16} />
      </div>
    </div>
  )
}
