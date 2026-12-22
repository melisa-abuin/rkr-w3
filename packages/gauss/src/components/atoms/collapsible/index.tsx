'use client'

import { Minus } from '@rkr/gauss/components/icons/minus'
import { Plus } from '@rkr/gauss/components/icons/plus'
import { ReactNode, useState } from 'react'
import styles from './index.module.css'

interface CollapsibleProps {
  children?: ReactNode
  title: string
}

export default function Collapsible({ children, title }: CollapsibleProps) {
  const [isCollapsed, setIsCollapsed] = useState(true)

  const iconProps = {
    fill: 'var(--text-color-primary)',
    height: 16,
    width: 16,
  }

  const bodyClass = isCollapsed ? styles.bodyCollapsed : styles.bodyOpen

  return (
    <div className={styles.container}>
      <div
        className={styles.header}
        onClick={() => setIsCollapsed((prev) => !prev)}
      >
        <h2 className={styles.title}>{title}</h2>
        {isCollapsed ? <Plus {...iconProps} /> : <Minus {...iconProps} />}
      </div>
      <div aria-hidden={isCollapsed} className={`${styles.body} ${bodyClass}`}>
        {children}
      </div>
    </div>
  )
}
