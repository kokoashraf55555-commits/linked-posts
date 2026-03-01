import React, { useContext, useState } from 'react'

import PostHeader from './Card/PostHeader'
import PostBody from './Card/PostBody'
import PostFooter from './Card/PostFooter'
import Comment from './Comment'
import { button, Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from '@heroui/react'
import { createCommentApi } from '../Services/commentService'
import { AuthContext } from '../Context/AuthContext'
import DropDownActions from './DropDownActions'
import { getPostCommentsApi } from '../Services/PostServices.'


export default function PostCard({post,commentLimit,callBack}) {
const {userData} = useContext(AuthContext)  
  const [commentContent, setCommentContent] = useState('')
  const [lodding, setLodding] = useState(false)
  const [comments, setComments] = useState(post.comments)
if (!post || !post.user){

}


  async function  createComment(e){
e.preventDefault();
setLodding(true) 
const response = await createCommentApi(commentContent,post.id)
if(response.message){
// await callBack()
setCommentContent('')
setComments(response.comments)
}
setLodding(false)
}




async function getPostComments(){
  const res = await getPostCommentsApi(post.id)
setComments(res.comments)
}
 return <>

  <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
    <div className="w-full h-16 flex items-center  justify-between  ">
    
    <PostHeader photo={post.user.photo} name={post.user.name} date={post.createdAt}/>

{userData._id === post.user._id &&

<>

 <DropDownActions/>

</>
}


    </div>
<PostBody body={post.body} image={post.image}/>
<form onSubmit={createComment} className='flex gap-2 my-2' >
  <Input value={commentContent} onChange={(e)=>setCommentContent(e.target.value)} variant='bordered' placeholder='comment.....'/>
  <Button color='primary' isLoading={lodding} type='submit' disabled={commentContent.length<2}>Add Comment</Button>
</form>
 <PostFooter postId={post.id} commentsNum={comments.length}/>
  {comments.length >0 &&
   comments.slice(0,commentLimit).map((comment)=> <Comment callBack={getPostComments} comment={comment} postUserId={post.user._id}  key={comment._id} />)}
  </div>

  </>
}
