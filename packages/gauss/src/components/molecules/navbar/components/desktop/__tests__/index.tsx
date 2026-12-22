import { render, screen } from '@testing-library/react'
import { GaussProvider } from '@rkr/gauss/integration'
import DesktopNavbar from '..'

const mockRoutes = {
  home: {
    label: 'Home',
    pathname: '/',
    url: '/',
    target: '_self' as const,
    isNew: false,
    method: 'get' as const,
  },
  leaderboard: {
    label: 'Leaderboard',
    pathname: '/leaderboard',
    url: '/leaderboard',
    target: '_self' as const,
    isNew: true,
    method: 'get' as const,
  },
}

describe('DesktopNavbar', () => {
  it('renders all navigation links', () => {
    render(<DesktopNavbar routes={mockRoutes} />)

    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Leaderboard')).toBeInTheDocument()
  })

  it('applies the selected style to the current page link', () => {
    render(
      <GaussProvider pathname="/leaderboard">
        <DesktopNavbar routes={mockRoutes} />
      </GaussProvider>,
    )

    const challengesLink = screen.getByText('Leaderboard')

    expect(challengesLink.closest('li')).toHaveClass('selected')
  })

  it('renders a "New" badge for routes marked as isNew', () => {
    render(<DesktopNavbar routes={mockRoutes} />)

    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('does not render a "New" badge for routes not marked as isNew', () => {
    render(<DesktopNavbar routes={mockRoutes} />)

    const homeLink = screen.getByText('Home')

    expect(homeLink.closest('li')?.querySelector('[class*="badge"]')).toBeNull()
  })
})
