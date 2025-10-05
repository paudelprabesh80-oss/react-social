import { createContext, useReducer} from "react";
 export const Postlist = createContext({
  postlist: [],
  add: ()=>{},
  deletepost: ()=>{},

  addposts: ()=>{},
});
 const defaultvalue = [];
 

const reducerfunction = (state,action)=>{

switch (action.type) {

  case 'DELETE':
     return state.filter(post=>
    
      post.id !== action.payload
    )
   case "ADD": 

   return [  action.payload, ...state]
   

case "ADD_INITIAL_POSTS":
   
return   action.payload;


  default:
    return state
}
}





const Postlistthing =({children})=>
{
  const [postlist, dispatch] = useReducer(reducerfunction, defaultvalue)

const add = (data)=>
{
dispatch({
  type: "ADD",
  payload: data
})
}


const addposts = (posts)=>
{
dispatch({
  type: "ADD_INITIAL_POSTS",
  payload: posts,
    
  
});


};


const deletepost =(id)=>
{
dispatch({
type:"DELETE",
payload: id,
})


}
  //  const [fetching, setfetching] = useState(false)





 


return (
  
  <Postlist.Provider value={{postlist,add,deletepost,addposts}}>{children}</Postlist.Provider>
)
}

export default Postlistthing;