import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./application/Navbar";
import Mid from "./application/Mid";
import Footer from "./application/Footer";
import About from "./application/About";

import Classes from "./application/Classes";
import Courses from "./application/Courses";
import Contacts from "./application/Contacts";

const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
    
   
    <Routes>
     
      <Route path="/" element={<Mid />} />
     
      <Route path="/about" element={<About/>}/>
      <Route path="/classes" element={<Classes/>}/>
       <Route path="/courses" element={<Courses/>}/>
       <Route path="/contacts" element={<Contacts/>}/>
    </Routes>
     <Footer/>
    </BrowserRouter>

 
  );
};

export default App;

