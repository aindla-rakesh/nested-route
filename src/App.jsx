import React from 'react'
import Home from './component/Home'
import About from './component/About'
import Product from './component/Product'
import Navbar from './component/Navbar'
import Shop from './component/Shop'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Men from './component/Men'
import Women from './component/Women'

const App = () => {
 const router = createBrowserRouter([
  { path: '/', element: <div><Navbar /> <Home /></div> },
  { path: '/about', element: <div><Navbar /> <About /></div> },
  { path: '/products', element: <div><Navbar /> <Product /></div> },
  { path: '/Shop', element: <div><Navbar /> <Shop/></div>, children: [
      { path: 'men', element: <Men /> },
      { path: 'men/:productId', element: <Men /> },
      { path: 'women', element: <Women /> }
    ] }
 ])

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App