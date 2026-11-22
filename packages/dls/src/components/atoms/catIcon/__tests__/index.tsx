import { render, screen } from '@testing-library/react'
import CatIcon from '..'

describe('CatIcon component', () => {
  it('renders the normal icon by default', () => {
    render(<CatIcon />)
    expect(screen.getByAltText('cat icon').getAttribute('src')).toContain(
      encodeURIComponent('/cat-icon.png'),
    )
  })

  it('renders the halloween icon', () => {
    render(<CatIcon variant="halloween" />)
    const image = screen.getByAltText('cat icon')
    expect(image.getAttribute('src')).toContain(
      encodeURIComponent('/cat-icon-halloween.png'),
    )
    expect(image.getAttribute('height')).toBe('79')
  })

  it('renders the xmas icon', () => {
    render(<CatIcon variant="xmas" />)
    const image = screen.getByAltText('cat icon')
    expect(image.getAttribute('src')).toContain(
      encodeURIComponent('/cat-icon-xmas.png'),
    )
    expect(image.getAttribute('width')).toBe('96')
    expect(image.getAttribute('height')).toBe('78')
  })
})
