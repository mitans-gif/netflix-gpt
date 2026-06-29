import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { netflixbackgorund, netflixlogo } from "../utils/constants";
const Header=()=>{
    const dispatch=useDispatch();
    const user =useSelector(store=>store.user);
    const navigate=useNavigate();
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

    return (
        <div className="absolute px-8 py-2 bg-gradient-to-b from-black z-10 w-full flex justify-between">
          <img className='w-44' src={netflixlogo} alt="logo"/>
         {user && <div className="flex gap-2 items-center">
            <img className="h-8 w-8" src={netflixbackgorund} alt="usericon"/>
            <button onClick={handleSignOut} className="font-bold text-white">(Sign-Out)</button>
          </div>}
        </div>
    )
}
export default Header;