import React from 'react'
import { auth } from '../utils/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser} from '../utils/userSlice';
import { LOGO, User_Avtar } from '../utils/Constant';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(store =>store.user);
  const handelSignOut = ()=>{
    signOut(auth).then(() => {
      
  // Sign-out successful.
}).catch((error) => {
  navigate("/error")

  // An error happened.
});

  };

   useEffect(()=>{
    //eventListener
     const unsubscribe = onAuthStateChanged(auth, (user) => {
  if (user) {

    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const {uid,email,displayName , photoURL} = user;

    dispatch
    (addUser({
      uid: uid,
       email: email, 
       displayName: displayName,
      photoURL: User_Avtar,
    }
  ));
  navigate("/browse")
  

  } else {
    // User is signed out
    // ...
    dispatch(removeUser());
    navigate("/")
  
  }
});
return () => unsubscribe();
    },[])

  return (

<div className="absolute w-screen px-8 py-2 bg-linear-to-b from-black z-10 flex justify-between">       
   <img className='w-44' 
        src={LOGO} 
        alt="logo" />
      { user && (
         <div className='flex p -2'>
          <img  className = " w-12 h-12" alt="usericon" src= {user.photoURL} />
          <button onClick= {handelSignOut} className='font-bold text-white'>(Sign Out)</button>
        </div>
      )}  
    </div>
  )
}

export default Header
