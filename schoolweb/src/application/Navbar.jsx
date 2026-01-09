
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar=()=>{
const navigate =useNavigate();
    

  return (
  <div >
      <nav style={{
backdropfilter: "blur(5px)",background: "linear-gradient(90deg, #12d8fa, #a6ffcb)",
color: "black", height:"70px", width:"100%"}}>
            
           <marquee behavior="scroll" direction="left">
             <h1 style={{color:"rgb(245, 66, 81)",fontSize:"40px",marginTop:"-10px"}}>Rajiv Ghandi Public school,pune</h1>
           </marquee>

           
       <ul style={{display:"flex", height:"40px", width:"50px",gap:"30px",paddingLeft:"800px",marginTop:"-25px",cursor:"pointer",}}>
        <li onClick={()=>navigate("/about")}>About</li>
        <li onClick={()=>navigate("/classes")}>Classes</li>
        <li onClick={()=>navigate("/courses")} >Courses</li>
        <li onClick={()=>navigate("/contacts")}>Contacts</li>
        
       
       </ul>
      
          
            </nav>
              </div>
  )
}

export default Navbar;

