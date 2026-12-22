import TextWithIcon from '@rkr/gauss/components/atoms/textWithIcon'
import { Challenges as ChallengesT } from '@rkr/gauss/interfaces/player'
import styles from './index.module.css'

interface ChallengesDataProps {
  data: ChallengesT
}

interface ChallengesProps {
  challenges: [number, number]
}

const GeneralChallenges = ({ challenges }: ChallengesProps) => {
  const [completedChallenges, totalChallenges] = challenges

  if (totalChallenges === 0) {
    return <TextWithIcon>none</TextWithIcon>
  }

  if (completedChallenges === totalChallenges) {
    return (
      <TextWithIcon colorName="teal" iconName="winner">
        {completedChallenges}/{totalChallenges}
      </TextWithIcon>
    )
  }

  if (completedChallenges >= totalChallenges * 0.75) {
    return (
      <TextWithIcon colorName="green" iconName="flame">
        {completedChallenges}/{totalChallenges}
      </TextWithIcon>
    )
  }

  if (completedChallenges >= totalChallenges * 0.5) {
    return (
      <TextWithIcon colorName="yellow">
        {completedChallenges}/{totalChallenges}
      </TextWithIcon>
    )
  }

  return (
    <TextWithIcon>
      {completedChallenges}/{totalChallenges}
    </TextWithIcon>
  )
}

export default function Challenges({ data }: ChallengesDataProps) {
  const { general, tournament } = data
  const [completedChallenges, totalChallenges] = tournament

  return (
    <div>
      <div className={styles.container}>
        <GeneralChallenges challenges={general} />
      </div>

      <p className={styles.text}>
        Tournament: {completedChallenges}/{totalChallenges}
      </p>
    </div>
  )
}
