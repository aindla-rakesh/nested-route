import React from 'react'
import products from '../data/Product'

const Product = () => {
  return (
    <main className="product-page">
      <h1 className="product-title">Products</h1>
      <div className="product-grid">
        {products.map((item) => (
          <article key={item.id} className="product-card">
            <div className="product-card-body">
              <h2>{item.name}</h2>
              <p className="product-item">{item.item}</p>
              <p className="product-price">Price: ${item.price}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Product