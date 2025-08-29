import React from 'react'
import {Outlet} from 'react-router-dom'

function Products() {
  return (
    <div>
        <center>Products</center>
        <Outlet/>
    </div>
  )
}

export default Products