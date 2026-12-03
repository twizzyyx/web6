import AsteroidsList from '../components/asteroids-list/AsteroidsList'

export default function QueuePage({ selected, lunar, onToggle }) {
  return (
    <>
      <h1 className="page-title">На уничтожение</h1>
      <p className="notice">Учебный список. После перезагрузки он очистится.</p>
      <AsteroidsList items={selected} selected={selected} lunar={lunar} onToggle={onToggle} />
    </>
  )
}
