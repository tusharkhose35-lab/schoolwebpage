import React from 'react'

const Contacts = () => {
  return (
    <div style={{textAlign:"center"}}>
        <h1> Contact Us</h1>
         <div style={{
        padding: "40px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <div className='card' style={{ backgroundColor: "pink", height: "180px", width: "330px" ,borderRadius:"10px",border:"2px solid black"}}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Address</h2>
          <p>near BUs Stand,infront of shivaji chouk,murud...</p>
        </div>

        <div className='card' style={{ backgroundColor: "pink", height: "180px", width: "330px" ,borderRadius:"10px",border:"2px solid black"}}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Contact Number</h2>
          <p>+123456677...</p>
        </div>

        <div className='card' style={{ backgroundColor: "pink", height: "180px", width: "330px",borderRadius:"10px",border:"2px solid black" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Email Address</h2>
          <p>tus@45gmail.com</p>
        </div>
        <div className='card' style={{ backgroundColor: "pink", height: "180px", width: "330px",borderRadius:"10px",border:"2px solid black" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Website</h2>
          <p>http:wwww.com</p>
        </div>
      </div>
      
    </div>
  )
}

export default Contacts
