import React, { useState, useEffect } from "react";
import logo from "../assets/Frame 4.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Effect to handle navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
   
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

 
  const closeMenu = () => setIsMenuOpen(false);

  const navClassName = `
    w-full fixed top-0 left-0 z-50 transition-all duration-300
    ${scrolled ? "bg-black/80 backdrop-blur-md shadow-lg" : "bg-transparent"}
  `;

  return (
    <>
      <nav className={navClassName}>
        <div className="max-w-[1200px] mx-auto h-[80px] flex items-center justify-between px-4">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </a>

          {/* Desktop Menu Links */}
          <div className="hidden md:flex items-center space-x-8 text-white font-medium">
            <a href="#packages" className="hover:text-green-400 transition">Packages</a>
            <a href="#programs" className="hover:text-green-400 transition">Our Programs</a>
            <a href="#about" className="hover:text-green-400 transition">About Us</a>
            <a href="#blogs" className="hover:text-green-400 transition">Blogs</a>
            <a href="#contact" className= "text-white px-4 py-2 rounded-full bg-[linear-gradient(91.87deg,#00C5C5_0%,#009F26_100%)] shadow-[0px_0px_25px_-5px_rgba(21,219,68,0.5)] ">
              Contact Us
            </a>
          </div>

          {/* Hamburger Button - Only for mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
              aria-label="Open menu"
            >
              {/* Using a single hamburger icon, the close icon is now inside the panel */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

  
      <div
        className={`
          md:hidden fixed inset-0 z-50 transition-opacity duration-300
          ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
      >
       
        <div
          className="absolute inset-0 bg-black/60"
          onClick={closeMenu}
        ></div>

       
        <div
          className={`
            absolute top-0 right-0 h-full w-4/5 max-w-sm bg-gray-900 shadow-xl
            transform transition-transform duration-300 ease-in-out
            ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <div className="p-8 flex flex-col items-start space-y-8">
            {/* Close Button inside the panel */}
            <button
              onClick={closeMenu}
              className="self-end text-white mb-4"
              aria-label="Close menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Mobile Menu Links */}
            <a href="#packages" className="text-white text-xl hover:text-green-400 transition" onClick={closeMenu}>Packages</a>
            <a href="#programs" className="text-white text-xl hover:text-green-400 transition" onClick={closeMenu}>Our Programs</a>
            <a href="#about" className="text-white text-xl hover:text-green-400 transition" onClick={closeMenu}>About Us</a>
            <a href="#blogs" className="text-white text-xl hover:text-green-400 transition" onClick={closeMenu}>Blogs</a>
            <a href="#contact" className=" text-white w-full text-center px-4 py-3 rounded-full hover:bg-green-600 transition text-lg mt-4 bg-[linear-gradient(91.87deg,#00C5C5_0%,#009F26_100%)] 
            shadow-[0px_0px_25px_-5px_rgba(21,219,68,0.5)]
            hover:opacity-90" onClick={closeMenu}>
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}