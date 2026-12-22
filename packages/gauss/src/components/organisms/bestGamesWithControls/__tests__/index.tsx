import { bestGameTimesTopApi } from '@rkr/gauss/constants'
import { useQueryErrorToast } from '@rkr/gauss/hooks/useQueryErrorToast'
import { mockBestGameTimes as mockParsedGameStats } from '@rkr/gauss/mocks/data/bestGameTimes'
import { server } from '@rkr/gauss/mocks/server'
import { renderWithClient } from '@rkr/gauss/mocks/testUtils'
import { fireEvent, screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import BestGamesWithControls from '..'
import DesktopCard from '../components/cards/components/desktopCard'

vi.mock('@rkr/gauss/hooks/useQueryErrorToast')

const mockUseQueryErrorToast = vi.mocked(useQueryErrorToast)
const bestGameTimesTopPath = bestGameTimesTopApi.split('?')[0]

describe('BestGamesWithControls', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders loading state initially', () => {
    renderWithClient(<BestGamesWithControls />)

    expect(screen.getAllByRole('progressbar')).not.toHaveLength(0)
  })

  it('renders data when loaded', async () => {
    renderWithClient(<BestGamesWithControls />)

    expect(await screen.findAllByText('Matt')).not.toHaveLength(0)
    expect(screen.getAllByText(/normal/i).length).toBeGreaterThan(0)
  })

  it('calls useQueryErrorToast on error', async () => {
    server.use(
      http.get(
        bestGameTimesTopPath,
        () => new HttpResponse(null, { status: 500 }),
      ),
    )

    renderWithClient(<BestGamesWithControls />)

    await waitFor(() => {
      expect(mockUseQueryErrorToast).toHaveBeenCalledWith(
        expect.any(Error),
        expect.stringContaining("Couldn't load best game times"),
      )
    })
  })

  it('filters by difficulty when a badge is clicked', async () => {
    let lastRequestUrl = ''
    server.use(
      http.get(bestGameTimesTopPath, ({ request }) => {
        lastRequestUrl = request.url
        return HttpResponse.json(mockParsedGameStats)
      }),
    )

    renderWithClient(<BestGamesWithControls />)
    await screen.findAllByText('Matt')

    fireEvent.click(screen.getByRole('button', { name: /normal/i }))

    await waitFor(() => {
      expect(lastRequestUrl).toContain('difficulty=normal')
    })
  })

  it('flips the game details without the date when round times are toggled', () => {
    renderWithClient(
      <DesktopCard
        showDifficulty
        date="2024-01-01"
        difficulty="normal"
        position={1}
        roundFiveTime={0}
        roundFourTime={0}
        roundOneTime={60}
        roundThreeTime={60}
        roundTwoTime={60}
        teamMembers="Matt#1234"
        totalTime={180.5}
      />,
    )

    const showButton = screen.getByRole('button', { name: 'Show round times' })
    const details = showButton.closest('[class~="info"]')
    const date = showButton
      .closest('[class~="row"]')
      ?.querySelector<HTMLElement>('[class~="date"]')
    expect(date).toBeInTheDocument()
    expect(details).not.toContainElement(date ?? null)
    expect(details).not.toHaveClass('flipOpen', 'flipClosed')
    fireEvent.click(showButton)
    expect(details).toHaveClass('flipOpen')
    expect(details).toHaveTextContent('03:00.500')
    expect(details).toHaveTextContent('Round times:')
    expect(details).toHaveTextContent('normal')
    expect(
      screen.getByRole('button', { name: 'Hide round times' }),
    ).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Round times:')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Hide round times' }))
    expect(details).toHaveClass('flipClosed')
    expect(details).toHaveTextContent('03:00')
    expect(screen.queryByText('Round times:')).not.toBeInTheDocument()
  })
})
