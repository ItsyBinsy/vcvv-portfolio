import { useState, useRef } from 'react';
import { MdLightMode, MdDarkMode } from 'react-icons/md';
import { RiFacebookLine, RiLinkedinLine, RiRobot2Line } from 'react-icons/ri';
import { SiGmail } from 'react-icons/si';
import { LuGithub } from "react-icons/lu";
import { useDarkMode } from '../context/DarkModeContext';

const FloatingNav = ({ onChatToggle }) => {
  const [activeIcon, setActiveIcon] = useState(null);
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const touchTimerRef = useRef(null);
  const navContainerRef = useRef(null);

  const navItems = [
    { id: 'email', icon: SiGmail, link: 'https://mail.google.com/mail/?view=cm&to=vincecvviana@gmail.com', label: 'Email' },
    { id: 'github', icon: LuGithub, link: 'https://github.com/ItsyBinsy', label: 'GitHub' },
    { id: 'linkedin', icon: RiLinkedinLine, link: 'https://www.linkedin.com/in/vincecvv/', label: 'LinkedIn' },
  ];

  // Handle touch interactions on mobile with auto-dismiss
  const handleTouchStart = (index) => {
    setActiveIcon(index);

    // Clear existing timer
    if (touchTimerRef.current) {
      clearTimeout(touchTimerRef.current);
    }

    // Auto-dismiss after 1.5 seconds
    touchTimerRef.current = setTimeout(() => {
      setActiveIcon(null);
    }, 1500);
  };

  // Track finger movement across navbar on mobile
  const handleTouchMove = (e) => {
    if (!navContainerRef.current) return;

    // Get touch position
    const touch = e.touches[0];
    const containerRect = navContainerRef.current.getBoundingClientRect();

    // Find which icon is under the finger
    const icons = navContainerRef.current.querySelectorAll('a, button');
    let foundIndex = null;

    icons.forEach((icon, index) => {
      const iconRect = icon.getBoundingClientRect();
      if (
        touch.clientX >= iconRect.left &&
        touch.clientX <= iconRect.right &&
        touch.clientY >= iconRect.top &&
        touch.clientY <= iconRect.bottom
      ) {
        foundIndex = index;
      }
    });

    // Update active icon if finger is over one
    if (foundIndex !== null) {
      setActiveIcon(foundIndex);

      // Clear existing timer
      if (touchTimerRef.current) {
        clearTimeout(touchTimerRef.current);
      }
    }
  };

  // Clear active state when touch ends
  const handleTouchEnd = () => {
    // Auto-dismiss after 1 second
    touchTimerRef.current = setTimeout(() => {
      setActiveIcon(null);
    }, 1000);
  };

  // SLIME PHYSICS! Stretchy, playful, satisfying blob morphing
  const getBlobStyle = () => {
    if (activeIcon === null) {
      // Resting slime state - slightly wobbly circle
      return {
        borderRadius: '52% 48% 51% 49% / 48% 52% 48% 52%',
        transform: 'scale(1)',
      };
    }

    const totalIcons = navItems.length + 1;
    const position = activeIcon / totalIcons; // 0 to 1

    // SLIME STRETCHING - very exaggerated, playful deformation!
    let borderRadius;
    let transform = 'scale(1)';

    if (position <= 0.25) {
      // Far left - EXTREME stretch left, right side gets SQUISHED
      borderRadius = '75% 25% 25% 75% / 60% 40% 60% 40%';
      transform = 'scale(1.08) translateX(-3px) rotate(-1deg)';
    } else if (position <= 0.5) {
      // Center-left - asymmetric bulge with slime wobble
      borderRadius = '58% 42% 45% 55% / 55% 45% 52% 48%';
      transform = 'scale(1.06) translateY(-1px)';
    } else if (position <= 0.75) {
      // Center-right - opposite wobble
      borderRadius = '42% 58% 55% 45% / 45% 55% 48% 52%';
      transform = 'scale(1.06) translateY(-1px)';
    } else {
      // Far right - EXTREME stretch right, left side gets SQUISHED
      borderRadius = '25% 75% 75% 25% / 40% 60% 40% 60%';
      transform = 'scale(1.08) translateX(3px) rotate(1deg)';
    }

    return { borderRadius, transform };
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      {/* Minimalistic Container with Liquid Morphing */}
      <div
        className={`relative bg-white dark:bg-[#1C1C1E] p-2 border-2 border-gray-200 dark:border-gray-700 transition-all duration-700 ease-out${activeIcon === null ? ' blob-idle' : ''}`}
        style={{
          ...getBlobStyle(),
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.1)'
        }}
      >
        {/* Navigation Items */}
        <div
          ref={navContainerRef}
          className="relative flex items-center gap-1"
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const distance = activeIcon !== null ? Math.abs(activeIcon - index) : 3;
            const isFar = distance > 1;

            return (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveIcon(index)}
                onMouseLeave={() => setActiveIcon(null)}
                onTouchStart={() => handleTouchStart(index)}
                className="relative w-11 h-11 rounded-full flex items-center justify-center text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-all duration-500 group"
                style={{
                  transform: activeIcon === index
                    ? 'translateY(-3px) scale(1.15)'
                    : isFar
                    ? `scale(0.9) translateY(${distance * 1.5}px)`
                    : 'scale(1)',
                  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <Icon className="text-lg transition-all duration-300" />
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-semibold whitespace-nowrap opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 shadow-md">
                  {item.label}
                </span>
              </a>
            );
          })}

          {/* Divider */}
          <div
            className="w-px h-6 bg-gray-300 dark:bg-gray-800 mx-1 transition-all duration-500"
            style={{
              opacity: activeIcon !== null ? 0.2 : 0.5,
              transform: activeIcon !== null ? 'scaleY(0.7)' : 'scaleY(1)',
            }}
          />

          {/* AI Chatbot Toggle */}
          <button
            onClick={onChatToggle}
            onMouseEnter={() => setActiveIcon(navItems.length)}
            onMouseLeave={() => setActiveIcon(null)}
            onTouchStart={() => handleTouchStart(navItems.length)}
            className="relative w-11 h-11 rounded-full flex items-center justify-center text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-all duration-500 group"
            style={{
              transform: activeIcon === navItems.length
                ? 'translateY(-3px) scale(1.15)'
                : 'scale(1)',
              transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <RiRobot2Line className="text-xl" />
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-semibold whitespace-nowrap opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 shadow-md">
              Ask AI
            </span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            onMouseEnter={() => setActiveIcon(navItems.length + 1)}
            onMouseLeave={() => setActiveIcon(null)}
            onTouchStart={() => handleTouchStart(navItems.length + 1)}
            className="relative w-11 h-11 rounded-full flex items-center justify-center text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-all duration-500 group"
            style={{
              transform: activeIcon === navItems.length + 1
                ? 'translateY(-3px) scale(1.15) rotate(15deg)'
                : 'scale(1) rotate(0deg)',
              transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <div className="relative w-5 h-5">
              <MdLightMode
                className={`absolute inset-0 text-lg transition-all duration-500 ${
                  isDarkMode ? 'rotate-180 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <MdDarkMode
                className={`absolute inset-0 text-lg transition-all duration-500 ${
                  isDarkMode ? 'rotate-0 scale-100 opacity-100' : 'rotate-180 scale-0 opacity-0'
                }`}
              />
            </div>
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-semibold whitespace-nowrap opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 shadow-md">
              {isDarkMode ? 'Light mode' : 'Dark mode'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FloatingNav;
