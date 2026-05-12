//import React from 'react'
import { Link, Outlet } from 'react-router-dom'


const Products = () => {
  return (
    <div>
      <h2>este es el producto de e-commerce</h2>

      <nav>
        <Link to='male'>Males</Link>
        <Link to='female'>Females</Link>

      </nav>

      <hr />

      <Outlet />
    </div>
  )
}

export default Products
