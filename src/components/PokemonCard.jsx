import { motion } from 'framer-motion';
import { getTypeColor } from '../utils/typeColors';
import { useTheme } from '../contexts/ThemeContext';
import { useFavorites } from '../contexts/FavoritesContext';

const PokemonCard = ({ pokemon }) => {
  if (!pokemon) return null;

  const { name, sprites, types, height, weight, stats } = pokemon;
  const primaryType = types?.[0]?.type?.name || 'normal';
  const typeColor = getTypeColor(primaryType);
  const { isDarkMode } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        transition: { duration: 0.2 }
      }}
      className={`border-4 ${typeColor.border} rounded-3xl p-6 shadow-lg max-w-sm mx-auto transform transition-all duration-300 ease-in-out hover:shadow-2xl relative z-0 hover:z-20 ${
        isDarkMode ? 'bg-gray-800' : 'bg-vanilla'
      }`}
    >
      {/* Favorite Button */}
      <motion.button
        onClick={() => toggleFavorite(pokemon)}
        type="button"
        aria-label="Agregar a favoritos"
        className={`absolute top-4 right-4 z-10 p-2 rounded-full cursor-pointer inline-flex items-center justify-center shadow-md transition hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
          isFavorite(pokemon.id)
            ? 'bg-yellow-400 text-yellow-900 shadow-lg'
            : isDarkMode
              ? 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              : 'bg-white/80 text-gray-600 hover:bg-white'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        <svg 
          className="w-5 h-5" 
          fill={isFavorite(pokemon.id) ? "currentColor" : "none"} 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" 
          />
        </svg>
      </motion.button>

      <article className="p-6 sm:p-8 select-text">
        <div className="text-center mb-4">
          <img
            src={sprites?.front_default || '/placeholder.png'}
            alt={name}
            className="w-32 h-32 mx-auto mb-2 transition-transform duration-300 ease-in-out hover:scale-110 rounded-2xl"
          />
          <h2 className={`text-2xl font-bold capitalize transition-colors duration-300 ease-in-out ${
            isDarkMode 
              ? 'text-white hover:text-yellow-400' 
              : 'text-prussian-blue hover:text-fire-engine-red'
          }`}>
            {name}
          </h2>
        </div>

        <div className="space-y-2">
          <div className="flex justify-center gap-2 flex-wrap">
          {types?.map((type, index) => {
            const typeColor = getTypeColor(type.type.name);
            return (
              <motion.span
                key={type.type.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.3,
                  ease: "easeOut"
                }}
                whileHover={{ scale: 1.1 }}
                className={`px-3 py-1 ${typeColor.bg} ${typeColor.text} rounded-full text-sm font-semibold capitalize transform transition-all duration-200 ease-in-out hover:scale-110`}
              >
                {type.type.name}
              </motion.span>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm mt-4">
          <div className="transform transition-all duration-300 ease-in-out hover:scale-105">
            <span className={`font-semibold ${
              isDarkMode ? 'text-yellow-400' : 'text-prussian-blue'
            }`}>
              Height:
            </span>
            <span className={`ml-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {height / 10} m
            </span>
          </div>
          <div className="transform transition-all duration-300 ease-in-out hover:scale-105">
            <span className={`font-semibold ${
              isDarkMode ? 'text-yellow-400' : 'text-prussian-blue'
            }`}>
              Weight:
            </span>
            <span className={`ml-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {weight / 10} kg
            </span>
          </div>
        </div>

        <div className="mt-4">
          <h3 className={`font-semibold mb-2 ${
            isDarkMode ? 'text-yellow-400' : 'text-prussian-blue'
          }`}>
            Estadísticas:
          </h3>
          <div className="space-y-1">
            {stats?.slice(0, 6).map((stat, index) => (
              <div
                key={stat.stat.name}
                className={`flex justify-between transform transition-all duration-200 ease-in-out hover:px-2 hover:py-1 hover:rounded-xl ${
                  isDarkMode 
                    ? 'hover:bg-gray-700' 
                    : 'hover:bg-orange-wheel/10'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className={`capitalize text-sm ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {stat.stat.name.replace('-', ' ')}:
                </span>
                <span className={`font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {stat.base_stat}
                </span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </article>
    </motion.div>
  );
};

export default PokemonCard;