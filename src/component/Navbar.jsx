import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Navbar({ darkMode, toggleDarkMode }) {
  const [activeSection, setActiveSection] = useState('Home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Projects', link: '#projects' },
    { name: 'Contact', link: '#contact' },
  ];

  const lightColors = {
    navBg: 'bg-gradient-to-br from-orange-200',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-orange-600',
    textHover: 'text-orange-600',
    indicator: 'from-orange-500 to-amber-500',
    button: 'from-orange-500 to-amber-500',
  };

  const darkColors = {
    navBg: 'bg-gradient-to-br from-gray-900',
    textPrimary: 'text-white',
    textSecondary: 'text-orange-400',
    textHover: 'text-orange-300',
    indicator: 'from-orange-500 to-amber-500',
    button: 'from-orange-500 to-amber-500',
  };

  const colors = darkMode ? darkColors : lightColors;

  const handleNavSection = (itemName) => {
    setActiveSection(itemName.toLowerCase());
    setIsMenuOpen(false);
  };

  return (
    <div className="flex justify-center w-full fixed z-50 mt-4">
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`flex items-center justify-center ${colors.navBg} backdrop-blur-lg rounded-2xl px-4 lg:px-8 py-2 shadow-lg`}
      >
        <div className="flex items-center justify-between w-full space-x-6 lg:space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => handleNavSection(item.name)}
              className={`cursor-pointer ${
                activeSection === item.name.toLowerCase()
                  ? colors.textSecondary
                  : colors.textPrimary
              }`}
            >
              {item.name}
            </a>
          ))}

          <button
            onClick={toggleDarkMode}
            className={`px-3 py-1 rounded-lg bg-gradient-to-r ${colors.button}`}
          >
            Toggle
          </button>
        </div>
      </motion.nav>
    </div>
  );
}

export default Navbar;
