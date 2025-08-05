import React from 'react';

const people = [
  { name: 'Floyd Miles', role: 'SEO Specialist', img: 'https://placehold.co/40x40' },
  { name: 'Kristin Watson', role: 'Acme Co.', img: 'https://placehold.co/40x40' },
  { name: 'Brooklyn Simmons', role: 'Barone LLC', img: 'https://placehold.co/40x40' },
  { name: 'Ronald Richards', role: 'Alstergap Ltd.', img: 'https://placehold.co/40x40' },
  { name: 'Eleanor Pena', role: 'Marketing Coord.', img: 'https://placehold.co/40x40' },
  { name: 'Esther Howard', role: 'President of Sales', img: 'https://placehold.co/40x40' },
  { name: 'Savannah Nguyen', role: 'Medical Assistant', img: 'https://placehold.co/40x40' },
  { name: 'Courtney Henry', role: 'Biffco Enterprises Ltd.', img: 'https://placehold.co/40x40' },
];

const JobOpportunitiesSection = () => (
  <section className="w-full flex justify-center py-8">
    <div className="w-full max-w-5xl bg-gray-100 rounded-2xl p-8 flex flex-col md:flex-row items-center relative overflow-hidden">
      <div className="flex-1 z-10">
        <div className="flex gap-2 mb-2">
          <span className="bg-white text-xs px-3 py-1 rounded-full font-medium">EVENT</span>
          <span className="bg-gray-200 text-xs px-3 py-1 rounded-full font-medium">Building career</span>
        </div>
        <h2 className="text-2xl font-semibold mb-2 text-white/90">Efficiently transform your candidate experience.</h2>
        <p className="text-gray-200 text-sm mb-6 max-w-md">ModernLoop is the Hiring Experience Platform that automates interview scheduling to perfection so you stay focused on the talent.</p>
        <div className="flex flex-wrap gap-2">
          {people.map((person, idx) => (
            <div key={idx} className="flex items-center bg-white/80 rounded-full px-2 py-1 gap-2 shadow-sm">
              <img src={person.img} alt={person.name} className="w-7 h-7 rounded-full object-cover" />
              <div className="text-xs">
                <div className="font-medium text-gray-800">{person.name}</div>
                <div className="text-gray-500">{person.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 flex justify-end z-0">
        <img src="https://placehold.co/400x300" alt="Woman working" className="rounded-xl object-cover w-full max-w-xs md:max-w-sm" />
      </div>
      <button className="absolute top-6 right-6 bg-white/80 px-4 py-2 rounded-full text-gray-700 font-medium text-sm flex items-center gap-2 shadow">Match yours <span>→</span></button>
    </div>
  </section>
);

export default JobOpportunitiesSection; 