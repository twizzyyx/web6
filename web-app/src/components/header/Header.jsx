import { Link, NavLink } from 'react-router-dom'
import styles from './Header.module.css'

export default function Header({ day, count, queue }) {
  return (
    <header className={styles.header}>
      <div>
        <strong>ARMAGEDDON</strong>
        <p>Сближения астероидов с Землёй</p>
      </div>
      <nav>
        <Link to={'/day/' + day} aria-current={queue ? undefined : 'page'}>Астероиды</Link>
        <NavLink to="/queue" state={{ day }}>Уничтожение ({count})</NavLink>
      </nav>
    </header>
  )
}
