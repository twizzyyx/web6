import { formatDistance, formatDate } from '../../format'
import AsteroidData from './AsteroidData'
import AsteroidAction from './AsteroidAction'
import styles from './AsteroidCard.module.css'

export default function AsteroidCard({ asteroid, lunar, selected, onToggle }) {
  const { name, date, distance, size, dangerous } = asteroid
  return (
    <article className={dangerous ? styles.card + ' ' + styles.danger : styles.card}>
      <div className={styles.sky} aria-hidden="true">
        <img className={styles.dino} src="/dino.svg" alt="" />
        <img className={size < 100 ? styles.rock + ' ' + styles.small : styles.rock} src="/asteroid.svg" alt="" />
      </div>
      <AsteroidData name={name} date={formatDate(date)} distance={formatDistance(distance, lunar)} size={size} />
      <AsteroidAction dangerous={dangerous} selected={selected} onToggle={onToggle} />
    </article>
  )
}
