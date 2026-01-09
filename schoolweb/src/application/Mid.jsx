import React from 'react'

const Mid = () => {
  return (
    <div >
    
      <div style={{
        height: "700px",
        width: "100%",
        paddingTop: "80px",
        textAlign: "center",
        fontSize: "1.2rem",
        backgroundImage:'url("https://i0.wp.com/wordzz.com/wp-content/uploads/2017/04/cute_baby_colors.jpg?fit=1280%2C800&ssl=1")'
      }}>
        <h2>Learning Center For your Kids</h2>
        <p>
          This is very precious oppurunity for childrens ..so parents dont take tension about childerens basics and future
          take a admissions in our school
        </p>
        <button style={{height:"60px",width:"150px" ,border:"2px solid black",backgroundColor:"rgb(66, 245, 72)",color:"white",cursor:"pointer",borderRadius:"10px",fontSize: "18px" }}>Explore More</button>

      </div>

     
      <div style={{
        padding: "40px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <div className='card' style={{ backgroundColor: "yellow", height: "200px", width: "300px" ,borderRadius:"10px"}}>
     
          <h1 style={{textAlign:"center"}} >Learn</h1>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card' style={{ backgroundColor: "rgb(66, 245, 72)", height: "200px", width: "300px",borderRadius:"10px" }}>
          <h1  style={{textAlign:"center"}}>Play</h1>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card' style={{ backgroundColor: "rgb(245, 84, 66)", height: "200px", width: "300px",borderRadius:"10px" }}>
          <h1 style={{textAlign:"center"}} >Meal</h1>
          <p>Far far away, behind the word mountains...</p>
        </div>
        <div className='card' style={{ backgroundColor: "rgb(66, 236, 245)", height: "200px", width: "300px",borderRadius:"10px" }}>
          <h1 style={{textAlign:"center"}}>Library</h1>
          <p>Far far away, behind the word mountains...</p>
        </div>
      </div>


      <div style={{ textAlign: "center", marginTop: "10px", }}>
      
        <h1 style={{color:"rgb(66, 245, 72)"}}>What We Offer</h1>
        <p>Far far away, behind the word mountains, far from the countries Vokalia...</p>
      </div>

    
     
     
     
    
      <div style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        alignItems: "center"
        
      }}>
        <div className='card1' style={{ backgroundColor: "White", height: "190px", width: "250px" }}>
          <h2 className='typing' style={{color:"rgb(50, 162, 168)"}}>Music Class</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card1' style={{ backgroundColor: "white", height: "190px", width: "250px" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>Math Class</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card1' style={{ backgroundColor: "white", height: "190px", width: "250px" }}>
          <h2 style={{color:"rgb(50, 162, 168)",}}>English Class</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>
      </div>


      <div style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <div className='card2' style={{ backgroundColor: "white", height: "190px", width: "250px" }}>
          <h2 style={{color:"rgb(50, 162, 168)",}}>Music Class</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card2' style={{ backgroundColor: "white", height: "190px", width: "250px" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>English Class</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>

        <div className='card2' style={{ backgroundColor: "white", height: "190px", width: "250px" }}>
          <h2 style={{color:"rgb(50, 162, 168)"}}>English Class</h2>
          <p>Far far away, behind the word mountains...</p>
        </div>
        </div>
      </div>
  

   
     
  )
}

export default Mid;

