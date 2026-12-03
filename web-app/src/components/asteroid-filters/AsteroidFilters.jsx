import styles from './AsteroidFilters.module.css'

export default function AsteroidFilters() {
  return (
    <div className={styles.filters}>
      <label><input type="checkbox" disabled /> Только потенциально опасные</label>
      <div>Расстояние в <b>километрах</b> / <u>дистанциях до Луны</u></div>
    </div>
  )
}
