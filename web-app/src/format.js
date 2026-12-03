export function formatDistance(km, lunar) {
  if (lunar) {
    const moons = (km / 384400).toLocaleString('ru-RU', { maximumFractionDigits: 3 })
    return moons + ' ЛД'
  }
  return Math.round(km).toLocaleString('ru-RU') + ' км'
}

export function formatDate(date) {
  return date.split('-').reverse().join('.')
}
