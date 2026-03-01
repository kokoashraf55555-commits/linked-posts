import { Button, Input, Select, SelectItem } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form';
import { signIn, signUp } from '../Services/AuthServices';
import { span } from 'framer-motion/client';
import { Link, useNavigate } from 'react-router-dom';
import { schema } from '../assets/Schema/LoginSchema';
import { AuthContext } from '../Context/AuthContext';

export default function Login() {

const [loding, setLoding] = useState(false)
const [apiError, setApiError] = useState(null)
 const {isLoggedIn, setIsLoggedIn}= useContext(AuthContext)
    let {handleSubmit,register,formState:{errors, touchedFields}} = useForm({
        defaultValues:{
            email:'',
            password:'',
         
        },resolver:zodResolver(schema),
        mode:'onBlur', 
        reValidateMode:'onBlur'

    })


   const navigate =useNavigate()

  async  function sendData(userData) {
    setLoding(true)
     const res =await signIn(userData)
     setLoding(false)
  
    if(res.message == 'success'){
      localStorage.setItem('token',res.token)
       setIsLoggedIn(res.token)
    navigate('/')
    }else{
        setApiError(res.error)
    }
    }
  return <>
  <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md">
     <h1 className='text-2xl text-center mb-4'>Login Now</h1>
  <form onSubmit={handleSubmit(sendData)} className='flex flex-col gap-4'> 



<Input label="Email" isInvalid={Boolean(errors.email &&touchedFields.email)} errorMessage={errors.email?.message}
 type="email" {...register('email')} variant='bordered' />


<Input label="password" isInvalid={Boolean(errors.password &&touchedFields.password)} errorMessage={errors.password?.message}
 type="password" {...register('password')} variant='bordered' />



 <Button isLoading={loding} disabled={loding} type='submit'>Login</Button>
     <div>You Dont have account? please, <Link className="text-blue-700" to={'/register'}>Register</Link></div>
     {apiError && <span className='text-center text-red-500'>{apiError}</span> }
  </form>
  </div>
 
  
  
  
  
  
  
  </>
    
  
}
