import React, { useState, useRef } from "react";

const AddPokemonModal = ({ onClose, onAdd }) => {
  const [name, setName] = useState("");
  const [preview, setPreview] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [error, setError] = useState("");
  const fileRef = useRef();
 
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Veuillez sélectionner une image valide.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
      setImageData(ev.target.result);
    };
    reader.readAsDataURL(file);
  };
 
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
      setImageData(ev.target.result);
    };
    reader.readAsDataURL(file);
  };
 
  const handleSubmit = () => {
    if (!name.trim()) { setError("Le nom est requis."); return; }
    if (!imageData) { setError("Une image est requise."); return; }
    onAdd({
      name: name.trim().toLowerCase(),
      customImage: imageData,
      isCustom: true,
      id: `custom-${Date.now()}`,
    });
    onClose();
  };
 
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#0a0c3e] border border-yellow-400/30 rounded-2xl p-8 w-full max-w-[420px] shadow-2xl relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl leading-none"
        >✕</button>
 
        <h2 className="text-white font-bold text-xl mb-6 text-center uppercase tracking-widest">
          ✨ Ajouter un Pokémon
        </h2>
 
        {/* Name */}
        <label className="text-gray-300 text-sm mb-1 block">Nom du Pokémon</label>
        <input
          type="text"
          placeholder="ex: Flamichu"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-[#1a1d5e] text-white border border-gray-600 focus:border-yellow-400 outline-none mb-5 placeholder-gray-500"
        />
 
        {/* Image drop zone */}
        <label className="text-gray-300 text-sm mb-1 block">Image</label>
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileRef.current.click()}
          className="w-full h-[140px] rounded-xl border-2 border-dashed border-yellow-400/50 hover:border-yellow-400 bg-[#1a1d5e] flex flex-col items-center justify-center cursor-pointer transition mb-4 overflow-hidden"
        >
          {preview ? (
            <img src={preview} alt="preview" className="h-full w-full object-contain p-2" />
          ) : (
            <>
              <span className="text-3xl mb-2">🖼️</span>
              <p className="text-gray-400 text-sm text-center px-4">
                Glisse une image ici<br />ou clique pour parcourir
              </p>
            </>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
 
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
 
        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-bold rounded-xl transition uppercase tracking-wider"
        >
          Ajouter
        </button>
      </div>
    </div>
  );
};
export default AddPokemonModal;