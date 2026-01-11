import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { login } from '../store/authSlice';


function LoginPage() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [loginn, setLoginn] = useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()


    const goNext = () => {
        dispatch(login(name, email, loginn))
        navigate("/pr")
    }


  return (
    <div>
        <h1>LoginPage</h1>
        <input onChange={(e) => setName(e.target.value)} value={name} placeholder='Введите имя' />
        <input onChange={(i) => setEmail(i.target.value)} value={email} placeholder='Введите емайл' />
        <input onChange={(a) => setLoginn(a.target.value)} value={loginn} placeholder='Введите логин' />

        <button
        onClick={goNext}
        >
        Отправить
        </button>
    </div>
  )
}

export default LoginPage