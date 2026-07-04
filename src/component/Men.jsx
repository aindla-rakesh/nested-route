import React, { useMemo, useState } from 'react'
import mens from '../data/men'

const Men = () => {
  const [query, setQuery] = useState('')

  const filteredMens = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return mens
    return mens.filter((item) => {
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.item.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [query])

  return (
    <main className="men-page">
      <div className="men-header">
        <div>
          <h1>Men's Products</h1>
          <p>Search and browse our men’s collection in a vertical list.</p>
        </div>
        <div className="lookup-box">
          <label htmlFor="men-search">Lookup products</label>
          <input
            id="men-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or type"
          />
        </div>
      </div>

      <div className="men-list">
        {filteredMens.length === 0 ? (
          <div className="men-empty">No products match your search.</div>
        ) : (
          filteredMens.map((item) => (
            <article key={item.id} className="men-item">
              <img
                className="men-item-image"
                src={item.img}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/200x200?text=No+Image&bg=cccccc&fg=000000'
                }}
              />
              <div className="men-item-body">
                <h3>{item.name}</h3>
                <p className="item-label">{item.item}</p>
                <p className="item-price">${item.price}</p>
              </div>
            </article>
          ))
        )}
      </div>
    </main>
  )
}

export default Men