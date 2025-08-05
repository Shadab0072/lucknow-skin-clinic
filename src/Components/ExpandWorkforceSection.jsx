import React from 'react';

const ExpandWorkforceSection = () => (
  <section className="w-full flex flex-col items-center py-16 bg-white">
    <h2 className="text-4xl font-semibold text-center mb-4">Quickly Expand your Workforce.</h2>
    <p className="text-lg text-gray-500 text-center max-w-2xl mb-10">
      Take advantage of our global employment products to hire who you want, wherever you want - starting in just minutes
    </p>
    <div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl">
      {/* Left two cards */}
      <div className="flex flex-col gap-6 flex-1">
        <div className="bg-gray-100 rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex gap-2 items-center">
            <span className="bg-white text-xs px-3 py-1 rounded-full font-medium">Employees</span>
          </div>
          <div className="flex items-center gap-3">
            <img src="https://placehold.co/48x48" alt="Employees" className="rounded-full" />
            <img src="https://placehold.co/48x48" alt="Employees" className="rounded-full" />
            <img src="https://placehold.co/48x48" alt="Employees" className="rounded-full" />
          </div>
          <div className="font-semibold text-lg">Hire an Employees</div>
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white text-xl">→</button>
        </div>
        <div className="bg-gray-100 rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex gap-2 items-center">
            <span className="bg-white text-xs px-3 py-1 rounded-full font-medium">Force</span>
          </div>
          <div className="flex items-center gap-3">
            <img src="https://placehold.co/48x48" alt="Contractor" className="rounded-full" />
          </div>
          <div className="font-semibold text-lg">Hire a Contractor</div>
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white text-xl">→</button>
        </div>
      </div>
      {/* Right two cards */}
      <div className="flex flex-col gap-6 flex-1">
        <div className="bg-gray-100 rounded-2xl p-6 flex flex-col gap-4 h-full">
          <div className="flex justify-between items-center mb-2">
            <span className="bg-white text-xs px-3 py-1 rounded-full font-medium">Meeting</span>
            <a href="#" className="text-sm text-gray-500 underline">Read More.</a>
          </div>
          <div className="flex items-center gap-4">
            <img src="https://placehold.co/80x80" alt="Savannah Nguyen" className="rounded-xl object-cover" />
            <div>
              <div className="font-semibold text-lg">Savannah Nguyen</div>
              <div className="text-gray-500 text-sm">CEO, Los Angeles, USA</div>
            </div>
          </div>
        </div>
        <div className="bg-gray-100 rounded-2xl p-6 flex flex-col gap-4 h-full">
          <div className="flex justify-between items-center mb-2">
            <span className="bg-white text-xs px-3 py-1 rounded-full font-medium">HR & manager</span>
          </div>
          <div className="flex items-center gap-4">
            <img src="https://placehold.co/80x80" alt="Courtney Henry" className="rounded-xl object-cover" />
            <div>
              <div className="font-semibold text-lg">Courtney Henry</div>
              <div className="text-gray-500 text-sm">SM London, Great Britain</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ExpandWorkforceSection; 