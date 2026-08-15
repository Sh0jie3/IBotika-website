import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu = () => {
    setIsMenuOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      {/* NAVIGATION BAR */}
      <div className="flex h-[70px] w-full items-center justify-between rounded-[10px] p-5 mt-[30px]">
        {/* Logo */}
        <div className="relative h-6 w-[90px] overflow-hidden">
          <img
            className="absolute left-0 top-0 h-6 w-[90px]"
            src="/src/assets/245bb9b7ce4f98c29abc8ad1b13b1a03a146e577.png"
            alt="Logo"
          />
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={openMenu}
          className="lg:hidden text-3xl text-[#011632] p-2"
        >
          ☰
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-[52px]">
          <div className="flex items-start gap-[38px]">
            <a href="#" className="font-Work_sans text-[18px] font-normal text-[#011632] hover:font-bold transition-all">
              Home
            </a>
            <a href="#" className="font-Work_sans text-[18px] font-normal text-[#011632] hover:font-bold transition-all">
              Services
            </a>
            <a href="#" className="font-Work_sans text-[18px] font-normal text-[#011632] hover:font-bold transition-all">
              About
            </a>
            <a href="#" className="font-Work_sans text-[18px] font-normal text-[#011632] hover:font-bold transition-all">
              Pricing
            </a>
            <a href="#" className="font-Work_sans text-[18px] font-normal text-[#011632] hover:font-bold transition-all">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Overlay - Fades in/out */}
      <div 
        onClick={closeMenu}
        className={`fixed inset-0 bg-black z-[100] transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-70' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Sidebar Menu - Slides in/out */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white shadow-2xl z-[110] overflow-y-auto transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6">
          <button onClick={closeMenu} className="text-3xl text-[#011632] hover:text-red-500 transition-colors">
            ✕
          </button>
        </div>

        {/* Mobile Menu Links */}
        <nav className="flex flex-col gap-6 px-8 mt-4">
          <a
            href="#"
            className="font-Work_sans text-[20px] font-normal text-[#011632] py-3 border-b border-gray-200 hover:text-blue-500 transition-colors"
            onClick={closeMenu}
          >
            Home
          </a>
          <a
            href="#"
            className="font-Work_sans text-[20px] font-normal text-[#011632] py-3 border-b border-gray-200 hover:text-blue-500 transition-colors"
            onClick={closeMenu}
          >
            Services
          </a>
          <a
            href="#"
            className="font-Work_sans text-[20px] font-normal text-[#011632] py-3 border-b border-gray-200 hover:text-blue-500 transition-colors"
            onClick={closeMenu}
          >
            About
          </a>
          <a
            href="#"
            className="font-Work_sans text-[20px] font-normal text-[#011632] py-3 border-b border-gray-200 hover:text-blue-500 transition-colors"
            onClick={closeMenu}
          >
            Pricing
          </a>
          <a
            href="#"
            className="font-Work_sans text-[20px] font-normal text-[#011632] py-3 border-b border-gray-200 hover:text-blue-500 transition-colors"
            onClick={closeMenu}
          >
            Contact
          </a>
        </nav>
      </div>
    </>
  );
}