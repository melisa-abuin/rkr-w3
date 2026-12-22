import {
  GaussImage,
  GaussLink,
  useGaussPathname,
  type ImageAdapterProps,
  type LinkAdapterProps,
} from '@rkr/gauss/integration'
import { render, screen } from '@testing-library/react'
import GaussNextProvider from '..'

vi.mock('next/image', () => ({
  default: ({ alt, priority, src }: ImageAdapterProps) => (
    <span>{`${alt}: ${src}, priority: ${priority}`}</span>
  ),
}))

vi.mock('next/link', () => ({
  default: ({ children, href }: LinkAdapterProps) => (
    <span>{`${children}: ${href}`}</span>
  ),
}))

vi.mock('next/navigation', () => ({
  usePathname: () => '/current',
}))

function Pathname() {
  return <span>{useGaussPathname()}</span>
}

it('provides Next adapters and the current pathname to Gauss', () => {
  render(
    <GaussNextProvider>
      <GaussImage priority alt="Example" src="/example.png" />
      <GaussLink href="/example">Example link</GaussLink>
      <Pathname />
    </GaussNextProvider>,
  )

  expect(
    screen.getByText('Example: /example.png, priority: true'),
  ).toBeInTheDocument()
  expect(screen.getByText('Example link: /example')).toBeInTheDocument()
  expect(screen.getByText('/current')).toBeInTheDocument()
})
