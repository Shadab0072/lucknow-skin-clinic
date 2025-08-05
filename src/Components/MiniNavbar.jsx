import React, { useRef } from 'react';

const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
};

const MiniNavbar = () => {
  const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <nav className="w-full bg-gradient-to-br from-pink-50 to-gray-50 shadow-sm">
      <div className="flex items-center justify-center relative">

       {/* Left Arrow Button - Mobile Only */}
<button
  onClick={scrollLeft}
  className="md:hidden absolute left-1 z-10 bg-transparent text-black hover:scale-110 transition-transform duration-200"
  aria-label="Scroll left"
>
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
</button>

{/* Right Arrow Button - Mobile Only */}
<button
  onClick={scrollRight}
  className="md:hidden absolute right-1 z-10 bg-transparent text-black  hover:scale-110 transition-transform duration-200"
  aria-label="Scroll right"
>
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
</button>

        <div
          ref={scrollContainerRef}
          className="flex py-10 items-center gap-3 md:gap-4 overflow-x-auto scrollbar-hide px-12 md:px-4 max-w-full md:max-w-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {[
            { label: 'Skin Solutions', id: 'skin-solutions' },
            { label: 'Factors Affect Skin', id: 'factors-affect-skin' },
            { label: 'Why Does Acne Happen', id: 'why-acne-happen' },
            { label: 'Acne Treatment Options', id: 'acne-treatment-options' },
          ].map(({ label, id }) => (
            <button
              key={id}
              className="border border-black bg-white text-black px-3 py-1.5 md:px-5 md:py-2 rounded-full text-sm md:text-base font-medium flex items-center gap-2 hover:bg-black hover:text-white transition-all duration-300 cursor-pointer shadow-lg hover:shadow-gray-400/50 transform hover:-translate-y-1 whitespace-nowrap flex-shrink-0"
              onClick={() => scrollToSection(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default MiniNavbar;
