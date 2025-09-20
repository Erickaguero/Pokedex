const PokemonCard = ({ pokemon }) => {
  if (!pokemon) return null;

  const { name, sprites, types, height, weight, stats } = pokemon;

  return (
    <div className="bg-vanilla border-2 border-prussian-blue rounded-3xl p-4 sm:p-6 shadow-lg max-w-sm mx-auto transform transition-all duration-300 ease-in-out hover:shadow-2xl animate-smooth-appear relative z-0 hover:z-20">
      <div className="text-center mb-4">
        <img
          src={sprites?.front_default || '/placeholder.png'}
          alt={name}
          className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-2 transition-transform duration-300 ease-in-out hover:scale-110 rounded-2xl"
        />
        <h2 className="text-xl sm:text-2xl font-bold text-prussian-blue capitalize transition-colors duration-300 ease-in-out hover:text-fire-engine-red">{name}</h2>
      </div>

      <div className="space-y-2">
        <div className="flex justify-center gap-2 flex-wrap">
          {types?.map((type, index) => (
            <span
              key={type.type.name}
              className="px-2 sm:px-3 py-1 bg-orange-wheel text-prussian-blue rounded-full text-xs sm:text-sm font-semibold capitalize transform transition-all duration-200 ease-in-out hover:scale-110 hover:bg-xanthous"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {type.type.name}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm mt-4">
          <div className="transform transition-all duration-300 ease-in-out hover:scale-105">
            <span className="font-semibold text-prussian-blue">Height:</span>
            <span className="ml-2">{height / 10} m</span>
          </div>
          <div className="transform transition-all duration-300 ease-in-out hover:scale-105">
            <span className="font-semibold text-prussian-blue">Weight:</span>
            <span className="ml-2">{weight / 10} kg</span>
          </div>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold text-prussian-blue mb-2 text-sm sm:text-base">Estadísticas:</h3>
          <div className="space-y-1">
            {stats?.slice(0, 6).map((stat, index) => (
              <div
                key={stat.stat.name}
                className="flex justify-between transform transition-all duration-200 ease-in-out hover:bg-orange-wheel/10 hover:px-2 hover:py-1 hover:rounded-xl"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="capitalize text-xs sm:text-sm">{stat.stat.name.replace('-', ' ')}:</span>
                <span className="font-semibold">{stat.base_stat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;