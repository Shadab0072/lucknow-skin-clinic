import React from 'react';
import banner1 from '../assets/banner1.jpg';

const HeroSection = () => (
  <section className="w-full bg-white">
    {/* Desktop Layout - Text overlaid on image */}
    <div className="hidden md:block relative h-[500px]" style={{
      backgroundImage: `url(${banner1})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}>
      <div className="flex justify-end items-center w-full h-full pr-10">
        <h1 className="text-7xl my-16 font-bold leading-tight text-right text-gray-800 libertinus-serif-bold drop-shadow-[3px_3px_6px_rgb">
          Acne Treatment
          <br /> in Lucknow
        </h1>
      </div>
    </div>

    {/* Mobile Layout - Text overlaid on image in top right corner */}
    <div className="md:hidden relative h-[300px]" style={{
      backgroundImage: `url(${banner1})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}>
      <div className="absolute top-4 right-4">
        <h1 className="text-3xl font-bold leading-tight libertinus-serif-bold text-right text-gray-800 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.5)] ">
          Acne Treatment
          <br /> in Lucknow
        </h1>
      </div>
    </div>
  </section>
);

export default HeroSection;
