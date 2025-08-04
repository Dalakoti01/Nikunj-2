import React from 'react';
import { SearchIcon, PhoneIcon, MenuIcon } from 'lucide-react';
interface NavbarProps {
  visible: boolean;
}
export const Navbar = ({
  visible
}: NavbarProps) => {
  return <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
      <div className="bg-[#003366]/90 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-[#D4AF37] font-serif text-2xl tracking-wider">
              NIKUNJ ARORA
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-[#F8F6F0]">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Search Listings
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              About
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Contact
            </a>
            <button className="flex items-center space-x-2 border border-[#D4AF37] px-4 py-2 hover:bg-[#D4AF37] hover:text-[#003366] transition-colors">
              <PhoneIcon size={16} />
              <span>Book Viewing</span>
            </button>
          </div>
          <div className="flex md:hidden items-center space-x-4">
            <SearchIcon size={24} className="text-[#F8F6F0]" />
            <MenuIcon size={24} className="text-[#F8F6F0]" />
          </div>
        </div>
      </div>
    </nav>;
};