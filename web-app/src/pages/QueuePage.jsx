import { useContext } from 'react'
import { QueueContext } from '../context/queue'
import AsteroidsList from '../components/asteroids-list/AsteroidsList'

export default function QueuePage({ lunar }) {
  const { items, dispatch } = useContext(QueueContext)

  return (
    <>
      <h1 className="page-title">На уничтожение</h1>
      {items.length > 0 && (
        <div className="toolbar notice">
          <span>Выбрано объектов — {items.length}</span>
          <button onClick={() => dispatch({ type: 'clear' })}>Очистить список</button>
        </div>
      )}
      <AsteroidsList items={items} lunar={lunar} />
    </>
  )
}
