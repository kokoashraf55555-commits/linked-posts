import React, { useContext, useState } from 'react'
import PostHeader from './Card/PostHeader'
import { AuthContext } from '../Context/AuthContext'
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from '@heroui/react'
import DropDownActions from './DropDownActions'
import { updateCommentApi } from '../Services/commentService'

export default function Comment({comment,postUserId,callBack}) {
const {userData} = useContext(AuthContext)
const [updatedValue, setUpdatedValue] = useState(comment.content)  
const [isUpdating, setIsUpdating] = useState(false)
const [loading, setLoading] = useState(false)

async function handleUpdate(e){
  e.preventDefault()
  setLoading(true)
  console.log(updatedValue);
  const res = await updateCommentApi(comment._id,updatedValue)
  if(res.message){
await callBack()
setIsUpdating(false)
  }
  setLoading(false)
}
  return <>
  <div className="p-4 bg-gray-300">
      <div className="w-full h-16 flex items-center  justify-between  ">
        <PostHeader photo={comment.commentCreator.photo}
        name={comment.commentCreator.name}
        date={comment.createdAt}
        />
     
       
      {userData._id === comment.commentCreator._id && userData._id === postUserId &&
      <DropDownActions setIsUpdating={setIsUpdating} callBack={callBack} commentId={comment._id}/> }
      </div>
      <p className=' pb-0'>{comment.content}</p>
      {isUpdating &&<form onSubmit={handleUpdate} className='flex items-center gap-2' >
        <Input variant='bordered' value={updatedValue} onChange={(e)=>setUpdatedValue(e.target.value)}/>
        <Button type='submit' isLoading={loading} color='warning'>Update</Button>
      </form>}
     </div>
  </>
}
