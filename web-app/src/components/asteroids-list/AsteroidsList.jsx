import AsteroidCard from '../asteroid-card/AsteroidCard'
import styles from './AsteroidsList.module.css'

export default function AsteroidsList() {
  return (
    <section className={styles.list} aria-label="Список астероидов">
      <AsteroidCard name="2024 AB" date="03.12.2026" distance="1 250 000 км" size={52} />
      <AsteroidCard name="2021 KT" date="03.12.2026" distance="4 800 000 км" size={320} dangerous />
      <AsteroidCard name="2019 MN" date="04.12.2026" distance="2 100 000 км" size={96} />
    </section>
  )
}
