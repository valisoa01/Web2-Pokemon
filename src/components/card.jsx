import React from "react";
const Card = ({ pokemon, loading, onPokemonClick }) => (
  <div className="flex flex-wrap justify-center gap-6">
    {loading ? (
      <h1 className="text-xl font-semibold text-center text-white">Chargement...</h1>
    ) : (
      pokemon.map((item) => (
        <div
          key={item.id ?? item.name}
          onClick={() => onPokemonClick(item)}
          className="bg-[#0a0c3e] w-[200px] rounded-xl shadow-lg p-4 flex flex-col items-center cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-base text-yellow-400 font-bold mb-1">
            {item.isCustom ? "✨ Custom" : `#${item.id}`}
          </h2>
          <img
            className="w-[80px] h-[80px] object-contain mb-2"
            src={
              item.isCustom
                ? item.customImage
                : item.sprites?.front_default
            }
            alt={item.name}
          />
          <h2 className="text-base capitalize text-white font-semibold">{item.name}</h2>
        </div>
      ))
    )}
  </div>
);
export default Card;