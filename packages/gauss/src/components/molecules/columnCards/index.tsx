'use client'

import Link from '@rkr/gauss/components/atoms/link'
import { Difficulty } from '@rkr/gauss/interfaces/difficulty'
import { LeaderboardCategories } from '@rkr/gauss/interfaces/leaderboard'
import { isRoundDifficultyAvailable } from '@rkr/gauss/utils/isRoundDifficultyAvailable'
import LoaderCard from './components/loaderCard'
import Row from './components/row'
import styles from './index.module.css'

interface ColumnCardsProps {
  data?: LeaderboardCategories[]
  difficulty?: Difficulty | undefined
  hoverable?: boolean
  loading?: boolean
  filter: 'stats' | 'times'
  seasonId?: string
  selectedPlayer?: string
  withViewAll?: boolean
  sortOrder?: 'asc' | 'desc'
}

export default function ColumnCards({
  data = [],
  difficulty = undefined,
  hoverable = false,
  loading,
  filter,
  seasonId,
  selectedPlayer,
  withViewAll = true,
  sortOrder = 'desc',
}: ColumnCardsProps) {
  const getViewAllHref = (key: string) => {
    const difficultyUrlParam = difficulty ? `&difficulty=${difficulty}` : ''
    const seasonUrlParam = seasonId ? `&seasonId=${seasonId}` : ''
    return `/stats?filter=${filter}&page=1&sortKey=${key}&sortOrder=${sortOrder}${difficultyUrlParam}${seasonUrlParam}`
  }

  if (loading && data.length === 0) {
    return <LoaderCard />
  }

  return (
    <div className={styles.container}>
      {data
        ?.filter(({ key }) => isRoundDifficultyAvailable(key, difficulty))
        .map(({ category, data, key }) => (
          <div key={key} className={styles.card}>
            <div className={styles.header}>{category}</div>
            <table className={styles.table}>
              <tbody>
                {data?.map(({ player, data }, index) => (
                  <Row
                    key={index}
                    data={data}
                    hoverable={hoverable}
                    isSelected={selectedPlayer === player.tag}
                    player={player}
                  />
                ))}
                {data.length < 5 &&
                  [...Array(5 - data.length)].map((_, index) => (
                    <Row key={index} hoverable={hoverable} />
                  ))}
              </tbody>
            </table>
            {withViewAll && (
              <div className={styles.footer}>
                <Link color="secondary" href={getViewAllHref(key)}>
                  View all
                </Link>
              </div>
            )}
          </div>
        ))}
    </div>
  )
}
