import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div>
        <strong>ARMAGEDDON</strong>
        <p>Сближения астероидов с Землёй</p>
      </div>
      <nav>
        <span aria-current="page">Астероиды</span>
        <span>Уничтожение</span>
      </nav>
    </header>
  )
}
