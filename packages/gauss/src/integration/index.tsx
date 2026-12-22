'use client'

import {
  createContext,
  useContext,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type ReactNode,
} from 'react'

export type ImageAdapterProps = Omit<
  ComponentPropsWithoutRef<'img'>,
  'alt' | 'height' | 'src' | 'width'
> & {
  alt: string
  src: string
  height?: number | `${number}`
  width?: number | `${number}`
  priority?: boolean
}

export type LinkAdapterProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  href: string
}

interface Integration {
  image: ComponentType<ImageAdapterProps>
  link: ComponentType<LinkAdapterProps>
  pathname: string
}

function DefaultImage({ alt, priority, ...props }: ImageAdapterProps) {
  return (
    <img
      {...props}
      alt={alt}
      fetchPriority={priority ? 'high' : props.fetchPriority}
    />
  )
}

function DefaultLink(props: LinkAdapterProps) {
  return <a {...props} />
}

const IntegrationContext = createContext<Integration>({
  image: DefaultImage,
  link: DefaultLink,
  pathname: '/',
})

interface GaussProviderProps {
  children: ReactNode
  image?: ComponentType<ImageAdapterProps>
  link?: ComponentType<LinkAdapterProps>
  pathname?: string
}

export function GaussProvider({
  children,
  image = DefaultImage,
  link = DefaultLink,
  pathname = '/',
}: GaussProviderProps) {
  return (
    <IntegrationContext.Provider value={{ image, link, pathname }}>
      {children}
    </IntegrationContext.Provider>
  )
}

export function GaussImage(props: ImageAdapterProps) {
  const { image: Image } = useContext(IntegrationContext)
  return <Image {...props} />
}

export function GaussLink(props: LinkAdapterProps) {
  const { link: Link } = useContext(IntegrationContext)
  return <Link {...props} />
}

export function useGaussPathname() {
  return useContext(IntegrationContext).pathname
}
