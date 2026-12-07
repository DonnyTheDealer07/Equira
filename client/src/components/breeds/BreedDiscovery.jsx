const shortcuts = [
  ['Pony', 'Ponies'], ['Draught horse', 'Draught horses'], ['Light horse', 'Light horses'], ['Warmblood', 'Warmbloods'],
]

export function BreedDiscovery({ directory }) {
  const { query, resolved, update } = directory
  const options = resolved?.facets.types
  return <div className="directory-discovery" role="group" aria-label="Discovery shortcuts">
    <button type="button" aria-pressed={!query.type.length} onClick={() => update({ type: [] })}>All breeds</button>
    {shortcuts.filter(([value]) => !options || options.some(option => option.value === value)).map(([value, label]) => {
      const active = query.type.includes(value)
      return <button type="button" key={value} aria-pressed={active}
        onClick={() => directory.toggle('type', value)}>{label}</button>
    })}
  </div>
}
