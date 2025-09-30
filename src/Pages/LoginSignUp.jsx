import React, {  useContext, useState } from 'react'
import './CSS/LoginsignUp.css'
import { useNavigate } from 'react-router-dom';
import { Shopcontext } from '../Context/Shopcontext';
// import Navbar from '../Components/Navbar/Navbar'



const LoginSignUp = () => {

  const {fetchCartDataFromBackend} = useContext(Shopcontext);
  

  const navigate = useNavigate();
  // const [loggedInUser , setLoggedInUser ] = useState("");
  const [state, setState] = useState("signup")
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      console.log(data);
       if (response.ok) {
        alert("Login successful!");
        // setLoggedInUser(data.username); 
        // console.log(loggedInUser)
        
        localStorage.setItem("username", data.user.username);
        localStorage.setItem("email", data.user.email);
        localStorage.setItem("state", state);
        setState("Logout");
        navigate('/');
        window.location.href = '/'; 
        await fetchCartDataFromBackend();
        
        window.location.href = '/'; 
        //  window.location.href = '/cart'; 
        
       }
       
      console.log("Login response:", data);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const signup = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });
      const data = await response.json();
      if (response.ok) {
        alert("Signup successful!"); // ✅ Show success message
        // Optionally clear form or redirect
        localStorage.setItem("username", username);
        setUsername("");
        setEmail("");
        setPassword("");
        setState("login"); // switch to login screen if needed
      } else {
        alert("Signup failed: " + data.message);
      }
      console.log("Signup response:", data);
    } catch (error) {
      console.error("Signup error:", error);
    }
  };
  return (
    <div className='loginSignup'>
       {/* {loggedInUser && <Navbar username={loggedInUser} />} */}
      <div className="login-signupContainer">
        <h1>{state}</h1>
        <div className="input-loginSignUp">
          {state === "signup" ? <input type="text" onChange={(e) => setUsername(e.target.value)} value={username} placeholder='Your name' /> : <></>}
          <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder='Your email id' />
          <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} placeholder='password' />
        </div>
        <button onClick={state === "login" ? () => { login() } : () => { signup() }}>
          Continue
        </button>
        <div className="login-signupalreadyAccount">
          {state === "login"
            ? (<p>create an account? <span onClick={() => {
              console.log("clicked")
              setState("signup")
            }}> Signup Here</span></p>)
            : <p>Already have an account? <span onClick={() => { setState("login") }}> Login Here</span></p>}
        </div>
        <div className="loginSignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, i agree to the terms of use and private policy</p>
        </div>
      </div>


    </div>
  )
}

export default LoginSignUp