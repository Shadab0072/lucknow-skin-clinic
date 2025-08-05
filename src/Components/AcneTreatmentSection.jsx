import React, { useState } from 'react';
import ConsultationModal from './ConsultationModal';

const AcneTreatmentSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const treatments = [
    {
      title: "Laser Treatment for Acne and Scars",
      description: "Advanced laser technology targets acne and reduces scarring with minimal downtime. Our state-of-the-art equipment ensures precise treatment for optimal results.",
      icon: "🔬",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Microneedling: Boosting Your Skin Naturally",
      description: "Stimulate your skin's natural healing process with microneedling. This treatment promotes collagen production and improves skin texture naturally.",
      icon: "✨",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Chemical Peels: A Deep Clean for Your Skin",
      description: "Professional chemical peels remove dead skin cells and unclog pores, revealing fresh, radiant skin underneath. Customized for your skin type.",
      icon: "🌿",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Microdermabrasion: Gentle and Effective",
      description: "Non-invasive exfoliation treatment that gently removes the outer layer of dead skin cells, leaving your skin smooth and rejuvenated.",
      icon: "💎",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      title: "Other Treatments: Advanced Options",
      description: "Explore our range of advanced treatments including LED therapy, PRP treatments, and customized skincare regimens tailored to your specific needs.",
      icon: "⚡",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="acne-treatment-options" className="py-8 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2
          xl libertinus-serif-bold md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            Top Acne Treatment Options in Lucknow
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Let's explore the most effective treatments available in Lucknow. These are offered by leading clinics and experts like Dr. Pragati, ensuring high-quality care.
          </p>
        </div>

        {/* Treatment Cards */}
        <div className="space-y-4">
          {treatments.map((treatment, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl shadow-lg transition-all duration-500 ease-in-out ${
                activeIndex === index ? 'ring-2 ring-blue-400' : ''
              }`}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${treatment.gradient} opacity-10`} />
              
              {/* Card Content */}
              <div 
                className="relative bg-white/80 backdrop-blur-sm p-4 md:p-6 cursor-pointer"
                onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
              >
                <div className="w-full flex items-center justify-between text-left">
                  <div className="flex items-center space-x-3">
                    <div className="text-xl md:text-2xl">{treatment.icon}</div>
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-gray-800 mb-1">
                        {treatment.title}
                      </h3>
                      {activeIndex === index && (
                        <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
                          {treatment.description}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {/* Animated Arrow */}
                  <div className={`transform transition-transform duration-300 ${
                    activeIndex === index ? 'rotate-180' : 'rotate-0'
                  }`}>
                    <svg 
                      className="w-4 h-4 text-gray-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8">
          <div 
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-10 py-4 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:from-blue-700 hover:to-indigo-800 transform hover:scale-105 group cursor-pointer border-2 border-blue-500/20 hover:border-blue-400/40"
            onClick={() => setIsModalOpen(true)}
          >
            <span className="text-lg font-bold group-hover:underline transition duration-300">Book Your Consultation</span>
            <svg
              className="w-6 h-6 transition duration-300 transform group-hover:translate-x-2 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>


        {/* Consultation Modal */}
        <ConsultationModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />

      </div>
    </section>
  );
};

export default AcneTreatmentSection; 