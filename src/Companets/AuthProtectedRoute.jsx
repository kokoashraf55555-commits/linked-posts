import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';

export default function AuthProtectedRoute({children}) {
 //const [isLogIn, setIsLogIn]= useState(localStorage.getItem('token')!= null)
 const {isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
 console.log(isLoggedIn);
 
    return  !isLoggedIn? children : <Navigate to={'/'}/>

}
