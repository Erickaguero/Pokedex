// Pokemon type colors for dynamic styling
export const typeColors = {
  normal: {
    border: 'border-gray-400',
    bg: 'bg-gray-100',
    text: 'text-gray-800'
  },
  fire: {
    border: 'border-red-500',
    bg: 'bg-red-100',
    text: 'text-red-800'
  },
  water: {
    border: 'border-blue-500',
    bg: 'bg-blue-100',
    text: 'text-blue-800'
  },
  electric: {
    border: 'border-yellow-500',
    bg: 'bg-yellow-100',
    text: 'text-yellow-800'
  },
  grass: {
    border: 'border-green-500',
    bg: 'bg-green-100',
    text: 'text-green-800'
  },
  ice: {
    border: 'border-cyan-400',
    bg: 'bg-cyan-100',
    text: 'text-cyan-800'
  },
  fighting: {
    border: 'border-red-700',
    bg: 'bg-red-200',
    text: 'text-red-900'
  },
  poison: {
    border: 'border-purple-500',
    bg: 'bg-purple-100',
    text: 'text-purple-800'
  },
  ground: {
    border: 'border-yellow-700',
    bg: 'bg-yellow-200',
    text: 'text-yellow-900'
  },
  flying: {
    border: 'border-indigo-400',
    bg: 'bg-indigo-100',
    text: 'text-indigo-800'
  },
  psychic: {
    border: 'border-pink-500',
    bg: 'bg-pink-100',
    text: 'text-pink-800'
  },
  bug: {
    border: 'border-lime-500',
    bg: 'bg-lime-100',
    text: 'text-lime-800'
  },
  rock: {
    border: 'border-stone-600',
    bg: 'bg-stone-200',
    text: 'text-stone-800'
  },
  ghost: {
    border: 'border-violet-600',
    bg: 'bg-violet-100',
    text: 'text-violet-800'
  },
  dragon: {
    border: 'border-indigo-600',
    bg: 'bg-indigo-200',
    text: 'text-indigo-900'
  },
  dark: {
    border: 'border-gray-800',
    bg: 'bg-gray-300',
    text: 'text-gray-900'
  },
  steel: {
    border: 'border-gray-500',
    bg: 'bg-gray-200',
    text: 'text-gray-700'
  },
  fairy: {
    border: 'border-pink-300',
    bg: 'bg-pink-50',
    text: 'text-pink-700'
  }
};

export const getTypeColor = (typeName) => {
  return typeColors[typeName] || typeColors.normal;
};
