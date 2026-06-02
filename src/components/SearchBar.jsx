import React from 'react';

const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="mb-8">
      <label htmlFor="search" className="sr-only">Search projects</label>
      <input
        id="search"
        type="text"
        placeholder="Search projects by title, description, or tags..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full max-w-2xl mx-auto block px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
        data-testid="search-input"
      />
    </div>
  );
};

export default SearchBar;