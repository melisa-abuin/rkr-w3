import CatIcon from '@/components/atoms/catIcon'
import { getCatIconVariant } from '@/utils'
import MinRowCard from '../minRowCard'
import styles from './index.module.css'

export default function IconSectionMobile() {
  const variant = getCatIconVariant()

  return (
    <div className={`${styles.wrapper} ${styles[variant] ?? ''}`}>
      <div className={styles.minRowCardContainer}>
        <CatIcon className={styles.catIcon} variant={variant} />
        <div className={`${styles.square} ${styles.bottomSquare}`} />
        <MinRowCard position={1} />
        <MinRowCard secondCard position={2} />
        <div className={styles.horizontalLine} />
      </div>
      <div className={`${styles.square} ${styles.rightSquare}`} />
    </div>
  )
}
