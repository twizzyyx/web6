export async function getAsteroids(day, signal) {
  const demo = day === 'demo'
  const url = demo ? '/asteroids.json' :
    'https://api.nasa.gov/neo/rest/v1/feed?start_date=' + day +
    '&end_date=' + day + '&api_key=DEMO_KEY'

  const response = await fetch(url, { signal })
  if (!response.ok) {
    if (response.status === 429) throw new Error('Лимит запросов NASA исчерпан. Попробуйте позже.')
    throw new Error('Не удалось получить данные.')
  }

  const data = await response.json()
  if (demo) return data.map(item => ({ ...item, demo: true }))

  const objects = data.near_earth_objects[day] || []
  return objects.map(object => {
    const approach = object.close_approach_data.find(entry => entry.close_approach_date === day)
    const diameter = object.estimated_diameter.meters
    const min = diameter.estimated_diameter_min
    const max = diameter.estimated_diameter_max
    return {
      id: object.id,
      name: object.name.replace(/^\((.*)\)$/, '$1'),
      date: day,
      distance: Number(approach.miss_distance.kilometers),
      speed: Number(approach.relative_velocity.kilometers_per_second),
      size: Math.round((min + max) / 2),
      min: Math.round(min),
      max: Math.round(max),
      dangerous: object.is_potentially_hazardous_asteroid
    }
  }).sort((a, b) => a.distance - b.distance)
}
