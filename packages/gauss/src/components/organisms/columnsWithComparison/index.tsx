import Columns from '@rkr/gauss/components/molecules/columns'
import { Difficulty } from '@rkr/gauss/interfaces/difficulty'
import { Player } from '@rkr/gauss/interfaces/player'
import { formatComparePlayer } from '@rkr/gauss/utils'

interface ColumnsWithComparisonProps {
  columns: Readonly<Array<{ title: string; key: string }>>
  loading: boolean
  player: Player
  comparePlayer?: Player
  difficulty?: Difficulty
  variant?: 'primary' | 'secondary'
}

export default function ColumnsWithComparison({
  columns,
  comparePlayer,
  loading,
  player,
  difficulty = undefined,
  variant = 'primary',
}: ColumnsWithComparisonProps) {
  return (
    <Columns
      data={formatComparePlayer(player, comparePlayer, columns, difficulty)}
      loading={loading}
      variant={variant}
    />
  )
}
