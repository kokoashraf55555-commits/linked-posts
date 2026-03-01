import { Button } from '@heroui/react'
import React, { useContext, useEffect, useState } from 'react'
import { CounterContext } from '../Context/CounterContext'
import PostCard from '../Companets/PostCard'
import { getAllPostsApi } from '../Services/PostServices.'
import LoadingScreen from '../Companets/LoadingScreen'
import CreatePost from '../Companets/CreatePost'
import { useQueries, useQuery } from '@tanstack/react-query'


export default  function FeedPage() {
const{data ,isLoading,isFetching,isError} = useQuery({
  queryKey:['posts'],
  queryFn: getAllPostsApi
  
})
console.log(data?.data.posts);
  /*  const [posts, setPosts] = useState([])
 async function getAllPosts(){
    const response = await  getAllPostsApi()
 setPosts(response.posts)
}
useEffect( ()=>{
 getAllPosts()
},[])
*/ 

  return <>
 {/* <div className="w-4/6 mx-auto ">
  <CreatePost callBack={getAllPosts}/>
  {posts.length ==0 ?  <LoadingScreen/> :
   posts.map((post)=> <PostCard commentLimit={1} post={post}
    key={post.id} callBack={getAllPosts}/>)}
  

</div>*/}
<div className="text-center text-2xl">
  <h1>isLoading :{""+isLoading}</h1>
  <h1>isFetching :{""+isFetching}</h1>
  <h1>isError :{""+isError}</h1>
</div>

 <div className="w-4/6 mx-auto ">
  <CreatePost />
  {isLoading ?  <LoadingScreen/> :
   data?.data.posts.map((post)=> <PostCard commentLimit={1} post={post}
    key={post.id} />)}
</div>
  </>
  
 

}
