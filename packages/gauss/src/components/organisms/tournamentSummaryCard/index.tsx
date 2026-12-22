'use client'

import NameTag from '@rkr/gauss/components/atoms/nameTag'
import ValueWithDescription from '@rkr/gauss/components/atoms/valueWithDescription'
import PlayerTag from '@rkr/gauss/components/molecules/playerTag'
import RowCard from '@rkr/gauss/components/molecules/rowCard'
import { BattleTag } from '@rkr/gauss/interfaces/player'
import { TournamentTeamMember } from '@rkr/gauss/interfaces/tournament'
import { formatSecondsAsTime, formatTeamMembers } from '@rkr/gauss/utils'
import styles from './index.module.css'

type LabelProps =
  | { gamemode: 'Solo'; battleTag: BattleTag }
  | { gamemode: 'Team'; color: string; members: TournamentTeamMember[] }

interface TournamentSummaryCardProps {
  ariaLabel: string
  games: Array<{ totalTime?: number }>
  position: number
  totalTime: number | undefined
  variant?: 'highlight'
}

export default function TournamentSummaryCard({
  ariaLabel,
  games,
  position,
  totalTime,
  variant,
  ...labelProps
}: TournamentSummaryCardProps & LabelProps) {
  const isHighlight = variant === 'highlight'

  return (
    <div className={isHighlight ? styles.podium : styles.card}>
      <RowCard
        isSmallPosition
        ariaLabel={ariaLabel}
        position={position}
        variant={variant}
      >
        {labelProps.gamemode === 'Solo' ? (
          <PlayerTag battleTag={labelProps.battleTag} />
        ) : (
          <NameTag subtitle={formatTeamMembers(labelProps.members)}>
            {`${labelProps.color} team`}
          </NameTag>
        )}
        <div className={styles.columnsContainer}>
          <ValueWithDescription
            description="Total Time"
            value={formatSecondsAsTime(totalTime)}
          />
          {(!isHighlight || position === 1) &&
            games.map((game, gameIndex) => (
              <ValueWithDescription
                key={gameIndex}
                description={`Game ${gameIndex + 1}`}
                value={formatSecondsAsTime(game.totalTime)}
              />
            ))}
        </div>
      </RowCard>
    </div>
  )
}
