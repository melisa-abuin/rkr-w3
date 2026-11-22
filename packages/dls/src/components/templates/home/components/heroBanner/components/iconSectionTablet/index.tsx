import CatIcon from '@/components/atoms/catIcon'
import { getCatIconVariant } from '@/utils'
import MinColumnCard from '../minColumnCard'
import MinRowCard from '../minRowCard'
import styles from './index.module.css'

export default function IconSectionTablet() {
  const variant = getCatIconVariant()

  return (
    <div className={`${styles.wrapper} ${styles[variant] ?? ''}`}>
      <div className={styles.minColumnCardContainer}>
        <CatIcon className={styles.catIcon} variant={variant} />
        <MinColumnCard absolute />
        <div className={`${styles.square} ${styles.bottomSquare}`} />
        <div className={styles.minRowCardContainer}>
          <div className={`${styles.square} ${styles.rightSquare}`} />
          <MinRowCard position={1} />
          <MinRowCard position={2} />
        </div>
        <div className={styles.verticalLine} />
      </div>
    </div>
  )
}
