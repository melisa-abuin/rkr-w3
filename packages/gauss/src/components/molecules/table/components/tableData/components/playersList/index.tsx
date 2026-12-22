import styles from './index.module.css'

interface PlayersListProps {
  data: string
}

export default function PlayersList({ data }: PlayersListProps) {
  const members = data.replace(/#\d+/g, '')
  return <div className={styles.players}>{members}</div>
}
