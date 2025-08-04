import React from 'react';
import { DollarSignIcon, UserIcon, CheckCircleIcon, KeyIcon } from 'lucide-react';
export const WhyUsSection = () => {
  const benefits = [{
    icon: <DollarSignIcon size={32} className="text-[#D4AF37]" />,
    title: 'Zero Brokerage for Buyers',
    description: "We've eliminated traditional brokerage fees, providing you with transparent pricing and exceptional value."
  }, {
    icon: <UserIcon size={32} className="text-[#D4AF37]" />,
    title: 'Personalized Viewing Concierge',
    description: 'Our dedicated team arranges private viewings tailored to your schedule and preferences.'
  }, {
    icon: <CheckCircleIcon size={32} className="text-[#D4AF37]" />,
    title: 'Verified Inventory Only',
    description: 'Every property in our portfolio undergoes rigorous verification for legal compliance and quality.'
  }, {
    icon: <KeyIcon size={32} className="text-[#D4AF37]" />,
    title: 'Access to Off-Market Deals',
    description: 'Gain exclusive access to premium properties before they enter the public market.'
  }];
  return <section className="w-full py-24 bg-[#003366]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-[#F8F6F0] mb-4">
            Why Discerning Buyers Choose Us
          </h2>
          <p className="text-[#F8F6F0]/80 max-w-2xl mx-auto">
            Our commitment to excellence and attention to detail sets us apart
            in the luxury real estate market.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => <div key={index} className="bg-[#F8F6F0]/5 backdrop-blur-sm p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all duration-300 group">
              <div className="mb-6">{benefit.icon}</div>
              <h3 className="text-xl text-[#D4AF37] mb-3">{benefit.title}</h3>
              <p className="text-[#F8F6F0]/70 group-hover:text-[#F8F6F0] transition-colors">
                {benefit.description}
              </p>
            </div>)}
        </div>
      </div>
    </section>;
};