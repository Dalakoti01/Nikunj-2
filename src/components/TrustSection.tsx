import React from 'react';
import { StarIcon } from 'lucide-react';
export const TrustSection = () => {
  const reviews = [{
    id: 1,
    text: 'Working with Luxe Estates was a seamless experience. Their attention to detail and understanding of our requirements was exceptional.',
    author: 'Rajiv Mehta',
    position: 'CEO, Tech Innovations',
    rating: 5
  }, {
    id: 2,
    text: "The team's knowledge of the luxury market helped us find our dream home in record time. Truly a white-glove service.",
    author: 'Priya Sharma',
    position: 'Fashion Designer',
    rating: 5
  }, {
    id: 3,
    text: "Their off-market listings gave us access to properties we wouldn't have found elsewhere. Worth every penny.",
    author: 'Vikram Singhania',
    position: 'Investment Banker',
    rating: 5
  }];
  const pressLogos = ['Economic Times', 'Hindustan Times', 'India Today', 'The Hindu'];
  const partnerLogos = ['HDFC', 'Godrej', 'Lodha', 'Panchshil'];
  return <section className="w-full py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-[#003366] mb-4">
            Trusted Excellence
          </h2>
          <p className="text-[#003366]/70 max-w-2xl mx-auto">
            Serving discerning clients since 2012 with unparalleled expertise
            and integrity.
          </p>
        </div>
        {/* Reviews */}
        <div className="mb-20">
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map(review => <div key={review.id} className="bg-[#F8F6F0] p-8 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex mb-4">
                  {[...Array(review.rating)].map((_, i) => <StarIcon key={i} size={20} fill="#D4AF37" color="#D4AF37" />)}
                </div>
                <p className="text-[#003366]/80 italic mb-6">"{review.text}"</p>
                <div>
                  <p className="font-medium text-[#003366]">{review.author}</p>
                  <p className="text-sm text-[#003366]/60">{review.position}</p>
                </div>
              </div>)}
          </div>
        </div>
        {/* Trust indicators */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Press logos */}
          <div>
            <h3 className="text-xl text-[#003366] mb-6 text-center">
              Featured In
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {pressLogos.map((logo, index) => <div key={index} className="grayscale hover:grayscale-0 transition-all">
                  <div className="h-12 flex items-center justify-center px-6 bg-[#F8F6F0] rounded">
                    <span className="text-[#003366]/70 font-serif">{logo}</span>
                  </div>
                </div>)}
            </div>
          </div>
          {/* Partner logos & certification */}
          <div>
            <h3 className="text-xl text-[#003366] mb-6 text-center">
              Our Partners
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {partnerLogos.map((logo, index) => <div key={index} className="grayscale hover:grayscale-0 transition-all">
                  <div className="h-12 flex items-center justify-center px-6 bg-[#F8F6F0] rounded">
                    <span className="text-[#003366]/70 font-serif">{logo}</span>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
        {/* Authority indicator */}
        <div className="mt-12 text-center py-6 border-t border-b border-[#003366]/10">
          <p className="text-[#003366]/80">
            <span className="font-medium text-[#003366]">
              Trusted by 500+ HNIs since 2012
            </span>{' '}
            | RERA Certified | ISO 9001:2015
          </p>
        </div>
      </div>
    </section>;
};