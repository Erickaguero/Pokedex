import { motion } from 'framer-motion';
import PokemonCard from './PokemonCard';
import { useFavorites } from '../contexts/FavoritesContext';
import { useTheme } from '../contexts/ThemeContext';

const FavoritesView = () => {
  const { favorites } = useFavorites();
  const { isDarkMode } = useTheme();

  if (favorites.length === 0) {
    return (
      <motion.div 
        className="text-center py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-8">
          <div className="text-8xl mb-4">⭐</div>
          <h2 className={`text-3xl font-bold mb-4 ${
            isDarkMode ? 'text-white' : 'text-vanilla'
          }`}>
            No tienes Pokémon favoritos aún
          </h2>
          <p className={`text-lg ${
            isDarkMode ? 'text-gray-300' : 'text-vanilla/80'
          }`}>
            Ve a la sección de búsqueda y marca con ⭐ tus Pokémon favoritos
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center mb-8">
        <h2 className={`text-3xl font-bold mb-2 ${
          isDarkMode ? 'text-white' : 'text-vanilla'
        }`}>
          Mis Pokémon Favoritos
        </h2>
        <p className={`text-lg ${
          isDarkMode ? 'text-gray-300' : 'text-vanilla/80'
        }`}>
          {favorites.length} Pokémon guardado{favorites.length !== 1 ? 's' : ''}
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {favorites.map((pokemon, index) => (
          <motion.div
            key={pokemon.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.5, 
              delay: index * 0.1,
              ease: "easeOut"
            }}
          >
            <PokemonCard pokemon={pokemon} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default FavoritesView;
