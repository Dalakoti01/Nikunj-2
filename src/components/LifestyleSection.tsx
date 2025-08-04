import React from 'react';
export const LifestyleSection = () => {
  const lifestyleImages = [{
    id: 1,
    src: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    alt: 'Luxury golf course',
    caption: 'Championship Golf Course'
  }, {
    id: 2,
    src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80',
    alt: 'Sunset terrace view',
    caption: 'Panoramic Sunset Views'
  }, {
    id: 3,
    src: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    alt: 'Security gate with guard',
    caption: '24/7 Security & Concierge'
  }, {
    id: 4,
    src: 'https://images.unsplash.com/photo-1632829882891-5047ccc421bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    alt: 'Family in living room',
    caption: 'Spaces Designed for Family'
  }];
  return <section className="w-full py-24 bg-[#003366]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-[#F8F6F0] mb-4">
            A Lifestyle Beyond Compare
          </h2>
          <p className="text-[#F8F6F0]/70 max-w-2xl mx-auto">
            Not just homes. Statements.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {lifestyleImages.map(image => <div key={image.id} className="group relative overflow-hidden h-80 cursor-pointer">
              <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/90 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-[#F8F6F0] text-lg">{image.caption}</p>
              </div>
            </div>)}
        </div>
        <div className="mt-16 text-center">
          <p className="text-[#F8F6F0]/90 text-xl md:text-2xl font-light italic mb-8">
            "Live where legacy meets skyline."
          </p>
          <button className="px-8 py-3 bg-[#D4AF37] text-[#003366] hover:bg-[#F8F6F0] transition-colors">
            Experience Our Properties
          </button>
        </div>
      </div>
    </section>;
};