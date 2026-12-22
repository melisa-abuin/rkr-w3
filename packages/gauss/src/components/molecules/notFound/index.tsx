import { GaussImage as Image } from '@rkr/gauss/integration'
import { GaussLink as Link } from '@rkr/gauss/integration'

import styles from './index.module.css'

export default function NotFound() {
  return (
    <div className={styles.wrapper}>
      <Image
        priority
        alt="loading-icon"
        height={96}
        sizes="96px"
        src="/rkr-icon-gray-x120.png"
        width={96}
      />
      <h1>Oops!</h1>
      <p>We can&apos;t seem to find the page you are looking for.</p>
      <br />
      <Link className={styles.link} href="/">
        Go Back Home
      </Link>
    </div>
  )
}
