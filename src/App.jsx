import { useState } from 'react';
import SearchBar from './components/SearchBar';
import PokemonCard from './components/PokemonCard';
import SuggestedSlider from './components/SuggestedSlider';
import { fetchPokemon } from './utils/api';

function App() {
  const [searchedPokemon, setSearchedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const pokemon = await fetchPokemon(query);
      setSearchedPokemon(pokemon);
    } catch (err) {
      setError('Pokemon not found. Please try another name.');
      setSearchedPokemon(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-prussian-blue via-fire-engine-red to-orange-wheel p-2 sm:p-4 animate-fade-in">
      <div className="max-w-6xl mx-auto px-2 sm:px-4">
        <header className="text-center py-4 sm:py-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-vanilla mb-2 transform transition-all duration-500 ease-in-out hover:scale-105">¡Esta es tu Pokedex!</h1>
          <p className="text-vanilla/80 text-sm sm:text-base">Descrube tu Pokemón favorito</p>
        </header>

        <main className="space-y-8">
          <div className="flex justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <SearchBar onSearch={handleSearch} />
          </div>

          {loading && (
            <div className="text-center animate-fade-in">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-vanilla border-t-2 border-transparent"></div>
              <p className="text-vanilla mt-2">Searching...</p>
            </div>
          )}

          {error && (
            <div className="text-center animate-fade-in">
              <p className="text-xanthous font-semibold animate-pulse">{error}</p>
            </div>
          )}

          {searchedPokemon && !loading && (
            <div className="flex justify-center">
              <PokemonCard pokemon={searchedPokemon} />
            </div>
          )}

          <div>
            <SuggestedSlider />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
