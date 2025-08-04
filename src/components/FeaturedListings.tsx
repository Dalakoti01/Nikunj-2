import React, { useState } from 'react';
import { ArrowRightIcon } from 'lucide-react';
export const FeaturedListings = () => {
  const [activeCategory, setActiveCategory] = useState('luxury-homes');
  const categories = [{
    id: 'luxury-homes',
    label: 'Luxury Homes'
  }, {
    id: 'investment-picks',
    label: 'Investment Picks'
  }, {
    id: 'upcoming-projects',
    label: 'Upcoming Projects'
  }];
  const featuredProperties = [{
    id: 1,
    name: 'The Monarch Residences',
    location: 'Koregaon Park',
    price: '₹3.5 Cr - ₹7.2 Cr',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'luxury-homes',
    units: 3
  }, {
    id: 2,
    name: 'SkyAura Tower B',
    location: 'Kalyani Nagar',
    price: '₹4.8 Cr - ₹9.5 Cr',
    image: 'https://images.unsplash.com/photo-1503174971373-b1f69850bded?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2013&q=80',
    category: 'luxury-homes',
    units: 3
  }, {
    id: 3,
    name: 'Emerald Heights',
    location: 'Baner',
    price: '₹2.8 Cr - ₹5.2 Cr',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'investment-picks',
    units: 5
  }, {
    id: 4,
    name: 'The Terraces',
    location: 'Viman Nagar',
    price: '₹3.9 Cr - ₹6.7 Cr',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'upcoming-projects',
    units: 8
  }];
  const filteredProperties = featuredProperties.filter(property => property.category === activeCategory);
  return <section className="w-full py-20 bg-[#F8F6F0]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row">
          {/* Sticky Category Navigation */}
          <div className="md:w-1/4 md:sticky md:top-24 md:self-start mb-8 md:mb-0">
            <h3 className="text-[#003366] text-xl font-light mb-6 border-b border-[#D4AF37] pb-2">
              Explore Our Collection
            </h3>
            <ul className="space-y-4">
              {categories.map(category => <li key={category.id}>
                  <button onClick={() => setActiveCategory(category.id)} className={`text-left w-full py-2 px-4 transition-colors ${activeCategory === category.id ? 'bg-[#003366] text-[#F8F6F0]' : 'text-[#003366] hover:bg-[#003366]/10'}`}>
                    {category.label}
                  </button>
                </li>)}
            </ul>
          </div>
          {/* Featured Listings Content */}
          <div className="md:w-3/4 md:pl-12">
            <div className="grid md:grid-cols-2 gap-8">
              {filteredProperties.map(property => <div key={property.id} className="group relative overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
                  <div className="relative h-64 overflow-hidden">
                    <img src={property.image} alt={property.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    {property.units <= 3 && <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#003366] px-3 py-1 text-sm font-medium">
                        {property.units} Units Left
                      </div>}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl text-[#003366] font-medium">
                      {property.name}
                    </h3>
                    <p className="text-gray-600 mt-1">{property.location}</p>
                    <div className="mt-4 flex justify-between items-center">
                      <p className="text-[#003366] font-medium">
                        {property.price}
                      </p>
                      <button className="text-[#D4AF37] flex items-center gap-1 group-hover:underline">
                        View Details <ArrowRightIcon size={16} />
                      </button>
                    </div>
                  </div>
                </div>)}
            </div>
            <div className="mt-12 text-center">
              <button className="px-8 py-3 border-2 border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-[#F8F6F0] transition-colors">
                View All Properties
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>;
};