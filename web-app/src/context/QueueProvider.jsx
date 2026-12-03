import { useEffect, useReducer } from 'react'
import { QueueContext, queueReducer } from './queue'

const storageKey = 'armageddon-queue'

function loadQueue() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (!Array.isArray(saved)) return []
    return saved.filter(item =>
      typeof item?.id === 'string' && typeof item.name === 'string' &&
      typeof item.date === 'string' && Number.isFinite(item.distance) &&
      Number.isFinite(item.size) && typeof item.dangerous === 'boolean'
    )
  } catch {
    return []
  }
}

export default function QueueProvider({ children }) {
  const [items, dispatch] = useReducer(queueReducer, [], loadQueue)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items))
    } catch {
      // Если хранилище недоступно, список останется в памяти до перезагрузки.
    }
  }, [items])

  return (
    <QueueContext.Provider value={{ items, dispatch }}>
      {children}
    </QueueContext.Provider>
  )
}
