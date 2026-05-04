import React, { useState } from 'react'
import { animate, motion } from 'framer-motion'

function Navbar({ darkMode, toggleDarkMode }) {
  const [activeSection, setActiveSection] = useState('Home');
  const [isSetMenuOpen, setIsSetMenuOpen] = useState(false);



  const navItems = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#home' },
    { name: 'Projects', link: 'Projects' },
    { name: 'Contact', link: '#contact' },
  ];
  const lightColors = {
    navBg: 'bg-linear-to-br from-orange-200',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-orange-600',
    textHover: 'text-orange-600',
    indicator: 'from-orange-500 to-amer',
    button: 'form-orange-500 to-amber-500',
  }
  const DarkColors = {
    navBg: 'bg-linear-to-br from-orange-200',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-orange-400',
    textHover: 'text-orange-400',
    indicator: 'from-orange-500 to-amer',
    button: 'form-orange-500 to-amber-500',
  };
  const colors = darMode ? DarkColors : lightColors;

  const handleNavSection = (itemName) => {
    setActiveSection(itemName.tolowerCase());
    setIsMenuOpen(false);
  };
  return (
    <div className='flex justify-center w-full fixed z-50 mt-4'>
      <Motion.nav
        initail={{ y: -100 }}
        animate = {{y:0}}
        transtion = {{ duration:0.5}}
        className={`flex item-center justify-center ${colors.navBg}
        backdrop-blur-lg rounded-2xl px-4 lg:px-8 py-2 shadow-lg`}>
          <div className="flex item-center justity-between w-full space-x-6 lg:space-x-8">

          </div>

      </Motion.nav>
    </div>
  )
}

export default Navbar