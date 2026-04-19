import { useState } from "react";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="flex justify-between items-center px-8 py-4 
    bg-gradient-to-r from-black via-gray-900 to-black 
    backdrop-blur-md bg-opacity-80 
    sticky top-0 z-50 
    border-b border-red-500/30 shadow-lg relative">

      {/* Logo */}
      <h1 className="text-2xl font-extrabold text-red-500 tracking-wide hover:scale-110 transition">
        Rahim Bakhsh
      </h1>

      {/* Links */}
      <div className="space-x-8 text-gray-300 font-medium">
        <a href="#about" className="hover:text-red-500">About</a>
        <a href="#Skill" className="hover:text-red-500" >Skills</a>
        <a href="#Project" className="hover:text-red-500">Projects</a>
        <a href="#contact" className="hover:text-red-500">Contact</a>
      </div>

      {/* Button */}
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="hidden md:block px-5 py-2 rounded-full 
          bg-red-600 hover:bg-red-700 
          text-white font-semibold 
          shadow-md hover:shadow-red-500/50 
          transition duration-300"
        >
          Hire Me
        </button>

        {/* Dropdown */}
        {showMenu && (
          <div className="absolute right-0 mt-3 w-48 bg-black border border-red-500/30 rounded-lg shadow-lg">
            <a className="block px-4 py-2 hover:bg-red-600" href="#contact">
              Contact Me
            </a>
            <a className="block px-4 py-2 hover:bg-red-600" href="#Project">
              View Projects
            </a>
            <a className="block px-4 py-2 hover:bg-red-600" href="#Skill">
              My Skills
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}