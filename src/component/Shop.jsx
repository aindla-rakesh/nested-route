import React from 'react'
import { Outlet ,Link} from 'react-router-dom'

const Shop = () => {
  return (
    <div className="shop-page">
      <div className="shop-hero">
        <h1>Shop</h1>
        <p>Browse the latest collections for men and women.</p>
        <nav>
          <Link to="men">Men</Link> | <Link to="women">Women</Link>
        </nav>
      </div>
      <Outlet />
    </div>
  )
}

export default Shop