import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-[#F2F2F2]/90 backdrop-blur-sm border-b border-[#232323]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="font-mono text-lg font-normal text-[#232323] uppercase tracking-wider hover:opacity-70 transition-opacity"
          >
            Satyam Mourya
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-mono text-xs font-normal uppercase tracking-wider px-3 py-2 transition-opacity hover:opacity-70 ${
                  isActive(link.to) ? "text-[#232323] opacity-100" : "text-[#232323] opacity-70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Resume Download Button */}
            <button className="flex items-center gap-2 bg-[#38FF62] hover:bg-[#2AE052] text-[#232323] px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all hover:scale-105 active:scale-95">
              <Download size={14} />
              Resume
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#232323] hover:opacity-70 transition-opacity"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[#232323]/10">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`font-mono text-xs font-normal uppercase tracking-wider px-3 py-2 transition-opacity hover:opacity-70 ${
                    isActive(link.to) ? "text-[#232323] opacity-100" : "text-[#232323] opacity-70"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              
              <button className="flex items-center gap-2 bg-[#38FF62] hover:bg-[#2AE052] text-[#232323] px-4 py-3 font-mono text-xs uppercase tracking-wider transition-all w-full justify-center">
                <Download size={14} />
                Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;