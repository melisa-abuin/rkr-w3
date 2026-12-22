import ColorBadge from '@rkr/gauss/components/atoms/colorBadge'
import Tooltip from '@rkr/gauss/components/atoms/tooltip'
import { BadgeColor } from '@rkr/gauss/interfaces/theme'
import { ReactNode } from 'react'

interface ColorBadgeWithTooltipProps {
  body: ReactNode
  children: ReactNode
  colorName?: BadgeColor | null
}

export default function ColorBadgeWithTooltip({
  body,
  children,
  colorName,
}: ColorBadgeWithTooltipProps) {
  return (
    <Tooltip body={body}>
      <ColorBadge colorName={colorName}>{children}</ColorBadge>
    </Tooltip>
  )
}
