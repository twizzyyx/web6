import { useEffect, useState } from 'react'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import AsteroidFilters from './components/asteroid-filters/AsteroidFilters'
import AsteroidsList from './components/asteroids-list/AsteroidsList'
import './App.css'

export default function App() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState(false)
  const [onlyDangerous, setOnlyDangerous] = useState(false)
  const [lunar, setLunar] = useState(false)
  const [selected, setSelected] = useState([])
  const [queue, setQueue] = useState(false)

  useEffect(() => {
    fetch('/asteroids.json')
      .then(response => {
        if (!response.ok) throw new Error('Ошибка загрузки')
        return response.json()
      })
      .then(setItems)
      .catch(() => setError(true))
  }, [])

  function toggle(item) {
    if (selected.some(saved => saved.id === item.id)) {
      setSelected(selected.filter(saved => saved.id !== item.id))
    } else {
      setSelected([...selected, item])
    }
  }

  const list = queue ? selected : items
  const visible = list?.filter(item => !onlyDangerous || item.dangerous)

  return (
    <>
      <Header queue={queue} setQueue={setQueue} count={selected.length} />
      <main>
        <h1 className="page-title">{queue ? 'На уничтожение' : 'Ближайшие сближения'}</h1>
        <p className="notice">Тестовые данные</p>
        <AsteroidFilters onlyDangerous={onlyDangerous} setOnlyDangerous={setOnlyDangerous}
          lunar={lunar} setLunar={setLunar} />
        {error ? <p role="alert">Не удалось загрузить список.</p> :
          visible ? <AsteroidsList items={visible} lunar={lunar} selected={selected} onToggle={toggle} /> :
          <p>Загрузка…</p>}
      </main>
      <Footer />
    </>
  )
}
