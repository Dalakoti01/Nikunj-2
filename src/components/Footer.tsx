import React from 'react';
import { MapPinIcon, PhoneIcon, MailIcon, InstagramIcon, FacebookIcon, LinkedinIcon } from 'lucide-react';
export const Footer = () => {
  return <footer className="w-full bg-[#003366] text-[#F8F6F0]">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-[#D4AF37] font-serif text-2xl tracking-wider mb-6">
              LUXE ESTATES
            </h3>
            <p className="text-[#F8F6F0]/70 mb-6">
              Redefining luxury real estate in Pune with an unmatched portfolio
              of premium properties and personalized service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                <LinkedinIcon size={20} />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-[#F8F6F0] text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                  Our Properties
                </a>
              </li>
              <li>
                <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                  Blog & Insights
                </a>
              </li>
              <li>
                <a href="#" className="text-[#F8F6F0]/70 hover:text-[#D4AF37]">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h4 className="text-[#F8F6F0] text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPinIcon size={20} className="text-[#D4AF37] mr-3 mt-1 flex-shrink-0" />
                <span className="text-[#F8F6F0]/70">
                  Level 8, Signature Tower, Koregaon Park, Pune, Maharashtra
                  411001
                </span>
              </li>
              <li className="flex items-center">
                <PhoneIcon size={20} className="text-[#D4AF37] mr-3 flex-shrink-0" />
                <span className="text-[#F8F6F0]/70">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <MailIcon size={20} className="text-[#D4AF37] mr-3 flex-shrink-0" />
                <span className="text-[#F8F6F0]/70">
                  inquiries@luxeestates.in
                </span>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h4 className="text-[#F8F6F0] text-lg mb-6">Stay Informed</h4>
            <p className="text-[#F8F6F0]/70 mb-4">
              Subscribe to receive exclusive property alerts and market
              insights.
            </p>
            <form className="flex">
              <input type="email" placeholder="Your Email" className="px-4 py-2 w-full bg-[#F8F6F0]/10 text-[#F8F6F0] outline-none focus:bg-[#F8F6F0]/20" />
              <button type="submit" className="bg-[#D4AF37] text-[#003366] px-4 hover:bg-[#F8F6F0]">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-[#F8F6F0]/10 text-center text-[#F8F6F0]/60 text-sm">
          <p>
            © 2023 Luxe Estates. All rights reserved. | RERA Registration:
            MAHA12345678
          </p>
        </div>
      </div>
    </footer>;
};