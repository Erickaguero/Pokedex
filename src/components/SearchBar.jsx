import { useState, useEffect } from 'react';
import { fetchAllPokemonNames } from '../utils/api';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [pokemonNames, setPokemonNames] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const loadPokemonNames = async () => {
      try {
        const names = await fetchAllPokemonNames();
        setPokemonNames(names);
      } catch (error) {
        console.error('Failed to load Pokemon names:', error);
      }
    };
    loadPokemonNames();
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim()) {
      const filtered = pokemonNames.filter(name =>
        name.toLowerCase().startsWith(value.toLowerCase())
      ).slice(0, 5); // Limit to 5 suggestions
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    onSearch(suggestion);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 animate-fade-in w-full max-w-full mx-auto animate-search-wave">
      <div className="relative group">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Ingresa el nombre de tu Pokemón..."
          className="w-full px-4 sm:px-8 py-4 sm:py-6 pr-20 sm:pr-24 border-2 border-prussian-blue rounded-2xl focus:outline-none focus:border-orange-wheel focus:ring-4 focus:ring-orange-wheel/30 bg-vanilla text-prussian-blue placeholder-prussian-blue/50 transition-all duration-300 ease-in-out transform hover:scale-[1.02] focus:scale-[1.02] animate-search-glow text-lg sm:text-xl font-medium"
        />
        <button
          type="submit"
          className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 px-4 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-fire-engine-red to-orange-wheel text-vanilla rounded-xl hover:from-orange-wheel hover:to-xanthous hover:scale-105 hover:shadow-xl active:scale-95 transition-all duration-300 ease-in-out font-bold transform animate-button-pulse text-sm sm:text-base uppercase tracking-wide"
        >
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search
          </div>
        </button>
        {showSuggestions && (
          <ul className="absolute top-full left-0 right-0 bg-vanilla border-2 border-prussian-blue rounded-2xl mt-2 z-50 max-h-60 overflow-y-auto shadow-lg">
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-4 sm:px-8 py-3 hover:bg-orange-wheel/20 cursor-pointer transition-colors duration-200 capitalize text-sm sm:text-base"
              >
                {suggestion}
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
};

export default SearchBar;