import React from 'react'

import { useNavigate } from 'react-router-dom';

const Login11 = () => {
  const navigate=useNavigate();
  return (
    <div>
      <form action="" style={{height:"400px", width:"500px",background: "linear-gradient(90deg, #12d8fa, #a6ffcb)", color:"white",}}>

        <h1 style={{textAlign:"center"}}> Login Form</h1>

      <label style={{height:"20px", width:"10%"}} > username</label>
      <input  style={{height:"30px" , margin:"12px 20px", padding:"8px" , width:"80%", backgroundColor:"white"}} type="text" placeholder="Enter your username here" required/>
      <br/>
      <br/>

      <label style={{height:"20px", width:"10%"}}>password</label>
      <input  style={{height:"30px" , margin:"12px 20px", padding:"8px" , width:"80%", backgroundColor:"white"}} type="text" placeholder="enter your password here" required/>
      <br/>
      <br/>

      <div>
        <span style={{color:"white"}}> if you not register? register here</span><button style={{ backgroundColor:"rgb(66, 245, 72)"}} onClick={()=>navigate("/register")}>signup</button>
     
      
      </div>
    
      <br/>
     
        <button style={{height:"40px",width:"90px" ,border:"2px solid black", marginLeft:"200px", color:"black",fontSize: "18px", borderRadius: "10px",
cursor: "pointer",}}
 onClick={()=>navigate("/adduser")}>Login</button>
      


      </form>
      
    </div>
  );
};

export default Login11;

