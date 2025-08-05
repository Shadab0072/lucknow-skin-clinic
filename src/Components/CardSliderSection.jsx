import React from 'react';
import c1Img from '../assets/c1.jpg';
import c2Img from '../assets/c2.jpg';
import c3Img from '../assets/c3.jpg';
import c4Img from '../assets/c4.jpg';
import c5Img from '../assets/c5.jpg';

const cards = [
  {
    title: 'Comedonal Acne',
    text: 'What it is: Blackheads and whiteheads caused by clogged pores.\nAppearance: Small bumps, often on the forehead or nose.\nTreatment: Cleansers with salicylic acid or retinoid creams prescribed by dermatologists.',
    image: c1Img
  },
  {
    title: 'Inflammatory Acne',
    text: 'What it is: Red, swollen pimples caused by bacteria and inflammation.\nAppearance: Painful red bumps or pustules.\nTreatment: Topical antibiotics or oral medications from clinics.',
    image: c2Img
  },
  {
    title: 'Cystic Acne',
    text: 'What it is: Deep, painful cysts under the skin.\nAppearance: Large, red, and often leave scars.\nTreatment: Advanced options like laser treatment for acne or isotretinoin therapy.',
    image: c3Img
  },
  {
    title: 'Body Acne',
    text: 'What it is: Acne on the back, chest, or shoulders.\nAppearance: Similar to facial acne but harder to treat due to larger pores.\nTreatment: Look for a body acne doctor who may recommend medicated body washes or laser therapy.',
    image: c4Img
  },
  {
    title: 'Hormonal Acne',
    text: 'What it is: Acne caused by hormonal fluctuations.\nAppearance: Deep cysts around jawline and chin.\nTreatment: Hormone therapy or specialized dermatological treatments.',
    image: c5Img
  },
];

const CardSliderSection = () => {
  return (
    <section id="skin-solutions" className="w-full py-16 bg-gradient-to-br from-pink-50 to-blue-50 flex flex-col items-center overflow-hidden">
      <h2 className="text-3xl libertinus-serif-bold md:text-5xl font-bold text-gray-800 mb-12 text-center drop-shadow-lg">
        Discover Our Skin Solutions
      </h2>

      {/* Visible area: 4 cards × (256px card + 24px gap between each) = ~1096px */}
      <div className="w-[1096px] overflow-hidden">
        <div className="flex gap-6 animate-scroll p-4 ">
          {[...cards, ...cards].map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl shadow-lg overflow-hidden w-64 h-96 flex-none"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-44 object-cover object-center"
              />
              <div className="p-5 flex flex-col items-center flex-1">
                <h3 className="text-lg font-semibold text-gray-700 mb-2 text-center">{card.title}</h3>
                <p className="text-sm text-gray-500 text-center">{card.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardSliderSection;
