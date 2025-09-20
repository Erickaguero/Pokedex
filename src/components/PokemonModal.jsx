import { motion, AnimatePresence } from 'framer-motion';
import PokemonCard from './PokemonCard';

const PokemonModal = ({ pokemon, isOpen, onClose }) => {
  if (!isOpen || !pokemon) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-40"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
      >
        {/* Overlay con glassmorphism */}
        <motion.div
          initial={{ backdropFilter: 'blur(0px)' }}
          animate={{ backdropFilter: 'blur(12px)' }}
          exit={{ backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-md supports-[backdrop-filter]:bg-slate-900/30"
        />
        
        {/* Modal centrado con glassmorphism */}
        <div className="fixed inset-0 z-50 px-4 flex flex-col items-center justify-center gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ 
              duration: 0.25,
              ease: "easeOut"
            }}
            className="cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            role="button"
            tabIndex={0}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                // Aquí podrías agregar lógica para interactuar con la tarjeta
              }
            }}
          >
            {/* Tarjeta del Pokémon sin panel decorativo */}
            <div className="transform scale-105">
              <PokemonCard pokemon={pokemon} />
            </div>
          </motion.div>
          
          {/* Botón con glassmorphism */}
          <motion.button
            onClick={onClose}
            type="button"
            aria-label="Buscar otro Pokémon"
            className="inline-flex items-center justify-center gap-2 w-60 sm:w-64 px-5 py-2.5 rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-lg">🔎</span>
            Buscar otro Pokémon
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PokemonModal;
