import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';

export default function ProtectedRoute({children}) {
 //const [isLogIn, setIsLogIn]= useState(localStorage.getItem('token')!= null)
 const { setIsLoggedIn} = useContext(AuthContext)
 console.log(setIsLoggedIn);
 
    return  setIsLoggedIn? children : <Navigate to={'/login'}/>

}
