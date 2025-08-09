import React from "react";
import logo from "../assets/logo.jpeg"; // apne assets folder ka path

export default function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Big Logo */}
        <a href="#home">
          <img
            src={logo}
            alt="WebGrow Agency Logo"
            className="h-16 w-16 md:h-20 md:w-20 object-cover rounded-full"
          />
        </a>

        {/* Navbar Links */}
        <nav className="space-x-6">
          <a href="#services" className="hover:text-sky-500">Services</a>
          <a href="#portfolio" className="hover:text-sky-500">Portfolio</a>
          <a href="#contact" className="hover:text-sky-500">Contact</a>
        </nav>
      </div>
    </header>
  );
}
