import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import AsteroidFilters from './components/asteroid-filters/AsteroidFilters'
import AsteroidsList from './components/asteroids-list/AsteroidsList'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <h1 className="page-title">Ближайшие сближения</h1>
        <p className="notice">Пример данных</p>
        <AsteroidFilters />
        <AsteroidsList />
      </main>
      <Footer />
    </>
  )
}
