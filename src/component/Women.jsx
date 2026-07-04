import React from 'react'
import women from '../data/women'

const Women = () => {
  return (
    <div className="women-page">
      <h1>Women's Collection</h1>
      {women.map((item) => (
        <div key={item.id} className="women-item">
          <img
            src={item.img}
            alt={item.name}
            width={220}
            height={220}
            style={{ objectFit: 'cover', marginBottom: '0.75rem', borderRadius: '0.75rem' }}
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/220x220?text=No+Image&bg=cccccc&fg=000000'
            }}
          />
          <h3>{item.name}</h3>
          <p>{item.item}</p>
          <p className="item-price">Price: ${item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default Women