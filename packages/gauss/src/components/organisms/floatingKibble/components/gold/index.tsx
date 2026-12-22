'use client'

import { Coins } from '@rkr/gauss/components/icons/coins'
import { getStoredGold, saveGold } from '@rkr/gauss/utils'
import { useEffect, useState } from 'react'
import styles from './index.module.css'

interface GoldProps {
  goldGained?: number
}

export default function Gold({ goldGained = 0 }: GoldProps) {
  const [currentGold, setCurrentGold] = useState<number>(() => getStoredGold())

  useEffect(() => {
    const newGold = getStoredGold() + goldGained
    saveGold(newGold)
    setCurrentGold(newGold)
  }, [goldGained])

  return (
    <div className={styles.wrapper}>
      <Coins fill="var(--color-yellow)" height={16} width={16} /> {currentGold}
    </div>
  )
}
