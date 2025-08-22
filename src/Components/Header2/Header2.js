import React from 'react'
import './Header2.css'
import { Link } from 'react-router-dom'

export default function Header2() {
  return (
    <div className='Header2'>
            <nav>
                <Link to={'/login'}>LogIn</Link>
                <Link to={'/signup'}>RegisterPage</Link>
            </nav>
    </div>
  )
}
