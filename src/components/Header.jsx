import React, { useState, useEffect } from 'react';

const Header = () => {
    const [open, setOpen] = useState(false);
    // State to track if the user has scrolled past a certain point
    const [isScrolled, setIsScrolled] = useState(false); 

    // Function to handle scroll event
    const handleScroll = () => {
        // Set isScrolled to true if the vertical scroll position is more than 60px
        if (window.scrollY > 60) { 
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    };

    // Add and remove scroll listener on component mount/unmount
    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        
        // Cleanup the event listener when the component unmounts
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // --- Dynamic Class Definitions ---
    
    // Header background and shadow transition
    const headerClasses = isScrolled
        ? "fixed top-0 left-0 w-full bg-white shadow-md z-20 transition-all duration-300"
        : "fixed top-0 left-0 w-full bg-transparent z-20 transition-all duration-300";

    // Text color changes from white (on transparent background) to dark gray (on white background)
    const textColor = isScrolled ? "text-gray-700" : "text-white";
    
    // Hamburger icon color changes from white to black
    const hamburgerColor = isScrolled ? "bg-black" : "bg-white";


  return (
    <header className={headerClasses}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo (Dynamically colored) */}
        <div className={`text-2xl font-semibold ${textColor} transition-colors duration-300`}>
          {/* Note: The 'Banke' part remains yellow, overriding the dynamic color */}
          <span className="text-yellow-600">Banke</span>
        </div>

        
        {/* Desktop Navigation (Dynamically colored links) */}
        <nav className={`hidden md:flex space-x-8 font-medium ${textColor}`}>
          <a href="/" className="hover:text-yellow-600 transition">Home</a>
          <a href="/about" className="hover:text-yellow-600 transition">About Us</a>
          <a href="/projects" className="hover:text-yellow-600 transition">Exclusive Projects</a>
          <a href="/team" className="hover:text-yellow-600 transition">Meet Our Team</a>
          <a href="/contact" className="hover:text-yellow-600 transition">Contact Us</a>
        </nav>

        {/* Mobile Menu Button (Hamburger) */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {/* Hamburger lines use dynamic color */}
          <div className={`w-6 h-0.5 mb-1 ${hamburgerColor} transition-colors duration-300`}></div>
          <div className={`w-6 h-0.5 mb-1 ${hamburgerColor} transition-colors duration-300`}></div>
          <div className={`w-6 h-0.5 ${hamburgerColor} transition-colors duration-300`}></div>
        </button>
      </div>

      {/* Mobile Menu (Always white background for guaranteed readability) */}
      {open && (
        <nav 
          className="md:hidden bg-white px-6 pb-4 pt-2 space-y-2 text-gray-700 font-medium shadow-md"
          onClick={() => setOpen(false)} // Close menu when a link is clicked
        >
          <a href="/" className="block hover:text-yellow-600 transition">Home</a>
          <a href="/about" className="block hover:text-yellow-600 transition">About Us</a>
          <a href="/projects" className="block hover:text-yellow-600 transition">Exclusive Projects</a>
          <a href="/team" className="block hover:text-yellow-600 transition">Meet Our Team</a>
          <a href="/contact" className="block hover:text-yellow-600 transition">Contact Us</a>
        </nav>
      )}
    </header>
  )
}

export default Header