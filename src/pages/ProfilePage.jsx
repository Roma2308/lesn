import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../store/authSlice'

function ProfilePage() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { userName, email, loginn } = useSelector(state => state.auth)

   
    const handleLogout = () => {
        dispatch(logout())
        navigate("/login")
    }

    return (
        <div>
            <h1>Профиль</h1>
            <h2>Имя: {userName}</h2>
            <h2>Email: {email}</h2>
            <h2>Логин: {loginn}</h2>
            <button 
                onClick={handleLogout}
            >
                Выйти
            </button>
        </div>
    )
}

export default ProfilePage
