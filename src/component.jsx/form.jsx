import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Postlist } from "../store.jsx/post-list-store";
const Createpost = () => {
 

const {add} = useContext(Postlist);
  const navigate = useNavigate();
const [form, setform] = useState({
  title: "",
  body: "",
  reactions: 0,
userId: 0,
})

const onhandle =(e)=>{
const {name, value} = e.target;

setform({...form, 
  [name]: name === 'reactions' || name === "userId" ? Number(value): value

})

}
const handleSubmit = async (e)=>
{
e.preventDefault();
 const response =  await fetch('https://dummyjson.com/posts/add', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(
      {
      title: form.title,
      body: form.body,
      userId: form.userId,   // correct key
    }
  )
})

    const data = await response.json();

    add({
      id: data.id,
      title: data.title,
      body: data.body,
      userId: data.userId,
      reactions: {
        likes: typeof data.reactions === "number" ? data.reactions : data.reactions?.likes ?? 0,
        dislikes: typeof data.reactions === "object" ? data.reactions?.dislikes ?? 0 : 0,
      },
    });
   setform({ title: "", body: "", reactions: 0, userId: 0 });
    navigate("/"); // redirect back to home
  

}






return (
    <form  method = "Post" className="design-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">Title</label>
        <input type="text" name="title" 
        value={form.title}
        className="form-control" id="title" placeholder="Enter the title" onChange={onhandle}/>
      </div>

      <div className="mb-3">
        <label htmlFor="summary" className="form-label">Summary</label>
        <input type="text" name= "body" 
         value={form.body}
        className="form-control" id="summary" placeholder="Tell us more about it" onChange={onhandle}/>
      </div>

      <div className="mb-3">
        <label htmlFor="reaction" className="form-label">Reaction</label>
        <input type="number" name="reactions" 
          value={form.reactions}
        className="form-control" id="reaction" placeholder="Number of reactions" onChange={onhandle}/>
      </div>

      <div className="mb-3">
        <label htmlFor="user-id" className="form-label">User ID</label>
        <input type="number" name = "userId" 
          value={form.userId}
        className="form-control" id="user-id" onChange={onhandle}/>
      </div>

      <button type="submit" className="btn btn-primary" >Post</button>
    </form>
  );


}
  

  



  

export default Createpost;
