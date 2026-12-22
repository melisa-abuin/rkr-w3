import { render, screen } from '@testing-library/react'
import {
  GaussImage,
  GaussLink,
  GaussProvider,
  useGaussPathname,
  type ImageAdapterProps,
  type LinkAdapterProps,
} from '..'

function Pathname() {
  return <span>{useGaussPathname()}</span>
}

describe('Gauss integration', () => {
  it('uses native image and link elements without a provider', () => {
    render(
      <>
        <GaussImage priority alt="Example" src="/example.png" />
        <GaussLink href="/example">Example link</GaussLink>
      </>,
    )

    expect(screen.getByRole('img')).toHaveAttribute('src', '/example.png')
    expect(screen.getByRole('img')).toHaveAttribute('fetchpriority', 'high')
    expect(screen.getByRole('link')).toHaveAttribute('href', '/example')
  })

  it('uses the supplied adapters and current pathname', () => {
    function Image({ alt, src }: ImageAdapterProps) {
      return <span>{`${alt}: ${src}`}</span>
    }

    function Link({ children, href }: LinkAdapterProps) {
      return <span>{`${children}: ${href}`}</span>
    }

    render(
      <GaussProvider image={Image} link={Link} pathname="/current">
        <GaussImage alt="Example" src="/example.png" />
        <GaussLink href="/example">Example link</GaussLink>
        <Pathname />
      </GaussProvider>,
    )

    expect(screen.getByText('Example: /example.png')).toBeInTheDocument()
    expect(screen.getByText('Example link: /example')).toBeInTheDocument()
    expect(screen.getByText('/current')).toBeInTheDocument()
  })
})
