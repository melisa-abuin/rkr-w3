import CatIcon from '@/components/atoms/catIcon'
import { getCatIconVariant } from '@/utils'
import MinColumnCard from '../minColumnCard'
import MinRowCard from '../minRowCard'
import styles from './index.module.css'

export default function IconSectionDesktop() {
  const variant = getCatIconVariant()

  return (
    <div className={`${styles.wrapper} ${styles[variant] ?? ''}`}>
      <div className={styles.minColumnCardContainer}>
        <MinColumnCard />
        <div className={`${styles.square} ${styles.bottomSquare}`} />
        <MinColumnCard secondCard />
      </div>
      <div className={styles.minRowCardContainer}>
        <CatIcon className={styles.catIcon} variant={variant} />
        <div className={`${styles.square} ${styles.rightSquare}`} />
        <MinRowCard position={1} />
        <MinRowCard position={2} />
        <MinRowCard position={3} />
      </div>
      <div className={styles.verticalLine} />
    </div>
  )
}
