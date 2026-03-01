import axios from "axios";
import { cache } from "react";
import { data } from "react-router-dom";

export async function signUp (userData) {
try{
    let {data} = await    axios.post('https://linked-posts.routemisr.com/users/signup',userData)
//console.log(data);
return data
}catch (err){
   // console.log(err.response.data.error);
    return err.response.data
}


}



export async function signIn (userData) {
try{
    let {data} = await    axios.post('https://linked-posts.routemisr.com/users/signin',userData)
//console.log(data);
return data
}catch (err){
   // console.log(err.response.data.error);
    return err.response.data
}



}

export async function getUserDataApi(){
try{
       const {data} =await  axios.get('https://linked-posts.routemisr.com/users/profile-data',{
        headers:{
            token:localStorage.getItem('token')
        }
    })
    console.log(data);
    return data
    
}catch(err){
    console.log(err);
    
}
}
