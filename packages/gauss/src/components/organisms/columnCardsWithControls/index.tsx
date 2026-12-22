'use client'

import PageContainer from '@rkr/gauss/components/atoms/pageContainer'
import Badges from '@rkr/gauss/components/molecules/badges'
import ColumnCards from '@rkr/gauss/components/molecules/columnCards'
import { roundDifficultyNames } from '@rkr/gauss/constants'
import { Difficulty } from '@rkr/gauss/interfaces/difficulty'
import { LeaderboardCategories } from '@rkr/gauss/interfaces/leaderboard'
import styles from './index.module.css'

type LeaderBoardData = LeaderboardCategories[]

interface ColumnCardsWithControlsProps {
  data?: LeaderBoardData
  title: string
  filter: 'stats' | 'times'
  selectedPlayer?: string
  filteredData?: LeaderBoardData
  isFetching: boolean
  difficultyFilter: Difficulty | undefined
  onFilterClick: (difficulty: Difficulty | undefined) => void
  seasonId?: string
}

export default function ColumnCardsWithControls({
  data,
  filter,
  title,
  selectedPlayer,
  filteredData,
  isFetching,
  difficultyFilter,
  onFilterClick,
  seasonId,
}: ColumnCardsWithControlsProps) {
  return (
    <PageContainer
      ariaLabelledby="columns-time-title"
      marginTop={32}
      title={title}
      withPadding={false}
    >
      <div className={styles.badgesContainer}>
        <Badges
          options={roundDifficultyNames}
          selected={difficultyFilter}
          onClick={onFilterClick}
        />
      </div>
      <ColumnCards
        data={difficultyFilter === undefined ? data : filteredData}
        difficulty={difficultyFilter}
        filter={filter}
        hoverable={difficultyFilter === undefined}
        loading={isFetching}
        seasonId={seasonId}
        selectedPlayer={selectedPlayer}
        sortOrder="asc"
      />
    </PageContainer>
  )
}
