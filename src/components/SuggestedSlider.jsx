import { useEffect, useState, useRef } from 'react';
import PokemonCard from './PokemonCard';
import { fetchPokemonList, fetchPokemon } from '../utils/api';

const SuggestedSlider = () => {
  const [suggestedPokemon, setSuggestedPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    const loadSuggested = async () => {
      try {
        const list = await fetchPokemonList(20);
        const pokemonData = await Promise.all(
          list.map(async (item) => {
            const data = await fetchPokemon(item.name);
            return data;
          })
        );
        setSuggestedPokemon(pokemonData);
      } catch (error) {
        console.error('Error loading suggested Pokemon:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSuggested();
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth < 640 ? 208 : 276; // 200px + 8px gap for mobile, 260px + 16px gap for desktop
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth < 640 ? 208 : 276; // 200px + 8px gap for mobile, 260px + 16px gap for desktop
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="mb-8 overflow-visible animate-stable-fade-in">
        <h3 className="text-2xl font-bold mb-3 text-center px-6 py-2 rounded-2xl"></h3>
        <div className="relative pt-16 pb-8 overflow-visible max-w-6xl mx-auto">
          <div className="flex space-x-2 sm:space-x-4 overflow-x-auto overflow-y-visible pt-4 pb-8 px-2 hide-scrollbars mx-auto" style={{ width: 'calc(4 * 200px + 3 * 8px)', maxWidth: '1100px' }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-vanilla border-2 border-prussian-blue rounded-3xl p-4 sm:p-6 shadow-lg w-48 sm:w-64 animate-pulse flex-shrink-0">
                <div className="w-32 h-32 bg-gray-300 mx-auto mb-2 rounded-2xl animate-bounce"></div>
                <div className="h-6 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12 mt-8 overflow-visible animate-stable-fade-in">
      <h3 className="text-2xl font-bold mb-3 text-center px-6 py-2 rounded-2xl"></h3>
      <div className="relative pt-16 pb-8 overflow-visible max-w-6xl mx-auto">
        {/* Left Arrow */}
        <button
          onClick={scrollLeft}
          className="hidden sm:flex absolute -left-16 top-1/2 transform -translate-y-1/2 z-10 bg-fire-engine-red hover:bg-orange-wheel text-vanilla rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex space-x-2 sm:space-x-4 overflow-x-auto overflow-y-visible pt-4 pb-8 px-2 hide-scrollbars mx-auto"
          style={{ width: 'calc(4 * 200px + 3 * 8px)', maxWidth: '1100px' }}
        >
          {suggestedPokemon.map((pokemon, index) => (
            <div
              key={pokemon.id}
              className="flex-shrink-0 w-48 sm:w-64 transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:z-20 relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PokemonCard pokemon={pokemon} />
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
          <div className="w-2 h-2 bg-fire-engine-red rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-fire-engine-red/50 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-fire-engine-red/30 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={scrollRight}
          className="hidden sm:flex absolute -right-16 top-1/2 transform -translate-y-1/2 z-10 bg-fire-engine-red hover:bg-orange-wheel text-vanilla rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SuggestedSlider;