import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAsteroids } from '../api/asteroids'
import AsteroidPage from './AsteroidPage'
import AsteroidsList from '../components/asteroids-list/AsteroidsList'

export default function AsteroidsPage({ day, id, today, filters, onlyDangerous, ...listProps }) {
  const navigate = useNavigate()
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const demo = day === 'demo'

  useEffect(() => {
    const controller = new AbortController()
    getAsteroids(day, controller.signal)
      .then(data => {
        if (!controller.signal.aborted) setItems(data)
      })
      .catch(reason => {
        if (!controller.signal.aborted) {
          setError(reason.message.includes('Лимит') ? reason.message : 'Не удалось загрузить данные. Проверьте дату и подключение.')
        }
      })
    return () => controller.abort()
  }, [day, attempt])

  function retry() {
    setError('')
    setAttempt(attempt + 1)
  }

  if (id && items) {
    return <AsteroidPage item={items.find(item => item.id === id)} day={day} {...listProps} />
  }

  return (
    <>
      <h1 className="page-title">Сближения с Землёй</h1>
      <div className="toolbar">
        {!demo && (
          <label>Дата (UTC) <input type="date" value={day}
            onChange={event => {
              if (event.target.value) navigate('/day/' + event.target.value)
            }} /></label>
        )}
        <Link to={demo ? '/day/' + today : '/day/demo'}>
          {demo ? 'Вернуться к данным NASA' : 'Открыть тестовые данные'}
        </Link>
      </div>
      <p className="notice">
        {demo ? 'Тестовые данные' : 'Источник — NASA NeoWs. Диаметр указан приблизительно.'}
      </p>
      {error && <div role="alert"><p>{error}</p><button onClick={retry}>Повторить</button></div>}
      {!items && !error && <p role="status">Загрузка…</p>}
      {items && (
        <>
          {filters}
          <AsteroidsList items={items.filter(item => !onlyDangerous || item.dangerous)} {...listProps} />
        </>
      )}
    </>
  )
}
