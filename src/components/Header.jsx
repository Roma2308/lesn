import React from 'react'
import { Link } from "react-router-dom"

function Header() {
  return (
    <div>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/pr">Profile</Link>
        <Link to="/cr">Counter</Link>
    </div>
  )
}

export default Header