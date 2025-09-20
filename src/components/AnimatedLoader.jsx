import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedLoader = () => {
  const { isDarkMode } = useTheme();

  return (
    <motion.div 
      className="text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex flex-col items-center space-y-4">
        <motion.div
          animate={{ 
            x: [0, 20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img 
            src="https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif" 
            alt="Pikachu running" 
            className="w-20 h-20"
          />
        </motion.div>
        
        <motion.div
          className="flex space-x-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className={`w-3 h-3 rounded-full ${
                isDarkMode ? 'bg-yellow-400' : 'bg-vanilla'
              }`}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: index * 0.2
              }}
            />
          ))}
        </motion.div>
        
        <motion.p 
          className={`text-lg font-semibold ${
            isDarkMode ? 'text-white' : 'text-vanilla'
          }`}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Cargando Pokémon...
        </motion.p>
      </div>
    </motion.div>
  );
};

export default AnimatedLoader;
