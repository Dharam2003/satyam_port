import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Github, ChevronUp } from "lucide-react";
import { apiService } from "../services/api.js";

const Footer = () => {
  const [personalInfo, setPersonalInfo] = useState(null);

  useEffect(() => {
    const fetchPersonalInfo = async () => {
      try {
        const data = await apiService.getPersonalInfo();
        setPersonalInfo(data);
      } catch (err) {
        console.error('Error fetching personal info for footer:', err);
      }
    };

    fetchPersonalInfo();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#232323] text-white">
      {/* Main Footer */}
      <div className="px-6 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand & Description */}
            <div className="lg:col-span-2">
              <Link 
                to="/" 
                className="font-mono text-xl font-normal uppercase tracking-wider text-white hover:text-[#38FF62] transition-colors inline-block mb-6"
              >
                {personalInfo?.name || "Satyam Mourya"}
              </Link>
              <p className="text-white/70 leading-relaxed mb-6 max-w-md">
                Data Analyst specializing in transforming complex datasets into actionable business insights. 
                Expertise in Python, SQL, Power BI, and advanced analytics.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4">
                {personalInfo?.linkedin && (
                  <a 
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-[#38FF62] hover:border-[#38FF62] hover:text-[#232323] transition-all"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                )}
                {personalInfo?.github && (
                  <a 
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-[#38FF62] hover:border-[#38FF62] hover:text-[#232323] transition-all"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                )}
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="font-mono text-sm uppercase tracking-wider text-white mb-6">Navigation</h3>
              <nav className="space-y-3">
                <Link 
                  to="/" 
                  className="block text-white/70 hover:text-[#38FF62] transition-colors text-sm"
                >
                  Home
                </Link>
                <Link 
                  to="/projects" 
                  className="block text-white/70 hover:text-[#38FF62] transition-colors text-sm"
                >
                  Projects
                </Link>
                <Link 
                  to="/blog" 
                  className="block text-white/70 hover:text-[#38FF62] transition-colors text-sm"
                >
                  Blog
                </Link>
                <Link 
                  to="/contact" 
                  className="block text-white/70 hover:text-[#38FF62] transition-colors text-sm"
                >
                  Contact
                </Link>
              </nav>
            </div>
            
            {/* Contact Info */}
            <div>
              <h3 className="font-mono text-sm uppercase tracking-wider text-white mb-6">Contact</h3>
              {personalInfo && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#38FF62] mt-1 flex-shrink-0" />
                    <a 
                      href={`mailto:${personalInfo.email}`}
                      className="text-white/70 hover:text-[#38FF62] transition-colors text-sm break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#38FF62] mt-1 flex-shrink-0" />
                    <a 
                      href={`tel:${personalInfo.phone}`}
                      className="text-white/70 hover:text-[#38FF62] transition-colors text-sm"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#38FF62] mt-1 flex-shrink-0" />
                    <span className="text-white/70 text-sm">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-white/10 px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm text-white/70">
            <p>© {currentYear} {personalInfo?.name || "Satyam Mourya"}. All rights reserved.</p>
            <span className="hidden md:block">•</span>
            <p className="hidden md:block">Built with React & FastAPI</p>
          </div>
          
          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-white/70 hover:text-[#38FF62] transition-colors font-mono uppercase tracking-wider"
            aria-label="Back to top"
          >
            Back to Top
            <ChevronUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;