import styles from './AsteroidCard.module.css'

export default function AsteroidData({ name, date, distance, size }) {
  return (
    <div className={styles.data}>
      <h2>{name}</h2>
      <dl>
        <div><dt>Дата</dt><dd>{date}</dd></div>
        <div><dt>Расстояние</dt><dd>{distance}</dd></div>
        <div><dt>Диаметр</dt><dd>{size} м</dd></div>
      </dl>
    </div>
  )
}
