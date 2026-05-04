import React, { useEffect, useState } from 'react'
import 'aos/dist/aos.css'
import AOS from 'aos'
import Navbar from "../src/component/Navbar"

function App() {
  const [darkMode, setDarkMode]= useState(false)

  useEffect(()=>{
    AOS.init({
      duration:1000,
      once:false,
      offset :100
    })
    document.documentElement.classList.add('dark');
  },[]);

  const toggleDarkMode =()=>{
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark');
  };
  return (
    <div 
    className={
      darkMode ? 'bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
      :'bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
    }>
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode}/>
    </div>
  )
}

export default App