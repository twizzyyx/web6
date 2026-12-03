import { useState } from 'react'
import { HashRouter, Link, Navigate, Route, Routes, useLocation, useMatch } from 'react-router-dom'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import AsteroidFilters from './components/asteroid-filters/AsteroidFilters'
import AsteroidsPage from './pages/AsteroidsPage'
import QueuePage from './pages/QueuePage'
import './App.css'

const today = new Date().toISOString().slice(0, 10)

function Catalog() {
  const match = useMatch('/day/:day/:id?')
  const queue = useMatch('/queue')
  const location = useLocation()
  const day = match?.params.day || location.state?.day || today
  const [onlyDangerous, setOnlyDangerous] = useState(false)
  const [lunar, setLunar] = useState(false)
  const [selected, setSelected] = useState([])

  function toggle(item) {
    if (selected.some(saved => saved.id === item.id)) {
      setSelected(selected.filter(saved => saved.id !== item.id))
    } else {
      setSelected([...selected, item])
    }
  }

  const filters = <AsteroidFilters onlyDangerous={onlyDangerous} setOnlyDangerous={setOnlyDangerous}
    lunar={lunar} setLunar={setLunar} />

  return (
    <>
      <Header day={day} count={selected.length} queue={!!queue} />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to={'/day/' + today} replace />} />
          <Route path="/day/:day/:id?" element={
            <AsteroidsPage key={day} day={day} id={match?.params.id} today={today}
              filters={filters} onlyDangerous={onlyDangerous} lunar={lunar}
              selected={selected} onToggle={toggle} />
          } />
          <Route path="/queue" element={
            <QueuePage selected={selected} lunar={lunar} onToggle={toggle} />
          } />
          <Route path="*" element={<p>Страница не найдена. <Link to="/">К списку</Link></p>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return <HashRouter><Catalog /></HashRouter>
}
