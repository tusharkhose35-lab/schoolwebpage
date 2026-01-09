import React from 'react'

const About = () => {
  return (
    <div style={{textAlign:"center"}}>
       <h1 style={{backgroundImage:'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmIn71hP-6oMcZZevml0TOJAO49vDiU1_rBA&s")',height:"300px"}}>About Us</h1>
       <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonanti.</p>
        
          <p>Separated they live</p>
          <p>Bookmarksgrove right at the coast</p>
          <p>large language ocean</p>
        
      
   
    <div style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <div className='card2' style={{ backgroundColor: "Pink", height: "220px", width: "270px" ,borderRadius:"10px",border:"2px solid black" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Safety First</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px",borderRadius:"10px" ,border:"2px solid black" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Certified Teachers</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px",borderRadius:"10px",border:"2px solid black"  }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Regular Classes</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>
        </div>
        </div>
   

  )
}

export default About
