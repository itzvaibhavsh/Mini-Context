import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {

  return (
    <UserContextProvider>
      {/* whatever component we render inside here, goes as children and gets access to values we feeded */}
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
