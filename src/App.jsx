import { useState } from 'react';
import { motion } from 'framer-motion';
import SearchBar from './components/SearchBar';
import PokemonCard from './components/PokemonCard';
import PokemonModal from './components/PokemonModal';
import FavoritesView from './components/FavoritesView';
import SuggestedSlider from './components/SuggestedSlider';
import ThemeToggle from './components/ThemeToggle';
import AnimatedLoader from './components/AnimatedLoader';
import { useTheme } from './contexts/ThemeContext';
import { fetchPokemon } from './utils/api';

function App() {
  const [searchedPokemon, setSearchedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentView, setCurrentView] = useState('search'); // 'search' or 'favorites'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isDarkMode } = useTheme();

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const pokemon = await fetchPokemon(query);
      setSearchedPokemon(pokemon);
      setIsModalOpen(true);
    } catch (err) {
      setError('Pokemon not found. Please try another name.');
      setSearchedPokemon(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSearchedPokemon(null);
    setError(null);
  };

  return (
    <div className={`min-h-screen p-4 transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700' 
        : 'bg-gradient-to-br from-prussian-blue via-fire-engine-red to-orange-wheel'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center py-4">
          <div></div>
          <ThemeToggle />
        </div>
        
        <motion.header 
          className="text-center py-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className={`text-4xl font-bold mb-2 transform transition-all duration-500 ease-in-out hover:scale-105 ${
            isDarkMode ? 'text-white' : 'text-vanilla'
          }`}>
            ¡Esta es tu Pokedex!
          </h1>
          <p className={`transition-colors duration-300 ${
            isDarkMode ? 'text-gray-300' : 'text-vanilla/80'
          }`}>
            Descrube tu Pokemón favorito
          </p>
        </motion.header>

        <main className="space-y-4">
          {/* Navigation Tabs */}
          <div className="flex justify-center space-x-4">
            <motion.button
              onClick={() => setCurrentView('search')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                currentView === 'search'
                  ? isDarkMode 
                    ? 'bg-yellow-400 text-gray-900' 
                    : 'bg-vanilla text-prussian-blue'
                  : isDarkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-white/20 text-vanilla hover:bg-white/30'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔍 Buscar Pokémon
            </motion.button>
            <motion.button
              onClick={() => setCurrentView('favorites')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                currentView === 'favorites'
                  ? isDarkMode 
                    ? 'bg-yellow-400 text-gray-900' 
                    : 'bg-vanilla text-prussian-blue'
                  : isDarkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-white/20 text-vanilla hover:bg-white/30'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ⭐ Mis Pokemon
            </motion.button>
          </div>

          {currentView === 'search' && (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-center">
                <SearchBar onSearch={handleSearch} />
              </div>

              {/* Suggested Pokemon Slider */}
              <motion.div
                className="space-y-2 mt-6 mb-8 overflow-visible"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="text-center">
                  <h3 className={`text-2xl font-bold mb-2 ${
                    isDarkMode ? 'text-white' : 'text-vanilla'
                  }`}>
                    Explora Pokémon Sugeridos
                  </h3>
                </div>
                <SuggestedSlider />
              </motion.div>

              {loading && <AnimatedLoader />}

              {error && (
                <div className="text-center">
                  <p className={`font-semibold animate-pulse ${
                    isDarkMode ? 'text-yellow-400' : 'text-xanthous'
                  }`}>
                    {error}
                  </p>
                </div>
              )}

            </motion.div>
          )}

          {currentView === 'favorites' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <FavoritesView />
            </motion.div>
          )}
        </main>
      </div>
      
      {/* Modal para mostrar Pokémon encontrado */}
      <PokemonModal 
        pokemon={searchedPokemon}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
