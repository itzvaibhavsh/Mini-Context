import React from 'react'
// we are making a  global usercontext/variable
const UserContext = React.createContext()

export default UserContext;
// //UserContext here acts as provider(will provide the data) and all components inside it(Login, Card, Data) will get the access to global usercontext/variable
// {/* <UserContext>
//     <Login />
//     <Card>
//         <Data />
//     </Card>
// </UserContext> */}