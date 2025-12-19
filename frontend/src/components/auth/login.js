import React, { useState } from 'react';
import './Login.css'; // Import the CSS file
import { useNavigate, Link } from 'react-router-dom';
import img1 from '../assets/download.jpg';
import { MdWavingHand } from "react-icons/md";

function Login({ onLogin }) {
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [redirect, setRedirect] = useState(false);
   const navigate = useNavigate();

   async function HandleSubmit(e) {
      e.preventDefault();
      const response = await fetch('http://localhost:4000/login', {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
         onLogin(); // Call onLogin to update login state in App.js
         navigate('/'); // Redirect to the content page
      } else {
         alert("Invalid username or password");
      }
   }

   return (
      <div className='log'>
         <div className="login-container">
            <div className="img-container">
               <img src={img1} alt="Login Illustration" />
            </div>
            <div className="form-container">
               <h2>Welcome Back <MdWavingHand className='icon' /> </h2>
               <input 
                  type="text" 
                  placeholder="Username" 
                  className="input-field"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
               />
               <input 
                  type="password" 
                  placeholder="Password" 
                  className="input-field" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
               />
               <div className="remember-me">
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember">Remember me</label>
               </div>
               <button className="submit-button" onClick={HandleSubmit}>Submit</button>
               <Link to='/sign'>Register</Link>
            </div>
         </div>
      </div>
   );
}

export default Login;
