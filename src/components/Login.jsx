import React, { useState } from 'react'

 const Login = () =>
    
    {
        const [username , setusername]=useState()
        const [passowrd ,setpassword ]=useState()

         const handleLogin = (e) => {
    e.preventDefault();

    if (username === 'admin' && passowrd === '1234') {
      setLoggedIn(true);
    } else {
      alert('Invalid credentials');
    }
  };
//    if (loggedIn) {
//     return <h2>Welcome, {username}!</h2>;
//   }

  

  return (

    <>
    
    <input type="text"  value={username} placeholder="name"/>
     <input type="password"  value={passowrd} placeholder="password"/>
     <button type="submit" onClick={handleLogin}>Login</button>
     <div>Login</div>
    </>
   
  )
}

export default Login
