export function Loading({ cards = false }) {
  return <div role="status" className={cards ? 'card-grid loading-grid' : 'state-panel state-panel--loading'} aria-label="Loading catalog">
    {cards ? Array.from({ length: 6 }, (_, index) => <div className="skeleton" aria-hidden="true" key={index} />) : 'Loading the catalog…'}
  </div>
}

export function Problem({ error, retry }) {
  return <div className="state-panel state-panel--error" role="alert">
    <h2>We couldn’t load this page.</h2>
    {error?.message && <p>{error.message}</p>}
    {retry && <button className="button button-primary" type="button" onClick={retry}>Try again</button>}
  </div>
}

export function EmptyState({ title, description, icon, children }) {
  return <div className="state-panel">
    {icon}
    <h2>{title}</h2>
    <p>{description}</p>
    {children}
  </div>
}
