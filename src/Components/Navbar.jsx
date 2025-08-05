import { FaSearch, FaBars, FaArrowRight, FaTimes } from 'react-icons/fa';
import { useState } from 'react';
import logo from '../assets/logo.jpeg';
import ConsultationModal from './ConsultationModal';

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="w-full flex items-center justify-between px-4 sm:px-6 py-3 bg-white shadow-sm relative">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2">
          <span className="text-base sm:text-lg font-bold">Dr. Pragati Jain</span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-5 text-sm text-black font-normal">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">About Us</a>
          <a href="#" className="hover:underline">Services</a>
          <a href="#" className="hover:underline">Blog</a>
          <a href="#" className="hover:underline">Gallery</a>
          <a href="#" className="hover:underline">Contact Us</a>
          <span className="mx-2 text-gray-300">|</span>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex cursor-pointer items-center gap-2 bg-black text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-900 transition"
          >
            Book Appointment <FaArrowRight className="ml-1 text-xs" />
          </button>
        </div>

        {/* Desktop Search */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="relative w-48 lg:w-64">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black-400 shadow-sm transition placeholder-gray-400 bg-gray-50 hover:bg-white"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg pointer-events-none" />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* Mobile Search */}
          <div className="relative w-32 sm:w-40">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-8 pr-3 py-1.5 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black-400 shadow-sm transition placeholder-gray-400 bg-gray-50 hover:bg-white text-sm"
            />
            <FaSearch className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm pointer-events-none" />
          </div>
          
          <button
            onClick={toggleMobileMenu}
            className="p-2 text-gray-600 hover:text-black transition"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            {/* Mobile Navigation Links */}
            <div className="space-y-3">
              <a 
                href="#" 
                className="block py-2 text-black hover:text-gray-600 transition font-medium"
                onClick={closeMobileMenu}
              >
                Home
              </a>
              <a 
                href="#" 
                className="block py-2 text-black hover:text-gray-600 transition font-medium"
                onClick={closeMobileMenu}
              >
                About Us
              </a>
              <a 
                href="#" 
                className="block py-2 text-black hover:text-gray-600 transition font-medium"
                onClick={closeMobileMenu}
              >
                Services
              </a>
              <a 
                href="#" 
                className="block py-2 text-black hover:text-gray-600 transition font-medium"
                onClick={closeMobileMenu}
              >
                Blog
              </a>
              <a 
                href="#" 
                className="block py-2 text-black hover:text-gray-600 transition font-medium"
                onClick={closeMobileMenu}
              >
                Gallery
              </a>
              <a 
                href="#" 
                className="block py-2 text-black hover:text-gray-600 transition font-medium"
                onClick={closeMobileMenu}
              >
                Contact Us
              </a>
            </div>
            
            {/* Divider */}
            <div className="border-t border-gray-200 pt-4">
              <button 
                onClick={() => {
                  setIsModalOpen(true);
                  closeMobileMenu();
                }}
                className="w-full flex cursor-pointer items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-900 transition"
              >
                Book Appointment <FaArrowRight className="ml-1 text-xs" />
              </button>
            </div>
          </div>
        </div>
      )}
      
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Navbar; 