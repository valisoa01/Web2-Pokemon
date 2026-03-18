import React from "react";
const PokemonInfo = ({ pokemon }) => {
  if (!pokemon)
    return (
      <div className="text-center text-gray-400 mt-10 italic">
        Sélectionne un Pokémon pour voir les détails.
      </div>
    );
 
  if (pokemon.isCustom)
    return (
      <div className="flex flex-col gap-4 bg-[#0a0c3e] p-6 rounded-xl shadow-lg w-full max-w-[400px] mx-auto mt-4">
        <h1 className="font-bold text-yellow-400 uppercase text-2xl text-center">
          ✨ {pokemon.name}
        </h1>
        <img
          className="mx-auto w-[160px] h-[160px] object-contain rounded-lg border-2 border-yellow-400"
          src={pokemon.customImage}
          alt={pokemon.name}
        />
        <p className="text-gray-300 text-center text-sm italic mt-2">
          Pokémon personnalisé ajouté manuellement
        </p>
      </div>
    );
 
  return (
    <div className="flex flex-col gap-4 bg-[#0a0c3e] p-6 rounded-xl shadow-lg w-full max-w-[400px] mx-auto mt-4">
      <h1 className="font-bold text-white uppercase text-2xl text-center">{pokemon.name}</h1>
      <img
        className="mx-auto w-[120px] h-[120px] object-contain"
        src={pokemon.sprites?.other?.dream_world?.front_default || pokemon.sprites?.front_default}
        alt={pokemon.name}
      />
      <div className="flex justify-center gap-2 mt-2 flex-wrap">
        {pokemon.types?.map((t) => (
          <div key={t.type.name} className="bg-[#f68b14] px-4 py-2 text-black font-bold rounded-lg text-sm capitalize">
            {t.type.name}
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        {pokemon.stats?.map((stat) => (
          <div key={stat.stat.name}>
            <div className="flex justify-between text-sm font-semibold text-white">
              <span className="capitalize">{stat.stat.name.replace("-", " ")}</span>
              <span>{stat.base_stat}</span>
            </div>
            <div className="w-full bg-[#ccc] rounded-full h-2">
              <div className="bg-[#f68b14] h-2 rounded-full" style={{ width: `${Math.min(stat.base_stat, 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-left">
        <h2 className="text-sm font-bold mb-2 text-white">Moves</h2>
        <div className="flex flex-wrap gap-2">
          {pokemon.moves?.slice(0, 3).map((move, i) => (
            <span key={i} className="px-3 py-1 bg-blue-400 text-black rounded-full text-xs font-medium capitalize">
              {move.move.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
export default PokemonInfo;