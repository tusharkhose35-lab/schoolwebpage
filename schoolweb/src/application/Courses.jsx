import React from 'react'

const Courses = () => {
  return (
    <div style={{textAlign:"center"}}>
        <h1 style={{backgroundImage:'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1R5O1fSfLIskpmITeQGkQVbaxT2wmbbRU6Q&s")',
        height:"400px",color:"white", paddingTop:"150px"}}>Our Courses</h1>
        <div style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <div className='card2' style={{ backgroundColor: "pink", height: "250px", width: "450px", borderRadius:"10px",border:"2px solid black" }}>
         
          <h2 style={{color:"rgb(50, 162, 168)"}}>Arts Lesson</h2>
          <h4>class Time: 9:00 to 11:00</h4>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "250px", width: "450px" ,borderRadius:"10px",border:"2px solid black" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Language Lesson</h2>
           <h4>class Time: 9:00 to 11:00</h4>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card2' style={{ backgroundColor: "pink", height: "250px", width: "450px",borderRadius:"10px",border:"2px solid black"  }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Sports Lesson</h2>
           <h4>class Time: 9:00 to 11:00</h4>
          <p>Far far away, behind the word mountains...</p>
        </div>
        </div>
      
    </div>
  )
}

export default Courses
