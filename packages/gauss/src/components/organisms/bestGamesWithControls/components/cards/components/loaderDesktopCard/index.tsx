import Loader from '@rkr/gauss/components/atoms/loader'
import RowCard from '@rkr/gauss/components/molecules/rowCard'
import styles from '../desktopCard/index.module.css'

interface LoaderDesktopCardProps {
  position: number
  showDifficulty: boolean
}

export default function LoaderDesktopCard({
  position,
  showDifficulty,
}: LoaderDesktopCardProps) {
  return (
    <div className={styles.desktopOnly}>
      <RowCard position={position}>
        <div className={styles.detailContainer}>
          <div className={styles.wrapper}>
            <Loader
              height={21}
              variant="secondary"
              width={showDifficulty ? 200 : 100}
            />
          </div>
          <div className={styles.wrapper}>
            <Loader height={20} variant="secondary" width={400} />
          </div>
        </div>
      </RowCard>
    </div>
  )
}
