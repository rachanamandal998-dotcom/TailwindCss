import React, { useEffect, useState } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';
import Navbar from "../src/component/Navbar";
import { Routes, Route } from 'react-router-dom';
import DrinkItems from './component/DrinkItems';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <div
      className={
        darkMode
          ? 'bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
          : 'bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
      }
    >
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />

      <Routes>
        <Route path="/drink" element={<DrinkItems />} />
      </Routes>
    </div>
  );
}

export default App;
