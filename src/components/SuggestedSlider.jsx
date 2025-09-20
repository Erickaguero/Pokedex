import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import PokemonCard from './PokemonCard';
import { fetchPokemonList, fetchPokemon } from '../utils/api';
import { useTheme } from '../contexts/ThemeContext';

const SuggestedSlider = () => {
  const [suggestedPokemon, setSuggestedPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const loadSuggested = async () => {
      try {
        const response = await fetchPokemonList(20, 0);
        const pokemonData = await Promise.all(
          response.results.map(async (item) => {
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
      scrollRef.current.scrollBy({ left: -276, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 276, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="mb-8 mt-6 overflow-visible">
        <div className="relative pt-4 pb-12 overflow-visible max-w-6xl mx-auto">
          <div className="flex space-x-4 overflow-x-auto overflow-visible pt-4 pb-12 px-4 hide-scrollbars mx-auto" style={{ width: 'calc(4 * 260px + 3 * 16px)', maxWidth: '1100px' }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className={`border-2 border-prussian-blue rounded-3xl p-6 shadow-lg w-64 animate-pulse flex-shrink-0 ${
                isDarkMode ? 'bg-gray-800' : 'bg-vanilla'
              }`}>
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
    <div className="mb-8 mt-6 overflow-visible">
      <div className="relative pt-4 pb-12 overflow-visible max-w-6xl mx-auto">
        {/* Left Arrow */}
        <motion.button
          onClick={scrollLeft}
          className={`absolute -left-12 top-1/2 transform -translate-y-1/2 z-10 rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl ${
            isDarkMode 
              ? 'bg-yellow-400 hover:bg-yellow-300 text-gray-900' 
              : 'bg-fire-engine-red hover:bg-orange-wheel text-vanilla'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex space-x-4 overflow-x-auto overflow-visible pt-4 pb-12 px-4 hide-scrollbars mx-auto"
          style={{ width: 'calc(4 * 260px + 3 * 16px)', maxWidth: '1100px' }}
        >
          {suggestedPokemon.map((pokemon, index) => (
            <motion.div
              key={pokemon.id}
              className="flex-shrink-0 w-64 relative z-10 will-change-transform cursor-pointer select-none"
              role="button"
              tabIndex={0}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { duration: 0.2 }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  // Aquí podrías agregar lógica para abrir el modal o hacer scroll
                }
              }}
            >
              <PokemonCard pokemon={pokemon} />
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
          <div className={`w-2 h-2 rounded-full animate-pulse ${
            isDarkMode ? 'bg-yellow-400' : 'bg-fire-engine-red'
          }`}></div>
          <div className={`w-2 h-2 rounded-full animate-pulse ${
            isDarkMode ? 'bg-yellow-400/50' : 'bg-fire-engine-red/50'
          }`} style={{ animationDelay: '0.2s' }}></div>
          <div className={`w-2 h-2 rounded-full animate-pulse ${
            isDarkMode ? 'bg-yellow-400/30' : 'bg-fire-engine-red/30'
          }`} style={{ animationDelay: '0.4s' }}></div>
        </div>

        {/* Right Arrow */}
        <motion.button
          onClick={scrollRight}
          className={`absolute -right-12 top-1/2 transform -translate-y-1/2 z-10 rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl ${
            isDarkMode 
              ? 'bg-yellow-400 hover:bg-yellow-300 text-gray-900' 
              : 'bg-fire-engine-red hover:bg-orange-wheel text-vanilla'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
};

export default SuggestedSlider;