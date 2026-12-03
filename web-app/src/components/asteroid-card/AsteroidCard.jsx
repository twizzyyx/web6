import AsteroidData from './AsteroidData'
import AsteroidAction from './AsteroidAction'
import styles from './AsteroidCard.module.css'

export default function AsteroidCard({ name, date, distance, size, dangerous }) {
  return (
    <article className={dangerous ? styles.card + ' ' + styles.danger : styles.card}>
      <div className={styles.sky} aria-hidden="true">
        <img className={styles.dino} src="/dino.svg" alt="" />
        <img className={size < 100 ? styles.rock + ' ' + styles.small : styles.rock} src="/asteroid.svg" alt="" />
      </div>
      <AsteroidData name={name} date={date} distance={distance} size={size} />
      <AsteroidAction dangerous={dangerous} />
    </article>
  )
}
