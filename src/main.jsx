import {  StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import App from './route/App.jsx'
import Createpost from './component.jsx/form.jsx'

import Postinformation from './component.jsx/posting.jsx'
import { Postloader } from './component.jsx/posting.jsx'
import Postlistthing from './store.jsx/post-list-store.jsx'

const router = createBrowserRouter([
  {
    path: "/", 
    element: <App/>,
  
  children: [
  

  {path: "/", element: <Postinformation/>, loader: Postloader},
  {path: "/create-post", element: <Createpost/>}
  ],
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
<Postlistthing>
    <RouterProvider router={router}/>
</Postlistthing>
  </StrictMode>,
)
