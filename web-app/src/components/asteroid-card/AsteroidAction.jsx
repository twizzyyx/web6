import styles from './AsteroidCard.module.css'

export default function AsteroidAction({ dangerous, selected, onToggle }) {
  return (
    <div className={styles.action}>
      <strong>{dangerous ? 'Потенциально опасен' : 'Не опасен'}</strong>
      <button aria-pressed={selected} onClick={onToggle}>
        {selected ? "Убрать из списка" : "На уничтожение"}
      </button>
    </div>
  )
}
