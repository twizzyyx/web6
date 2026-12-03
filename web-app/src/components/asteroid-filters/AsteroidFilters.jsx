import styles from './AsteroidFilters.module.css'

export default function AsteroidFilters({ onlyDangerous, setOnlyDangerous, lunar, setLunar }) {
  return (
    <div className={styles.filters}>
      <label>
        <input type="checkbox" checked={onlyDangerous}
          onChange={event => setOnlyDangerous(event.target.checked)} />
        Только потенциально опасные
      </label>
      <div>
        Расстояние в{' '}
        <button aria-pressed={!lunar} onClick={() => setLunar(false)}>километрах</button>
        {' / '}
        <button aria-pressed={lunar} onClick={() => setLunar(true)}>дистанциях до Луны</button>
      </div>
    </div>
  )
}
