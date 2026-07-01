import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { netflixbackgorund, netflixlogo, SUPPORTED_LANGUAGES } from "../utils/constants";
import { togglingthebutton } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";

const Header=()=>{
    const dispatch=useDispatch();
    const user =useSelector(store=>store.user);
    const navigate=useNavigate();
    const showGptSearch=useSelector((store)=>store.gpt.toggleGptButton);
    const handleSignOut=()=>{
        signOut(auth).then(() => {
        }).catch((error) => {
        navigate("/error");
    });
    }
        useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth, (user) => {
            if (user) {
                const {uid,email,displayName}=user;
                dispatch(addUser({uid:uid,email:email,displayName:displayName}));
              navigate("/browse");
            } else {
                dispatch(removeUser());
                navigate("/");
            }
            });
            //unsbscribe when component unmount
            return ()=>unsubscribe();
    },[]);
    const handleGptSearchClick=()=>{
        dispatch(togglingthebutton());
    }
    const handleLanguageChange=(e)=>{
        dispatch(changeLanguage(e.target.value));
    }
    return (
        <div className="absolute px-8 py-2 bg-gradient-to-b from-black z-50 w-full flex flex-col md:flex-row justify-center md:justify-between">
          <img className='w-44 mx-auto md:mx-0' src={netflixlogo} alt="logo"/>
         {user && <div className="flex gap-2 justify-between items-center">
           {showGptSearch && ( <select className="bg-gray-900 text-white p-2 m-2" onChange={handleLanguageChange}>
                {SUPPORTED_LANGUAGES.map((language)=> <option key={language.identifier} value={language.identifier}>{language.name}</option>)}
            </select>)}
            <button 
                className="py-2 px-4 bg-purple-800 text-white mx-4 my-2 rounded-lg cursor-pointer"
                 onClick={handleGptSearchClick}
                >{showGptSearch ? "HomePage" : "GPT Search"}</button>
            <img className="md:block hidden h-8 w-8" src={netflixbackgorund} alt="usericon"/>
            <button onClick={handleSignOut} className="font-bold text-white">(Sign-Out)</button>
          </div>}
        </div>
    )
}
export default Header;