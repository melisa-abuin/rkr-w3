'use client'

import Badges from '@rkr/gauss/components/molecules/badges'
import Table from '@rkr/gauss/components/molecules/table'
import { bestGameTimesTopApi, difficultyNames } from '@rkr/gauss/constants'
import { bestGameTimesColumnsWithRender } from '@rkr/gauss/constants/tableColumns'
import { useApiQuery } from '@rkr/gauss/hooks/useApiQuery'
import { useQueryErrorToast } from '@rkr/gauss/hooks/useQueryErrorToast'
import { Difficulty } from '@rkr/gauss/interfaces/difficulty'
import { BestGameTimesFormatted } from '@rkr/gauss/interfaces/game'
import { useState } from 'react'
import Cards from './components/cards'
import styles from './index.module.css'

export default function BestGamesWithControls() {
  const [difficultyFilter, setDifficultyFilter] = useState<
    Difficulty | undefined
  >()

  const { data, isFetching, error } = useApiQuery<BestGameTimesFormatted>(
    difficultyFilter
      ? `${bestGameTimesTopApi}&difficulty=${difficultyFilter}`
      : bestGameTimesTopApi,
    undefined,
    {
      enabled: true,
    },
  )

  useQueryErrorToast(
    error,
    `Couldn't load best game times for "${difficultyFilter}" difficulty, please try again later.`,
  )

  const onFilterClick = (difficulty: Difficulty | undefined) => {
    setDifficultyFilter(difficulty)
  }

  const columns = !!difficultyFilter
    ? bestGameTimesColumnsWithRender.filter(({ key }) => key !== 'difficulty')
    : bestGameTimesColumnsWithRender

  return (
    <>
      <div className={styles.badgesContainer}>
        <Badges
          options={difficultyNames}
          selected={difficultyFilter}
          onClick={onFilterClick}
        />
      </div>
      <Cards
        games={data?.slice(0, 5) || []}
        loading={isFetching}
        showDifficulty={!difficultyFilter}
      />
      <Table
        columns={columns}
        data={data?.slice(5, 20) || []}
        difficultyFilter={difficultyFilter}
        loading={isFetching}
      />
    </>
  )
}
