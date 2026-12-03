import AsteroidCard from '../asteroid-card/AsteroidCard'
import styles from './AsteroidsList.module.css'

export default function AsteroidsList({ items, lunar, selected, onToggle }) {
  if (!items.length) return <p>В списке нет астероидов.</p>

  return (
    <section className={styles.list} aria-label="Список астероидов">
      {items.map(item => (
        <AsteroidCard key={item.id} asteroid={item} lunar={lunar}
          selected={selected.some(saved => saved.id === item.id)}
          onToggle={() => onToggle(item)} />
      ))}
    </section>
  )
}
