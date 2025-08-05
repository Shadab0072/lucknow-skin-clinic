import React from 'react';
import { FaLeaf, FaCloudSun, FaHeartbeat, FaUserFriends, FaBrain } from 'react-icons/fa';
import skinImg from '../assets/skin.jpg';

const factors = [
  {
    icon: <FaCloudSun className="text-yellow-500 text-2xl sm:text-3xl" />,
    title: 'Weather',
    description: 'Humid summers or dry winters can increase oil production or dry out your skin,acne worse.'
  },
  {
    icon: <FaLeaf className="text-green-500 text-2xl sm:text-3xl" />,
    title: 'Lifestyle',
    description: 'Oily foods, like too many snacks, or skipping your skincare routine can contribute to breakouts.'
  },
  {
    icon: <FaBrain className="text-blue-500 text-2xl sm:text-3xl" />,
    title: 'Stress',
    description: 'A hectic day or stressful environment can trigger flare-ups.'
  },
  {
    icon: <FaUserFriends className="text-purple-500 text-2xl sm:text-3xl" />,
    title: 'Genetic',
    description: 'A hectic day or stressful environment can trigger flare-ups.'
  },

];

const FactorsSection = () => (
  <>
    <section id="factors-affect-skin" className="w-full py-8 sm:py-12 md:py-16 bg-white flex flex-col items-center px-4">
      <h2 className="text-2xl sm:text-3xl md:text-5xl libertinus-serif-bold font-bold text-gray-800 mb-6 sm:mb-8 md:mb-10 text-center px-2">Factors That Can Affect Your Skin</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 w-full max-w-5xl">
        {factors.map((factor, idx) => (
          <div
            key={factor.title}
            className={`flex items-start gap-3 sm:gap-4 md:gap-6 bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-sm transition hover:shadow-lg ${idx === 3 ? 'sm:col-start-2' : ''}`}
          >
            <div className="flex-shrink-0 bg-gray-100 rounded-lg sm:rounded-xl p-2 sm:p-3 md:p-4 flex items-center justify-center">
              {factor.icon}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-1">{factor.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{factor.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    {/* New Section for Acne Explanation */}
    <section id="why-acne-happen" className="w-full py-8 sm:py-12 md:py-16 bg-gray-50 flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-10 px-4">
      <img src={skinImg} alt="Skin" className="w-full max-w-sm sm:max-w-md max-h-48 sm:max-h-64 md:max-h-80 rounded-xl sm:rounded-2xl shadow-md object-cover object-center self-center" />
      <div className="max-w-xl flex flex-col justify-center h-full">
        <h2 className="text-xl sm:text-start  text-center sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">Why Does Acne Happen?</h2>
        <p className="text-gray-700 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
          Acne occurs when your skin's pores get blocked by excess sebum, dead skin cells, and a bacteria called <b>Propionibacterium acnes</b>. This mix leads to inflammation, redness, and those stubborn pimples. In Lucknow's warm and dusty climate, sweat and pollution can worsen the situation, clogging pores faster than you can savor a plate of galouti kebabs. Here are some common triggers:
        </p>
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
          Understanding why acne happens is the first step to managing it. That's why finding the best dermatologist in Lucknow for acne treatment is so important.
        </p>
      </div>
    </section>
  </>
);

export default FactorsSection; 