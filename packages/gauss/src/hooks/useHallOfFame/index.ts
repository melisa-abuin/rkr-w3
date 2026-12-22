import { seasonsPodiumApi } from '@rkr/gauss/constants'
import { useApiQuery } from '@rkr/gauss/hooks/useApiQuery'
import { LeagueSeasonsPodiumApiResponse } from '@rkr/gauss/interfaces/league'

export function useHallOfFame() {
  const { data, isLoading } =
    useApiQuery<LeagueSeasonsPodiumApiResponse>(seasonsPodiumApi)

  return { seasons: data?.seasons ?? [], isLoading }
}
