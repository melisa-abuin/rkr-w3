import Link from '@rkr/gauss/components/atoms/link'
import NameTag from '@rkr/gauss/components/atoms/nameTag'
import { BattleTag as BattleTagI } from '@rkr/gauss/interfaces/player'
import styles from './index.module.css'

/*
 * using this in each of the children of the tdata I can make it generic
 */
interface k {
  data: unknown
}

interface BattleTagProps extends k {
  data: BattleTagI
}

export default function BattleTag({ data }: BattleTagProps) {
  const { name, tag } = data

  return (
    <NameTag subtitle={tag} textAlign="center">
      <Link color="brandSecondary" href={`/player/${encodeURIComponent(tag)}`}>
        <span className={styles.title}>{name}</span>
      </Link>
    </NameTag>
  )
}
