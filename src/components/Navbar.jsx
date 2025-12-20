import React from 'react'
import { Link } from 'react-router'
import "./Navbar.css"
import { useSelector } from 'react-redux'
function Navbar() {

    const items = useSelector((state)=>state.cart)
  return (
        <div className='fixed top-0 w-full flex justify-between h-16 p-3 z-10'>
            <span className='w-3/5  pl-4 pr-4 leading-10 font-medium'>Redux store</span>
            <div className="static right-0 top-0 w-2/5 flex justify-end leading-10">
                <Link className='navLink border border-lime-800 hover:bg-lime-800 hover:text-amber-50 hover:border-amber-50 transition-all duration-500 rounded-full pr-3 pl-3 mr-1 ml-1' to="/">Home</Link>
                <Link className='navLink  pr-3 pl-3 mr-1 ml-1' to="/cart">Cart</Link>
                <span className='cartCount pr-1 pl-1 mr-1 ml-1 font-normal'>Cart items: {items.length}</span>
            </div>
    </div>
  )
}

export default Navbar