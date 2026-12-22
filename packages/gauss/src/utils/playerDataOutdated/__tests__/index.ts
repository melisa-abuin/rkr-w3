import { outdatedPlayerDaysThreshold } from '@rkr/gauss/constants'
import { Player } from '@rkr/gauss/interfaces/player'
import { mockPlayers as formattedMockData } from '@rkr/gauss/mocks/data/playerStats'
import { playerDataOutdated } from '..'

const now = new Date()

const createPlayer = (mock: Player, daysAgo: number): Player =>
  ({
    ...mock,
    lastUploaded: new Date(
      now.getTime() - daysAgo * 24 * 60 * 60 * 1000,
    ).toISOString(),
  }) as Player

describe('playerDataOutdated', () => {
  it('returns null when difference is below threshold', () => {
    const player1 = createPlayer(formattedMockData[0], 0)
    const player2 = createPlayer(formattedMockData[1], 1)

    const result = playerDataOutdated(player1, player2)
    expect(result).toBeNull()
  })

  it('returns the name of the older player when difference is above threshold', () => {
    const player1 = createPlayer(formattedMockData[0], 0)
    const player2 = createPlayer(
      formattedMockData[1],
      outdatedPlayerDaysThreshold + 1,
    )

    const result = playerDataOutdated(player1, player2)
    expect(result).toBe('Gonza')
  })

  it('returns the name of the older player regardless of order', () => {
    const player1 = createPlayer(
      formattedMockData[0],
      outdatedPlayerDaysThreshold + 1,
    )
    const player2 = createPlayer(formattedMockData[1], 0)

    const result = playerDataOutdated(player1, player2)
    expect(result).toBe('Pablo')
  })

  it('returns null when both players have same date', () => {
    const player1 = createPlayer(formattedMockData[0], 0)
    const player2 = createPlayer(formattedMockData[1], 0)

    const result = playerDataOutdated(player1, player2)
    expect(result).toBeNull()
  })
})
