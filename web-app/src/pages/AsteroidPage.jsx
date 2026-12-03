import { Link } from 'react-router-dom'
import { formatDate, formatDistance } from '../format'
import AsteroidAction from '../components/asteroid-card/AsteroidAction'

export default function AsteroidPage({ item, day, lunar, selected, onToggle }) {
  const back = <Link to={'/day/' + day}>← К списку за эту дату</Link>
  if (!item) return <p>Астероид не найден. {back}</p>

  return (
    <article className="details">
      {back}
      <h1 className="page-title">{item.name}</h1>
      <p>{day === 'demo' ? 'Тестовые данные' : 'По данным NASA NeoWs'}</p>
      <p>Дата сближения — {formatDate(item.date)}</p>
      <p>Расстояние до Земли — {formatDistance(item.distance, lunar)}</p>
      <p>Скорость относительно Земли — {item.speed.toFixed(2)} км/с</p>
      <p>Оценка диаметра — {item.min != null ? item.min + '–' + item.max : item.size} м</p>
      <AsteroidAction dangerous={item.dangerous}
        selected={selected.some(saved => saved.id === item.id)} onToggle={() => onToggle(item)} />
    </article>
  )
}
