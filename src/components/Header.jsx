import React from 'react';

const Header = () => {
  return (
    <header className="bg-indigo-600 text-white py-8 px-4 shadow-lg">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Creative Agency Portfolio</h1>
        <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">
          Showcasing our finest work. Explore our past projects and see how we bring ideas to life.
        </p>
      </div>
    </header>
  );
};

export default Header;