import React, { useEffect, useState } from 'react'
import { get } from 'react-hook-form';
import { useParams } from 'react-router-dom'
import { getSinglPostApi } from '../Services/PostServices.';
import PostCard from '../Companets/PostCard';
import LoadingScreen from '../Companets/LoadingScreen';

export default function PostDetails() {
 let {id} = useParams()
 console.log(id);
const [post, setPost] = useState(null)

 async function getPost() {
const response= await getSinglPostApi(id)
if(response.message){
setPost(response.post)
}
 }

 useEffect(()=>{
  getPost()
 },[])
  return <>
<div className="w-4/6 mx-auto">
{post ?  <PostCard post={post} commentLimit={post.comments.length} callBack={getPost} /> :<LoadingScreen/>}
</div>
  </>
   
  
}
