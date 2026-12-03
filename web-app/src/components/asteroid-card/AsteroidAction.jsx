import styles from './AsteroidCard.module.css'

export default function AsteroidAction({ dangerous }) {
  return (
    <div className={styles.action}>
      <strong>{dangerous ? 'Потенциально опасен' : 'Не опасен'}</strong>
      <button disabled>На уничтожение</button>
    </div>
  )
}
