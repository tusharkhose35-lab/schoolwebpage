import React from 'react'

const Classes = () => {
  return (
    <div style={{textAlign:"center"}}>
     <h1>Our Classes</h1>
     <div style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px",borderRadius:"10px",border:"2px solid black"  }}>
          <h2  style={{color:"rgb(50, 162, 168)"}}>UkG</h2>
          <p>Far far away, behind the word mountains...</p>
           <button style={{height:"40px", width:"90px",color:"white",borderRadius:"10px",border:"2px solid black",background:"blue",fontSize:"15px"}}>Read More..</button>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px",borderRadius:"10px",border:"2px solid black"  }}>
          <h2  style={{color:"rgb(50, 162, 168)"}}>LKG</h2>
          <p>Far far away, behind the word mountains...</p>
           <button style={{height:"40px", width:"90px",color:"white",borderRadius:"10px",border:"2px solid black",background:"blue",fontSize:"15px"}}>Read More..</button>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px" ,borderRadius:"10px",border:"2px solid black"     }}>
          <h2  style={{color:"rgb(50, 162, 168)"}}>first std</h2>
          <p>Far far away, behind the word mountains...</p>
           <button style={{height:"40px", width:"90px",color:"white",borderRadius:"10px",border:"2px solid black",background:"blue",fontSize:"15px"}}>Read More..</button>
        </div>
        </div>
       

     <div style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px",borderRadius:"10px",border:"2px solid black"  }}>
          <h2  style={{color:"rgb(50, 162, 168)"}}>Second Std</h2>
          <p>Far far away, behind the word mountains...</p>
          <button style={{height:"40px", width:"90px",color:"white",borderRadius:"10px",border:"2px solid black",background:"blue",fontSize:"15px"}}>Read More..</button>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px" ,borderRadius:"10px",border:"2px solid black" }}>
          <h2  style={{color:"rgb(50, 162, 168)"}}>Third std</h2>
          <p>Far far away, behind the word mountains...</p>
           <button style={{height:"40px", width:"90px",color:"white",borderRadius:"10px",border:"2px solid black",background:"blue",fontSize:"15px",border:"2px solid black" }}>Read More..</button>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "220px", width: "270px" ,borderRadius:"10px",border:"2px solid black" }}>
          <h2  style={{color:"rgb(50, 162, 168)"}}>Fourth std</h2>
          <p>Far far away, behind the word mountains...</p>
           <button style={{height:"40px", width:"90px",color:"white",borderRadius:"10px",border:"2px solid black",background:"blue",fontSize:"15px",border:"2px solid black" }}>Read More..</button>
        </div>
        </div>
      
    </div>
  )
}

export default Classes;
