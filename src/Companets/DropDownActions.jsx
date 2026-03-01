import React, { useState } from 'react'
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Spinner } from '@heroui/react'
import { deleteCommentApi } from '../Services/commentService'

export default function DropDownActions({commentId ,callBack ,setIsUpdating}) {
 const [loding, setLoding] = useState(false)
  async function deleteComment(commentId){
    setLoding(true)
const res = await deleteCommentApi(commentId)
if(res.message){
await callBack()

}
setLoding(false)


}

 
 return <>
 { loding?<Spinner/> : <Dropdown>
      <DropdownTrigger>
 <svg className="w-16 outline-0 cursor-pointer" xmlns="http://www.w3.org/2000/svg" width={27} height={27} 
 viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" strokeWidth={2} strokeLinecap="square" 
 strokeLinejoin="round"><circle cx={12} cy={12} r={1} /><circle cx={19} cy={12} r={1} /><circle cx={5} cy={12} r={1} /></svg>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem key="edit" color='warning' onClick={()=>setIsUpdating(true)} className='text-warning'>Update</DropdownItem>
        <DropdownItem onClick={()=>deleteComment(commentId)} key="delete" className="text-danger" color="danger">
          Delete
        </DropdownItem>
      </DropdownMenu>
    </Dropdown> }
  </>
}



