import React, { useContext, useState } from 'react'
import {Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem,  Button} from "@heroui/react";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CounterContext } from '../Context/CounterContext';
import { AuthContext } from '../Context/AuthContext';


export default function Navbar() {
  //const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('token')!=null)
  const {isLoggedIn, setIsLoggedIn, setUserData} = useContext(AuthContext)
  const Navigate = useNavigate()
 let {counter}= useContext(CounterContext)
 function logOut (){
  localStorage.removeItem('token')
  setIsLoggedIn(null)
 Navigate('/login')
setUserData(null)
 }
 
 return <>
 <HeroNavbar>
      <NavbarBrand>
        
        <p className="font-bold text-inherit"><Link to={"/"}>Linked Posts {counter}</Link></p>
      </NavbarBrand>

      <NavbarContent justify="end">
        {isLoggedIn? <> <NavbarItem className='cursor-pointer' onClick={logOut}>Log out </NavbarItem>
          <NavbarItem >
         <NavLink to={'profile'}>profile</NavLink>
        </NavbarItem>
        
           <NavbarItem >
         <NavLink to={'/'}>feedPage</NavLink>
        </NavbarItem>
        </>:
       <>
            <NavbarItem >
         <NavLink to={'register'}>Sign UP</NavLink>
        </NavbarItem>
       
         <NavbarItem >
         <NavLink to={'login'}>Sign In</NavLink>
        </NavbarItem>
       </>
}
    
       
          
      </NavbarContent>
    </HeroNavbar>
  </>

  
}
