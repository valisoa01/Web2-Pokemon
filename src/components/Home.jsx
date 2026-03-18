import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./card";
import PokemonInfo from "./PokemonInfo";
import AddPokemonModal from "./AddPokemonModal";
const Home = () => {
  const [pokeData, setPokeData] = useState([]);
  const [customPokemon, setCustomPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pokemonSelected, setPokemonSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
 
  const pokeFun = async () => {
    setLoading(true);
    const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=100");
    const pokemonData = await Promise.all(
      res.data.results.map(async (item) => {
        const result = await axios.get(item.url);
        return result.data;
      })
    );
    setPokeData(pokemonData);
    setLoading(false);
  };
 
  useEffect(() => { pokeFun(); }, []);
 
  const allPokemon = [...customPokemon, ...pokeData];
 
  const filteredPokemon = allPokemon.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  const handleAddPokemon = (newPokemon) => {
    setCustomPokemon((prev) => [newPokemon, ...prev]);
  };
 
  return (
    <div className="bg-[#75746a] min-h-screen relative">
      {showModal && (
        <AddPokemonModal onClose={() => setShowModal(false)} onAdd={handleAddPokemon} />
      )}
 
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#75746a]/90 backdrop-blur-sm px-6 py-4 flex items-center gap-4 shadow-md">
        <input
          type="text"
          placeholder="Rechercher un Pokémon..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 max-w-[500px] px-4 py-2 rounded-lg border border-gray-600 text-[#0a0c3e] font-bold shadow-md outline-none"
        />
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-5 py-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold rounded-lg shadow-md transition whitespace-nowrap"
        >
          <span className="text-lg">＋</span> Ajouter un Pokémon
        </button>
      </div>
 
       <div className="w-[90%] mx-auto pt-[90px] flex flex-col md:flex-row gap-6">
        <div className="md:basis-1/2">
          <div className="grid gap-[2rem] grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            <Card
              pokemon={filteredPokemon}
              loading={loading}
              onPokemonClick={setPokemonSelected}
            />
          </div>
        </div>
        <div className="md:basis-1/2 w-full text-center text-black md:fixed ml-[18rem]">
          <PokemonInfo pokemon={pokemonSelected} />
        </div>
      </div>
    </div>
  );
};
 
export default Home;