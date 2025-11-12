import React from 'react'
import UserContext from './UserContext.js'

const UserContextProvider = ({ children }) => {
    const [user, setUser] = React.useState(null)
    return (
        // we are sending data as an object {user, setUser} in provider so that all its children gets access to this data
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider