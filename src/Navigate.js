import React from 'react'
import './Nav.css';
import image from "./images/junk.jpg";
import { Link, Route, Routes } from 'react-router-dom';
import Login from './Login';
import Reg from './Reg';
import Fooditem from './Fooditem';
import Quiz from './Quiz';
import Diseases from './Diseases';
import Doctors from './Doctors';
import Disadvantages from './Disadvantages';
import Homepage from './Homepage';
import About from './About';
import { Book, BookAIcon,  CircleX, HeartCrack,  House, Soup, Stethoscope, User,  UserCheck } from 'lucide-react';
function Navigate() {
  return (
    <div>
    <nav class="navbar">
    <img src={image}  alt=""/>
    <div class="logo">JunkFood Awareness</div>
    <ul class="nav-links">
      <li><Link to="/Homepage"><House size={15} color='red'/>Home</Link></li>
      <li><Link to="/Fooditem"><Soup  size={15} color='red'/>Fooditem</Link></li>
      <li><Link to="/Disadvantages"><CircleX size={15} color='red'/>Defects</Link></li>
      <li><Link to="/Doctors"><Stethoscope size={15} color='red'/>Doctors</Link></li>
      <li><Link to="/Diseases"><HeartCrack size={15} color='red'/> Diseases</Link></li>
      <li><Link to="/Quiz"><Book size={15} color='red'/>Quiz</Link></li>
      <li><Link to="/Login"><User size={15} color='red'/>Login</Link></li>
      <li><Link to="/Reg"><UserCheck size={15} color='red'/>Register</Link></li>
      <li><Link to="/About"><BookAIcon size={15} color='red'/>About</Link></li>

    </ul>
    <div class="ham">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </nav>
  <Routes>
          <Route path="/Homepage" element={<Homepage />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Reg" element={<Reg />} />
          <Route path="/Fooditem" element={<Fooditem />} />
          <Route path="/Quiz" element={<Quiz />} />
          <Route path="/Diseases" element={<Diseases />} />
          <Route path="/Doctors" element={<Doctors />} />  
          <Route path="/Disadvantages" element={<Disadvantages />} />  
          <Route path="/About" element={<About />} />  
   </Routes>
    </div>
  )
}

export default Navigate;
