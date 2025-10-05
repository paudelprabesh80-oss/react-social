import { useContext,useEffect } from "react";
import Post from "./post";
import { Postlist } from "../store.jsx/post-list-store";
import Welcome from "./welcomemessage";


import { useLoaderData } from "react-router-dom";

const Postinformation = ()=>
{
   const {postlist, addposts} = useContext(Postlist);
  
const loaderdata = useLoaderData();

useEffect(()=>
{
 if (postlist.length === 0) {
      addposts(loaderdata);
    }

},[loaderdata, addposts, postlist.length])

 if ( postlist.length === 0) return <Welcome />
  return (
    <>
 

    { postlist.map(post=>(

       < Post key = {post.id} post = {post}/>
    ))}
   
   </>  
  )
}
    export const Postloader = () => {
    

      return  fetch('https://dummyjson.com/posts' )
    .then(res => res.json())
    .then(data => 
      data.posts.map((p, index) => ({
  id: p.id ?? index,
  title: p.title,
  body: p.body,
  userId: p.userId,
 reactions: {
  likes: typeof p.reactions === "number" ? p.reactions : 0, // API gives a number
  dislikes: 0, // No dislikes in API, default to 0
},

     
}))
      )

}

export default Postinformation;