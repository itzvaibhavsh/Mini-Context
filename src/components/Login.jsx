import React, { useState } from 'react'
import { useContext } from 'react'  //this hook gives access to data
import UserContext from '../context/UserContext'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    // setUser was the data we passed from UserContextProvide.jsx , when using useContext, we need to tell it which context are we talking about, so we feeded userContext inside it here.
    const { setUser } = useContext(UserContext)
    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({ username, password })
    }
    return (
        <div>
            <h2>Login</h2>
            <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text" placeholder="username" />
            {" "}
            <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="text" placeholder="password" />
            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default Login