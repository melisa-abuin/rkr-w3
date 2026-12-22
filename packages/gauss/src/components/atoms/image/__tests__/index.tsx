import { fireEvent, render, screen } from '@testing-library/react'
import Image from '..'

describe('Image', () => {
  const defaultProps = {
    colored: true,
    fallbackSrc: '/fallback.jpg',
    src: '/test.jpg',
  } as const

  it('renders the image with the provided src', () => {
    render(<Image {...defaultProps} alt="some alt text" />)
    const image = screen.getByAltText('some alt text')
    expect(image).toHaveAttribute('src', '/test.jpg')
  })

  it('switches to the fallback source when the image fails to load', () => {
    render(<Image {...defaultProps} alt="some alt text" />)
    const image = screen.getByAltText('some alt text')

    fireEvent.error(image)

    expect(image).toHaveAttribute('src', '/fallback.jpg')
  })
})
