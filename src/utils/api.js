const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemon = async (name) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`);
    if (!response.ok) {
      throw new Error('Pokemon not found');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching Pokemon:', error);
    throw error;
  }
};

export const fetchPokemonList = async (limit = 20, offset = 0) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) {
      throw new Error('Failed to fetch Pokemon list');
    }
    const data = await response.json();
    return {
      results: data.results,
      next: data.next,
      previous: data.previous,
      count: data.count
    };
  } catch (error) {
    console.error('Error fetching Pokemon list:', error);
    throw error;
  }
};

export const fetchPokemonDetails = async (pokemonList) => {
  try {
    const promises = pokemonList.map(pokemon => fetchPokemon(pokemon.name));
    const results = await Promise.all(promises);
    return results;
  } catch (error) {
    console.error('Error fetching Pokemon details:', error);
    throw error;
  }
};

export const fetchRandomPokemon = async () => {
  try {
    const randomId = Math.floor(Math.random() * 898) + 1; // Pokemon up to 898
    const response = await fetch(`${BASE_URL}/pokemon/${randomId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch random Pokemon');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching random Pokemon:', error);
    throw error;
  }
};

export const fetchAllPokemonNames = async () => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=1000`);
    if (!response.ok) {
      throw new Error('Failed to fetch Pokemon names');
    }
    const data = await response.json();
    return data.results.map(pokemon => pokemon.name);
  } catch (error) {
    console.error('Error fetching Pokemon names:', error);
    throw error;
  }
};