import type { CatIconVariant } from '@rkr/gauss/utils'
import { GaussImage as Image } from '@rkr/gauss/integration'
import styles from './index.module.css'

interface CatIconProps {
  className?: string
  variant?: CatIconVariant
}

const getVariantProps = (variant: CatIconVariant) => {
  switch (variant) {
    case 'halloween':
      return {
        className: styles.halloween,
        height: 79,
        src: '/cat-icon-halloween.png',
        width: 73,
      }
    case 'xmas':
      return {
        className: styles.xmas,
        height: 78,
        src: '/cat-icon-xmas.png',
        width: 96,
      }
    case 'normal':
    default:
      return { className: '', height: 56, src: '/cat-icon.png', width: 73 }
  }
}

export default function CatIcon({
  className = '',
  variant = 'normal',
}: CatIconProps) {
  const variantProps = getVariantProps(variant)

  return (
    <Image
      alt="cat icon"
      className={`${className} ${variantProps.className}`.trim()}
      height={variantProps.height}
      src={variantProps.src}
      width={variantProps.width}
    />
  )
}
