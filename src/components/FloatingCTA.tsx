import React, { useState } from 'react';
import { PhoneIcon, XIcon } from 'lucide-react';
export const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);
  return <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? <div className="bg-white shadow-2xl rounded-lg overflow-hidden w-80 animate-fade-in">
          <div className="bg-[#003366] px-6 py-4 flex justify-between items-center">
            <h3 className="text-[#F8F6F0] text-lg">Request a Callback</h3>
            <button onClick={() => setIsOpen(false)} className="text-[#F8F6F0]/70 hover:text-[#F8F6F0]">
              <XIcon size={20} />
            </button>
          </div>
          <div className="p-6">
            <form>
              <div className="mb-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-300 focus:border-[#D4AF37] outline-none" />
              </div>
              <div className="mb-4">
                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-2 border border-gray-300 focus:border-[#D4AF37] outline-none" />
              </div>
              <div className="mb-6">
                <select className="w-full px-4 py-2 border border-gray-300 focus:border-[#D4AF37] outline-none">
                  <option value="">Preferred Time</option>
                  <option value="morning">Morning (9AM - 12PM)</option>
                  <option value="afternoon">Afternoon (12PM - 4PM)</option>
                  <option value="evening">Evening (4PM - 7PM)</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-[#D4AF37] text-[#003366] py-3 hover:bg-[#003366] hover:text-[#F8F6F0] transition-colors">
                Request Callback
              </button>
            </form>
          </div>
        </div> : <button onClick={() => setIsOpen(true)} className="bg-[#D4AF37] text-[#003366] p-4 rounded-full shadow-lg hover:bg-[#F8F6F0] transition-colors flex items-center justify-center">
          <PhoneIcon size={24} />
        </button>}
    </div>;
};