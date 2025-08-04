import React, { useState } from 'react';
import { CalendarIcon, FileTextIcon } from 'lucide-react';
export const PropertyGallery = () => {
  const properties = [{
    id: 1,
    name: 'Riverside Estates',
    type: 'Villa',
    location: 'Boat Club Road',
    price: '₹12.5 Cr - ₹18.2 Cr',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80'
  }, {
    id: 2,
    name: 'The Pinnacle',
    type: 'Penthouse',
    location: 'Aundh',
    price: '₹8.9 Cr - ₹14.5 Cr',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80'
  }, {
    id: 3,
    name: 'Diamond Heights',
    type: 'Luxury Apartment',
    location: 'Koregaon Park',
    price: '₹4.2 Cr - ₹7.8 Cr',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }];
  return <section className="w-full py-24 bg-[#F8F6F0]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-[#003366] mb-4">
            Featured Properties
          </h2>
          <p className="text-[#003366]/70 max-w-2xl mx-auto">
            Discover our handpicked selection of exclusive properties that
            redefine luxury living.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {properties.map(property => <PropertyCard key={property.id} property={property} />)}
        </div>
      </div>
    </section>;
};
interface PropertyCardProps {
  property: {
    id: number;
    name: string;
    type: string;
    location: string;
    price: string;
    image: string;
  };
}
const PropertyCard = ({
  property
}: PropertyCardProps) => {
  const [tilt, setTilt] = useState({
    x: 0,
    y: 0
  });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = (y - centerY) / 20;
    const tiltY = (centerX - x) / 20;
    setTilt({
      x: tiltX,
      y: tiltY
    });
  };
  const handleMouseLeave = () => {
    setTilt({
      x: 0,
      y: 0
    });
  };
  return <div className="relative group perspective-1000" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="relative rounded-lg overflow-hidden shadow-xl transition-all duration-300 ease-out transform preserve-3d" style={{
      transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      boxShadow: `0 15px 35px rgba(0,51,102,0.2)`
    }}>
        <div className="h-80 overflow-hidden">
          <img src={property.image} alt={property.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#003366] to-transparent opacity-60"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-medium">{property.name}</h3>
              <p className="text-sm text-white/80">{property.location}</p>
            </div>
            <span className="bg-[#D4AF37] text-[#003366] px-3 py-1 text-xs font-medium rounded-full">
              {property.type}
            </span>
          </div>
          <p className="text-lg font-light mb-4">{property.price}</p>
          <div className="flex space-x-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm hover:bg-[#D4AF37] hover:text-[#003366] py-2 px-4 transition-colors">
              <CalendarIcon size={16} />
              <span>Schedule Tour</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm hover:bg-[#D4AF37] hover:text-[#003366] py-2 px-4 transition-colors">
              <FileTextIcon size={16} />
              <span>Get Brochure</span>
            </button>
          </div>
        </div>
      </div>
    </div>;
};