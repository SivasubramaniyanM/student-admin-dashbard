import React, { use } from 'react';
import './Login.css'; // Import the CSS file
import { useState } from 'react';
import img1 from '../assets/download.jpg'


function Sign() {
   const [username, setUsername] = useState("");
   const[password,setPassword]=useState("");
   async function HandleSubmit(e){
    e.preventDefault();
    const response = await fetch('http://localhost:4000/register',{
      method:'Post',
      headers:{
        'Content-Type':'application/json',
      },
      body:JSON.stringify({username,password})
    })
    if(response.ok){
      alert("register Successfull")
    }
   }
  
  return (
    <div className='log'>
    <div className="login-container">
      <div className="img-container">
        <img src={img1} alt="Login Illustration" />
      </div>
      <div className="form-container">
        <h3>Register</h3>
        <input type="text" placeholder="Username" className="input-field"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        />
        <input type="password" placeholder="Password" className="input-field" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />
        <div className="remember-me">
          <input type="checkbox" id="remember" />
          <label htmlFor="remember">Remember me</label>
        </div>
        <button className="submit-button" onClick={HandleSubmit}>Submit</button>
      </div>
    </div>
    </div>
  );
}

export default Sign;