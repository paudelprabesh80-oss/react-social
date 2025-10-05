import 'bootstrap/dist/css/bootstrap.min.css';
import Headingthing from "../component.jsx/header";
import Footerthing from '../component.jsx/footer';
import Sidething from '../component.jsx/sidebar';
// import Createpost from './component.jsx/form';
import './App.css'
// import Postinformation from './component.jsx/posting'
import { useState } from 'react';
import Postlistthing from '../store.jsx/post-list-store';
import { Outlet } from 'react-router-dom';
function App() {
const [selectedtab, setselectedtab] = useState("Home")

  return (
  
    <div className='fullcontain'>
  <Sidething selectedtab={selectedtab} setselectedtab={setselectedtab} />
  <div className='contain'>
  <Headingthing/>





  {/* {selectedtab === "Home" ? (<Postinformation/>): ( <Createpost/>)} */}
<Outlet/>
  <Footerthing/>

</div>
  </div>

  )

}

export default App
