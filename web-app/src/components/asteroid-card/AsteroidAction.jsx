import { useContext } from 'react'
import { QueueContext } from '../../context/queue'
import styles from './AsteroidCard.module.css'

export default function AsteroidAction({ asteroid }) {
  const { items, dispatch } = useContext(QueueContext)
  const selected = items.some(item => item.id === asteroid.id)

  function toggle() {
    if (selected) {
      dispatch({ type: 'remove', id: asteroid.id })
    } else {
      dispatch({ type: 'add', item: asteroid })
    }
  }

  return (
    <div className={styles.action}>
      <strong>{asteroid.dangerous ? 'Потенциально опасен' : 'Не опасен'}</strong>
      <button aria-pressed={selected} onClick={toggle}>
        {selected ? 'Убрать из списка' : 'На уничтожение'}
      </button>
    </div>
  )
}
