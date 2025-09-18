import React, { useState } from "react";

export default function LoginForm() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="container">
     <div className="form-container">
       <div className="form-toggle">
         <button className={isLogin ? 'active' : ""} onClick={ ()=> setIsLogin(true)}>Log In</button>
         <button className={!isLogin ? 'active' : ""} onClick={ () => setIsLogin(false)}>Sign Up</button>
       </div>
       {isLogin ?<>
         <div className="form">
           <form>
              <input type="email" placeholder="example@gmail.com" required></input>
              <input type="password" placeholder="*******" required></input>
              <div className="forgot"><a href="#">Forgot password</a></div>
               <button type="submit">Log In</button>
            </form>    
            <p>Not a member? <a href="#" onClick={ () => setIsLogin(false)}>Resgister</a></p>
         </div>
       </> : <>
        <div className="form">
           <form>
              <input type="text" placeholder="Email/phone " required></input>
              <input type="number" min="18" max="60" placeholder="Age" required></input>
              <input type="password" placeholder="password" required></input>
              <button type="submit">Sign Up</button>
            </form> 
         </div>
       </>}
     </div>

    
    </div>
  )
}


