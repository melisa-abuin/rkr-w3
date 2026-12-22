import { formatDateToLocale, formatSecondsAsTime } from '@rkr/gauss/utils'
import styles from './index.module.css'
import PositionNumber from '@rkr/gauss/components/atoms/positionNumber'
import Tooltip from '@rkr/gauss/components/atoms/tooltip'
import Paws from '@rkr/gauss/components/atoms/paws'

interface CardProps {
  date: string
  difficulty: string
  position: number
  totalTime: number
  teamMembers: string
  showDifficulty: boolean
}

export default function MobileCard({
  date,
  difficulty,
  position,
  totalTime,
  teamMembers,
  showDifficulty,
}: CardProps) {
  const members = teamMembers.replace(/#\d+/g, '')
  const matchDate = formatDateToLocale(date)

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <PositionNumber isSmall pos={position} />
        <div className={styles.wrapper}>
          <Tooltip
            ariaLabel="Difficulty"
            body={`${formatSecondsAsTime(totalTime, true)}${showDifficulty ? ` - ${difficulty}` : ''}`}
          >
            <div className={styles.row}>
              <h4 className={styles.title}>{formatSecondsAsTime(totalTime)}</h4>
              {showDifficulty && (
                <Paws
                  color="var(--text-color-secondary)"
                  difficulty={difficulty}
                />
              )}
            </div>
          </Tooltip>

          <span className={styles.description}>{matchDate}</span>
        </div>
      </div>
      <div className={styles.nameList}>{members}</div>
    </div>
  )
}
