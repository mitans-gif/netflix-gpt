import React from 'react'
import Header from "./Header"
import { useState } from 'react';
const Login = () => {
  const [isSignInForm,setisSignInForm]=useState(true);
  const toggleSignInForm=()=>{
    setisSignInForm(!isSignInForm);
  }
  return (
    <div>
      <Header />
      <div className='absolute'><img src="https://assets.nflxext.com/ffe/siteui/vlv3/81b52f88-dc76-488d-a939-0cf13a260a6e/web/IN-en-20260622-TRIFECTA-perspective_d39d60ef-cb5a-4793-9546-0a8d9a87948e_large.jpg" 
      alt='logo'/></div>
     
       <form className='p-12 bg-black absolute w-3/12 my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80'>
        <h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Sign In" : "Sign up"}</h1>
         {!isSignInForm && <input type="text" placeholder='Full Name' className='p-2 my-4 w-full bg-gray-700' />}
          <input type="text" placeholder='Email Address' className='p-2 my-4 w-full bg-gray-700' />
         
          <input type="password" placeholder='Password' className='p-2 my-4 w-full bg-gray-700' />
          <button className='p-4 my-6 bg-red-700 w-full'>{isSignInForm ? "Sign In" : "Sign up"}</button>
          <p onClick={toggleSignInForm} className='py-4 cursor-pointer'>{isSignInForm ? "New to Netflix?Sign Up Now" : "Already registered?Sign In Now"}</p>
       </form>
    </div>
   
  )
}

export default Login;