import React, { useRef, useState } from 'react'
import Header from './Header';
import {checkValidationData} from "../utils/validate";
import { createUserWithEmailAndPassword , signInWithEmailAndPassword} from "firebase/auth";
import {auth} from "../utils/firebase"
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
const Login = () => {
  const [isSignInForm, setIsSignInForm]= useState(true);

  const [errorMessage, seterrorMessage] = useState(null);
const navigate = useNavigate();
const dispatch =useDispatch();
const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);


  const handleButtonClick = () => {
    //validate the form data 

    console.log(email.current.value);
    console.log(password.current.value);
    
    const message = checkValidationData( email.current.value, password.current.value)
    seterrorMessage(message);
    if(message) return;

    if(!isSignInForm){
      // Sign up logic
      createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    updateProfile(user, {
  displayName: name.current.value,
  photoURL: "https://example.com/jane-q-user/profile.jpg"
}).then(() => {
  const {uid,email,displayName , photoURL} = auth.currentUser;
  
      dispatch
      (addUser({
        uid: uid,
         email: email, 
         displayName: displayName,
        photoURL: photoURL}));
    
  navigate("/browse")
  // Profile updated!
  // ...
}).catch((error) => {
  seterrorMessage(error.message)
  // An error occurred
  // ...
});
    console.log(user);
    navigate("/browse")
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    seterrorMessage(error.code +"-" + error.message);
    // ..
  });
    } 
    else{
      // Sign In logic
      signInWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user);
     navigate("/browse")
    
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    seterrorMessage(error.code + "-"+ error.message)
  });

    }
    

  };

  const toggleSignInForm = () =>{
    setIsSignInForm(!isSignInForm);
  };


  return (
    <div >
      <Header />

      <div className="absolute"> 
          <img src="https://assets.nflxext.com/ffe/siteui/vlv3/4a59f124-030b-417a-9565-8362f395bdb0/web/IN-en-20260914-TRIFECTA-perspective_16ddf2ab-4945-4e79-8f84-6df3eef26875_medium.jpg" 
          alt="logo" 
          />
      </div>


        <form
        onSubmit={(e)=>
          e.preventDefault()
        }
        className="w-3/12 absolute p-12 bg-black/80 my-36 mx-auto right-0 left-0 text-white rounded-lg">    

      <h1 className='font-bold text-3xl py-4'> {isSignInForm ? "Sign In" : "Sign Up"}</h1>

            {!isSignInForm && (
         <input
         type="text" 
         placeholder=' Full Name'
         className='p-4 my-4 w-full bg-gray-700'
         />
        )} 


      <input 
      ref = {email}
      type="text" 
      placeholder='Email Address'
     className='p-4 my-4 w-full bg-gray-700'
     />

      

     <input
       ref = {password}
      type="password"
     placeholder='Password' 
     className='p-4 my-4 w-full bg-gray-700'
     />

     <p className= "text-red-500 font-bold text-lg py-2">{errorMessage}</p>
    <button className='p-4 my-6 bg-red-700 w-full rounded-lg' onClick= {handleButtonClick}>
     {isSignInForm ? "Sign In" : "Sign Up"}
      </button>
      <p className='py-4 cursor-pointer  font-bold' onClick={toggleSignInForm}> 
         {isSignInForm ? "New to Netflix? Sign Up Now" : "Already registered? Sign In Now.."}</p>
     </form>

    </div>
  )
}

export default Login
