import { Button, Input, Select, SelectItem } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { signUp } from '../Services/AuthServices';
import { span } from 'framer-motion/client';
import { Link, useNavigate } from 'react-router-dom';
import { schema } from '../assets/Schema/RegisterSchema';

export default function Register() {

const [loding, setLoding] = useState(false)
const [apiError, setApiError] = useState(null)

    let {handleSubmit,register,formState:{errors, touchedFields}} = useForm({
        defaultValues:{
            name:'',
            email:'',
            password:'',
            rePassword:'',
            dateOfBirth:'',
            gender:''
        },resolver:zodResolver(schema),
        mode:'onBlur', 
        reValidateMode:'onBlur'

    })


   const navigate =useNavigate()

  async  function sendData(userData) {
    setLoding(true)
     const res =await signUp(userData)
     setLoding(false)
  
    if(res.message == 'success'){
    navigate('/login')
    }else{
        setApiError(res.error)
    }
    }
  return <>
  <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md">
     <h1 className='text-2xl text-center mb-4'>Register Now</h1>
  <form onSubmit={handleSubmit(sendData)} className='flex flex-col gap-4'> 
<Input label="Name" isInvalid={Boolean(errors.name &&touchedFields.name)} errorMessage={errors.name?.message}
 type="text" {...register('name',{required:'name is required'})}variant='bordered' />


<Input label="Email" isInvalid={Boolean(errors.email &&touchedFields.email)} errorMessage={errors.email?.message}
 type="email" {...register('email')} variant='bordered' />


<Input label="password" isInvalid={Boolean(errors.password &&touchedFields.password)} errorMessage={errors.password?.message}
 type="password" {...register('password')} variant='bordered' />


<Input label="rePassword" type="password" isInvalid={Boolean(errors.rePassword &&touchedFields.rePassword)} errorMessage={errors.rePassword?.message} 
{...register('rePassword')} variant='bordered' />


<div className="flex gap-2">
    <Input label="DateOfBirth"isInvalid={Boolean(errors.dateOfBirth &&touchedFields.dateOfBirth)} errorMessage={errors.dateOfBirth?.message} type="date"  {...register('dateOfBirth')} variant='bordered' />
 <Select  label="Select your gender" isInvalid={Boolean(errors.gender&&touchedFields.gender)} errorMessage={errors.gender?.message} variant='bordered' {...register('gender')}>
         
          <SelectItem key={'male'}>Male</SelectItem>
          <SelectItem key={'female'}>Female</SelectItem>
        
      </Select>
</div>
 <Button isLoading={loding} disabled={loding} type='submit'>Register</Button>
     <div>Already have account? please, <Link className="text-blue-700" to={'/login'}>Login</Link></div>
     {apiError && <span className='text-center text-red-500'>{apiError}</span> }
  </form>
  </div>
 
  
  
  
  
  
  
  </>
    
  
}
