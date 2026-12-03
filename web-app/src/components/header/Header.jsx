import styles from './Header.module.css'

export default function Header({ queue, setQueue, count }) {
  return (
    <header className={styles.header}>
      <div>
        <strong>ARMAGEDDON</strong>
        <p>Сближения астероидов с Землёй</p>
      </div>
      <nav>
        <button aria-current={!queue ? "page" : undefined} onClick={() => setQueue(false)}>Астероиды</button>
        <button aria-current={queue ? "page" : undefined} onClick={() => setQueue(true)}>Уничтожение ({count})</button>
      </nav>
    </header>
  )
}
