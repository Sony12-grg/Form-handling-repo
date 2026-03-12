import React from 'react'
import { NavLink } from 'react-router-dom'
export default function Notfound() {
  return (
    <div className="bg-black text-white py-10 px-5 text-lg ">
        <h1 className='my-5'>404 - Page Not Found</h1>
        <NavLink to='/'>Go Home</NavLink>
    </div>
  )
}
