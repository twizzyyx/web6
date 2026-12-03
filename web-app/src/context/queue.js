import { createContext } from 'react'

export const QueueContext = createContext(null)

export function queueReducer(state, action) {
  switch (action.type) {
    case 'add':
      if (state.some(item => item.id === action.item.id)) return state
      return [...state, action.item]
    case 'remove':
      return state.filter(item => item.id !== action.id)
    case 'clear':
      return []
    default:
      return state
  }
}
