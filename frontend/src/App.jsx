import { useState,useEffect } from 'react'
import Signup from './routes/Signup'
import Homepage from './routes/Homepage'
import Login from './routes/Login'
import { Routes, Route, Navigate } from "react-router-dom"
 import {useDispatch,useSelector} from "react-redux"
 import { checkAuth } from "./store/authslice";

function App() {
       const {isAuthenticated,user} =useSelector((state)=>state.auth);

       const dispatch=useDispatch();

       useEffect(()=>{
        dispatch(checkAuth)
       },[])

  return(
  <>
         <Routes>
           <Route path="/" element={isAuthenticated?<Homepage></Homepage>:<Navigate to="/signup"></Navigate>}></Route>
           <Route path="/login" element={<Login></Login>}></Route>
           <Route path="/signup" element={<Signup></Signup>}></Route>
           
             </Routes>
    </>
    )
  
}

export default App
