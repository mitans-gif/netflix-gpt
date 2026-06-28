import React, { useRef } from 'react'
import Header from "./Header"
import { useState } from 'react';
import {Validateform} from '../utils/Validateform';
import { auth } from '../utils/firebase';
import { createUserWithEmailAndPassword } from "firebase/auth";
  import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { updateProfile } from "firebase/auth";
import { useDispatch } from 'react-redux';
import { addUser, removeUser } from "../utils/userSlice";
const Login = () => {
  const name=useRef(null);
  const email=useRef(null);
  const password=useRef(null);
  const dispatch=useDispatch();
  const [isSignInForm,setisSignInForm]=useState(true);
  const [errorMessage,seterrorMessage]=useState(null);
  const navigate=useNavigate();
  const handleButtonClick=()=>{
    const message=Validateform(email.current.value,password.current.value);
    seterrorMessage(message);

    if(message) return;
    if(!isSignInForm){
      createUserWithEmailAndPassword(auth,email.current.value,password.current.value)
        .then((userCredential) => {
          // Signed up 
          const user = userCredential.user;
          updateProfile(user, {
              displayName: name.current.value, photoURL: "https://example.com/jane-q-user/profile.jpg"
            }).then(() => {
                       const {uid,email,displayName}=auth.currentUser;
                       dispatch(addUser({uid:uid,email:email,displayName:displayName}));
              navigate("/browse");
            }).catch((error) => {
              seterrorMessage(error);
            });

           
          console.log(user);
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          seterrorMessage(errorCode+""+errorMessage);
          // ..
        });
    }else{
      signInWithEmailAndPassword(auth, email.current.value,password.current.value)
        .then((userCredential) => {
          // Signed in 
          const user = userCredential.user;
            navigate("/browse");
          console.log(user);
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          seterrorMessage(errorCode+""+errorMessage);
    });
    }
  }
  const toggleSignInForm=()=>{
    setisSignInForm(!isSignInForm);
  }
  return (
    <div>
      <Header />
      <div className='absolute'><img src="https://assets.nflxext.com/ffe/siteui/vlv3/81b52f88-dc76-488d-a939-0cf13a260a6e/web/IN-en-20260622-TRIFECTA-perspective_d39d60ef-cb5a-4793-9546-0a8d9a87948e_large.jpg" 
      alt='logo'/></div>
     
       <form onSubmit={(e)=>{
        e.preventDefault()
       }} className='p-12 bg-black absolute w-3/12 my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80'>
        <h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Sign In" : "Sign up"}</h1>
         {!isSignInForm && <input ref={name} type="text" placeholder='Full Name' className='p-2 my-4 w-full bg-gray-700' />}
          <input ref={email} type="text" placeholder='Email Address' className='p-2 my-4 w-full bg-gray-700' />
         
          <input ref={password} type="password" placeholder='Password' className='p-2 my-4 w-full bg-gray-700' />
          <p className='text-red-500'>{errorMessage}</p>
          <button onClick={()=>{
            handleButtonClick();
          }} className='p-4 my-6 bg-red-700 w-full'>{isSignInForm ? "Sign In" : "Sign up"}</button>
          <p onClick={toggleSignInForm} className='py-4 cursor-pointer'>{isSignInForm ? "New to Netflix?Sign Up Now" : "Already registered?Sign In Now"}</p>
       </form>
    </div>
   
  )
}

export default Login;