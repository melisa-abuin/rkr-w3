'use client'

import {
  GaussProvider,
  type ImageAdapterProps,
  type LinkAdapterProps,
} from '@rkr/gauss/integration'
import NextImage from 'next/image'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

function Image(props: ImageAdapterProps) {
  return <NextImage {...props} />
}

function Link(props: LinkAdapterProps) {
  return <NextLink {...props} />
}

export default function GaussNextProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <GaussProvider image={Image} link={Link} pathname={pathname}>
      {children}
    </GaussProvider>
  )
}
