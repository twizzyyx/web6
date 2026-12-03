import { useContext } from 'react'
import { QueueContext } from '../../context/queue'
import { Link, NavLink } from 'react-router-dom'
import styles from './Header.module.css'

export default function Header({ day, queue }) {
  const { items } = useContext(QueueContext)

  return (
    <header className={styles.header}>
      <div>
        <strong>ARMAGEDDON</strong>
        <p>Сближения астероидов с Землёй</p>
      </div>
      <nav>
        <Link to={'/day/' + day} aria-current={queue ? undefined : 'page'}>Астероиды</Link>
        <NavLink to="/queue" state={{ day }}>Уничтожение ({items.length})</NavLink>
      </nav>
    </header>
  )
}
